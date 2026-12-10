const ExcelJs = require('exceljs')
const { test, expect } = require("@playwright/test");


async function writeExcel(searchText, replaceText, change, filePath) {

    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(1);
    const output = await readExcel(worksheet, searchText);

    const cell = worksheet.getCell(output.row, output.col + change.colChange);
    console.log(cell.value);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);
}

async function readExcel(worksheet, searchText) {
    let output = { row: -1, col: -1 };
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                console.log('row number :' + rowNumber + 'col NO:' + colNumber);
                output.row = rowNumber;
                output.col = colNumber;
            }
        })
    })
    return output;
}

//writeExcel("Orange",350,{rowChange:0, colChange:1}, "C:/Users/HP/Downloads/download.xlsx");

test('Upload Download excel validation', async ({ page }) => {
    const textSearch = 'Mango';
    const updateValue = '350';
    const filePath = 'C:/Users/HP/Downloads/download.xlsx';

    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');

    // 1. Trigger download and explicitly save it to your target filePath
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const download = await downloadPromise;
    await download.saveAs(filePath);

    // 2. Await the Excel modification before uploading
    await writeExcel(textSearch, Number(updateValue), { rowChange: 0, colChange: 2 }, filePath);

    // 3. Upload the updated file directly without calling .click()
    await page.locator('#fileinput').setInputFiles(filePath);

    // 4. assert updated value in webpage
    const textLocator = await page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({ has: textLocator });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
}); 