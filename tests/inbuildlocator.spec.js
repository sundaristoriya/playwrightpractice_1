const {test,expect} = require ('@playwright/test');

test('inbuillocators',async({page})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByRole("button").click();
    await page.getByTitle();
    await page.getByLabel();
    await page.getByAltText();
    await page.getByPlaceholder();
    await page.getByText();
    
})