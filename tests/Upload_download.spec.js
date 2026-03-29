const { test, expect } = require('@playwright/test');
const ExcelJs = require('exceljs');
//const test = require('node:test');

async function WriteExcelTest(searchText, replaceText, change, filePath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet, searchText);
    const cell = worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
    //console.log(3,2).getCell.value;
}
async function readExcel(worksheet, searchText) {
    let output = { row: 1, column: 1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                // console.log(rowNumber);
                // console.log(colNumber);
                output.row = rowNumber;
                output.column = colNumber;
            }
            //console.log(cell.value);
        })
    })
    return output;
}
//WriteExcelTest("Mango", 420, { rowChange: 0, colChange: 2 }, "/Users/SAISWAIN/Downloads/excelDownloadTesting.xlsx");
test('Upload and Download Excel Test', async ({page}) => {
    const textSearch='Mango';
    const updateValue='410';
    await page.goto('https://rahulshettyacademy.com/upload-download-test/');
    const downloadPromise= page.waitForEvent('download');
    await page.getByRole('button',{name:'Download'}).click();
    await downloadPromise;
    WriteExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, "/Users/SAISWAIN/Downloads/download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("/Users/SAISWAIN/Downloads/download.xlsx");
   // await page.pause();
   const textLocator=page.getByText(textSearch);
   const desiredRow=await page.getByRole('row').filter({ hasText: textLocator });
   await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
})