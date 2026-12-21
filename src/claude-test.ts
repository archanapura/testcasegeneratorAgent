
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { askClaude } from "./services/claudeClient.js";
import { buildTestCasePrompt } from "./prompts/testCasePrompt.js";
import { testCasesResponseSchema } from "./schemas/testCaseSchema.js";
import { exportTestCasesToExcel } from "./services/excelService.js";

async function testClaude() {
  const rl = createInterface({ input, output });

  try {
    console.log("\n================================");
    console.log(" AI TEST CASE GENERATOR");
    console.log("================================\n");

    // Step 1: Get requirement from user
    const requirement = await rl.question(
      "Enter your requirement: "
    );

    if (!requirement.trim()) {
      throw new Error("Requirement cannot be empty.");
    }

    // Step 2: Build Claude prompt
    const prompt = buildTestCasePrompt(requirement);

    // Step 3: Generate test cases
    console.log("\nGenerating test cases...");

    const answer = await askClaude(prompt);

    // Step 4: Parse JSON
    const result: unknown = JSON.parse(answer);

    console.log("\nJSON parsing successful!");

    // Step 5: Validate using Zod
    const validationResult =
      testCasesResponseSchema.safeParse(result);

    if (!validationResult.success) {
      console.error("\nZod validation failed!");
      console.error(validationResult.error.issues);
      return;
    }

    console.log("\nZod validation successful!");

    const testCases = validationResult.data.testCases;

    console.log("\nTotal Test Cases:", testCases.length);

    // Step 6: Export to Excel
    const filePath =
      await exportTestCasesToExcel(testCases);

    console.log("\nExcel file generated successfully!");
    console.log("File location:", filePath);

  } catch (error) {
    console.error("\nError generating test cases:");

    if (error instanceof SyntaxError) {
      console.error("Invalid JSON received:", error.message);
    } else if (error instanceof Error) {
      console.error(error.message);
    } else {
      console.error(error);
    }
  } finally {
    rl.close();
  }
}

testClaude();
