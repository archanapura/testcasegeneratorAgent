
import mammoth from "mammoth";
import {
  readdir,
  readFile,
  writeFile,
  mkdir
} from "node:fs/promises";

import path from "node:path";
import { PDFParse } from "pdf-parse";

interface ApplicationDocument {
  fileName: string;
  content: string;
}

interface ApplicationContext {
  generatedAt: string;
  documents: ApplicationDocument[];
}

async function extractDocxText(filePath: string): Promise<string> {

  const result = await mammoth.extractRawText({
    path: filePath
  });

  return result.value.trim();
}

// Extract text from PDF files
async function extractPdfText(filePath: string): Promise<string> {

  const buffer = await readFile(filePath);

  const parser = new PDFParse({
    data: buffer
  });

  try {
    const result = await parser.getText();

    return result.text.trim();

  } finally {
    await parser.destroy();
  }
}

// Read documents and build application context
export async function buildApplicationContext():
  Promise<ApplicationContext> {

  const projectRoot = process.cwd();

  const documentsFolder = path.join(
    projectRoot,
    "documents"
  );

  const contextFolder = path.join(
    projectRoot,
    "src",
    "context"
  );

  const contextFile = path.join(
    contextFolder,
    "applicationContext.json"
  );

  // Ensure context folder exists
  await mkdir(contextFolder, { recursive: true });

  // Read all files from documents folder
  const files = await readdir(documentsFolder);

  // Identify supported document formats
  const supportedFiles = files.filter(file => {
    const extension = path.extname(file).toLowerCase();

    return extension === ".txt" || extension === ".pdf" ||
      extension === ".docx";
  });

  if (supportedFiles.length === 0) {
    throw new Error("No supported documents found.");
  }

  const documents: ApplicationDocument[] = [];

  // Process each document
  for (const file of supportedFiles) {

    const filePath = path.join(documentsFolder, file);

    const extension = path.extname(file).toLowerCase();

    let content = "";

    if (extension === ".txt") {

      content = await readFile(filePath, "utf-8");

    } else if (extension === ".pdf") {

      content = await extractPdfText(filePath);
    } else if (extension === ".docx") {

      content = await extractDocxText(filePath);
    }

    // Skip empty documents
    if (!content.trim()) {
      console.warn(`Skipping empty document: ${file}`);
      continue;
    }

    documents.push({
      fileName: file,
      content: content.trim()
    });
  }

  if (documents.length === 0) {
    throw new Error("All supported documents are empty.");
  }

  // Build application context
  const applicationContext: ApplicationContext = {
    generatedAt: new Date().toISOString(),
    documents
  };

  // Save extracted content as JSON
  await writeFile(
    contextFile,
    JSON.stringify(applicationContext, null, 2),
    "utf-8"
  );

  console.log(
    `Successfully processed ${documents.length} document(s).`
  );

  return applicationContext;
}
