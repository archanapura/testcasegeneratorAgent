
import { askClaude } from "../services/claudeClient.js";
import { loadApplicationContext } from "../services/contextService.js";
import { buildTestCasePrompt } from "../prompts/testCasePrompt.js";
import { testCasesResponseSchema } from "../schemas/testCaseSchema.js";
import { exportTestCasesToExcel } from "../services/excelService.js";

export async function generateTestCases(requirement: string) {

  // 1. Load application context
  const context = await loadApplicationContext();

  // 2. Combine extracted document contents
  const applicationContext = context.documents
    .map(document => document.content)
    .join("\n\n");

  // 3. Build enhanced prompt
  const prompt = buildTestCasePrompt(
    requirement,
    applicationContext
  );

  // 4. Call Claude
  const answer = await askClaude(prompt);

  // 5. Parse JSON response
  const result: unknown = JSON.parse(answer);

  // 6. Validate using Zod
  const validationResult =
    testCasesResponseSchema.safeParse(result);

  if (!validationResult.success) {
    throw new Error(
      `Zod validation failed: ${JSON.stringify(validationResult.error.issues)}`
    );
  }

  // 7. Get validated test cases
  const testCases = validationResult.data.testCases;

  // 8. Export to Excel
  const filePath = await exportTestCasesToExcel(testCases);

  return {
    totalTestCases: testCases.length,
    filePath
  };
}
