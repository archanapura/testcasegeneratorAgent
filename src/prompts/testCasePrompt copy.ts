
export function buildTestCasePrompt(requirement: string): string {

  return `
You are an experienced Senior QA Automation Engineer.

Your responsibility is to analyze the given requirement
and generate comprehensive software test cases.

Analyze the requirement and generate the following:

1. Positive test cases
2. Negative test cases
3. Boundary test cases
4. Field validation test cases
5. Edge cases

For every test case, provide:

- Test Case ID
- Test Scenario
- Test Case Description
- Preconditions
- Test Steps
- Test Data
- Expected Result
- Priority (High, Medium, Low)
- Test Type (Positive, Negative, Boundary, Validation, Edge)

Important instructions:

- Cover all important scenarios.
- Avoid duplicate test cases.
- Write clear and executable test steps.
- Do not assume functionality that is not mentioned.
- Identify missing information or ambiguity in the requirement.

Requirement:

${requirement}
`;
}
