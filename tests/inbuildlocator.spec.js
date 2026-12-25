const {test,expect} = require ('@playwright/test');

test('inbuillocators',async({page})=>{

    await page.goto();
    await page.getByRole();
    await page.getByTitle();
    await page.getByLabel();
    await page.getByAltText();
    await page.getByPlaceholder();
    await page.getByText();

})