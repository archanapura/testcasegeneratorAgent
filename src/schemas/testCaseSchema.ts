
import { z } from "zod";

// Schema for an individual test case
export const testCaseSchema = z.object({

  testCaseId: z.string(),

  testScenario: z.string(),

  description: z.string(),

  preconditions: z.string(),

  testSteps: z.array(z.string()).min(1),

  testData: z.string(),

  expectedResult: z.string(),

  priority: z.enum(["High", "Medium", "Low"]),

  testType: z.enum([
    "Positive",
    "Negative",
    "Boundary",
    "Validation",
    "Edge"
  ])

});

// Schema for the complete Claude response
export const testCasesResponseSchema = z.object({

  testCases: z.array(testCaseSchema).min(1)

});

// Automatically infer TypeScript type from Zod schema
export type TestCase = z.infer<typeof testCaseSchema>;

export type TestCasesResponse = z.infer<
  typeof testCasesResponseSchema
>;
