
import { askClaude } from "./services/claudeClient.js";
import { buildTestCasePrompt } from "./prompts/testCasePrompt.js";

async function testClaude() {

  const requirement = `
  As a user, I want to log in using my email address
  and password so that I can access my account.
  `;

  const prompt = buildTestCasePrompt(requirement);

  const answer = await askClaude(prompt);

  console.log(answer);
}

testClaude();
