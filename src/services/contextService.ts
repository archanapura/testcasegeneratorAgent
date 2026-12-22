
import { readFile } from "node:fs/promises";
import path from "node:path";

interface ApplicationDocument {
  fileName: string;
  content: string;
}

interface ApplicationContext {
  generatedAt: string;
  documents: ApplicationDocument[];
}

export async function loadApplicationContext():
  Promise<ApplicationContext> {

  const contextFile = path.join(
    process.cwd(),
    "src",
    "context",
    "applicationContext.json"
  );

  const fileContent = await readFile(contextFile, "utf-8");

  const applicationContext: ApplicationContext =
    JSON.parse(fileContent);

  if (!applicationContext.documents?.length) {
    throw new Error("Application context contains no documents.");
  }

  console.log(
    `Loaded ${applicationContext.documents.length} application document(s).`
  );

  return applicationContext;
}
