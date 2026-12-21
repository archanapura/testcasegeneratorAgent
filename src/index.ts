
import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { generateTestCases } from "./agents/testCaseGenerator.js";

async function main() {

  const rl = createInterface({ input, output });

  try {
    console.log("\n================================");
    console.log(" AI TEST CASE GENERATOR");
    console.log("================================\n");

    const requirement = await rl.question(
      "Enter your requirement: "
    );

    if (!requirement.trim()) {
      throw new Error("Requirement cannot be empty.");
    }

    console.log("\nGenerating test cases...");

    const result = await generateTestCases(requirement);

    console.log("\nTest cases generated successfully!");
    console.log("Total test cases:", result.totalTestCases);
    console.log("Excel file:", result.filePath);

  } catch (error) {

    console.error("\nError:", error instanceof Error
      ? error.message
      : error);

  } finally {
    rl.close();
  }
}

main();
