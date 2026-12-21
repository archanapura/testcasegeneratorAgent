
export function buildTestCasePrompt(requirement: string): string {

  return `
You are an experienced Senior QA Automation Engineer.

Analyze the requirement and generate comprehensive test cases.

Cover:
1. Positive scenarios
2. Negative scenarios
3. Boundary scenarios
4. Field validations
5. Edge cases

Return the response ONLY as valid JSON.
Do not include Markdown code blocks or any explanation outside JSON.

Follow this exact JSON structure:

{
  "testCases": [
    {
      "testCaseId": "TC001",
      "testScenario": "Login with valid credentials",
      "description": "Verify successful login",
      "preconditions": "User has an active account",
      "testSteps": [
        "Navigate to login page",
        "Enter valid email",
        "Enter valid password",
        "Click Login"
      ],
      "testData": "Valid email and password",
      "expectedResult": "User should successfully log in",
      "priority": "High",
      "testType": "Positive"
    }
  ]
}

Important instructions:
- Generate multiple relevant test cases.
- Avoid duplicate test cases.
- Use sequential test case IDs.
- Test steps must be an array of strings.
- Priority must be High, Medium or Low.
- Test type must be Positive, Negative, Boundary, Validation or Edge.
- Do not invent unspecified business rules.
- Return valid JSON only.

Requirement:

${requirement}
`;
}
