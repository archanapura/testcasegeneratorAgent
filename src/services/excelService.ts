
import ExcelJS from "exceljs";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import type { TestCase } from "../schemas/testCaseSchema.js";

export async function exportTestCasesToExcel(
  testCases: TestCase[]
): Promise<string> {

  // Step 1: Create a workbook
  const workbook = new ExcelJS.Workbook();

  workbook.creator = "AI Test Case Generator";
  workbook.created = new Date();

  // Step 2: Create a worksheet
  const worksheet = workbook.addWorksheet("Test Cases");

  // Step 3: Define Excel columns
  worksheet.columns = [
    { header: "Test Case ID", key: "testCaseId", width: 15 },
    { header: "Test Scenario", key: "testScenario", width: 35 },
    { header: "Description", key: "description", width: 50 },
    { header: "Preconditions", key: "preconditions", width: 35 },
    { header: "Test Steps", key: "testSteps", width: 50 },
    { header: "Test Data", key: "testData", width: 35 },
    { header: "Expected Result", key: "expectedResult", width: 45 },
    { header: "Priority", key: "priority", width: 15 },
    { header: "Test Type", key: "testType", width: 18 }
  ];

  // Step 4: Add test cases as rows
  const rows = testCases.map(testCase => ({
    ...testCase,
    testSteps: testCase.testSteps
      .map((step, index) => `${index + 1}. ${step}`)
      .join("\n")
  }));

  worksheet.addRows(rows);

  // Step 5: Format header
  const headerRow = worksheet.getRow(1);

  headerRow.font = {
    bold: true,
    color: { argb: "FFFFFFFF" },
    size: 11
  };

  headerRow.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1F4E78" }
  };

  headerRow.alignment = {
    vertical: "middle",
    horizontal: "center",
    wrapText: true
  };

  headerRow.height = 25;

  // Step 6: Format data rows
  worksheet.eachRow((row, rowNumber) => {

    if (rowNumber > 1) {

      row.alignment = {
        vertical: "top",
        wrapText: true
      };

    }

  });

  // Step 7: Freeze the header row
  worksheet.views = [
    { state: "frozen", ySplit: 1 }
  ];

  // Step 8: Create output folder
  const outputDir = path.join(process.cwd(), "output");

  await mkdir(outputDir, { recursive: true });

  // Step 9: Save Excel file
  // const filePath = path.join(
  //   outputDir,
  //   "generated-test-cases.xlsx"
  // );
  const timestamp = new Date()
  .toISOString()
  .replace(/:/g, "-")
  .replace(/\./g, "-");

const fileName = `test-cases-${timestamp}.xlsx`;

const filePath = path.join(outputDir, fileName);
  await workbook.xlsx.writeFile(filePath);

  return filePath;
}
