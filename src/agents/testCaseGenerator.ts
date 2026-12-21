
import { askClaude } from "../services/claudeClient.js";
import { buildTestCasePrompt } from "../prompts/testCasePrompt.js";
import { testCasesResponseSchema } from "../schemas/testCaseSchema.js";
import { exportTestCasesToExcel } from "../services/excelService.js";

export async function generateTestCases(requirement: string) {

  // 1. Build prompt
  const prompt = buildTestCasePrompt(requirement);

  // 2. Call Claude
  const answer = await askClaude(prompt);

  // 3. Parse JSON
  const result: unknown = JSON.parse(answer);

  // 4. Validate using Zod
  const validationResult =
    testCasesResponseSchema.safeParse(result);

  if (!validationResult.success) {
    throw new Error(
      `Zod validation failed: ${JSON.stringify(validationResult.error.issues)}`
    );
  }

  // 5. Get validated test cases
  const testCases = validationResult.data.testCases;

  // 6. Export Excel
  const filePath = await exportTestCasesToExcel(testCases);

  return {
    totalTestCases: testCases.length,
    filePath
  };
}
