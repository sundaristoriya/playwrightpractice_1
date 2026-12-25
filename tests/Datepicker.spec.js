const {test, expect} = require ('@playwright/test');

test('Datepicker', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const year = "2027"
    const month = "July"
    const date = "23"


   await page.click('#datepicker');

   while(true){
        const currnetYear = await page.locator('.ui-datepicker-year').textContent();
        const currentMonth = await page.locator('.ui-datepicker-month').textContent();

        if(currnetYear == year && currentMonth == month){

            break;

        }
        await page.locator('[title="Next"]').click();

   }
   
   const dates = await page.$$("//a[@class='ui-state-default']")

   //date selection using loop
   for(const dt of dates){

           if(await dt.textContent()==date){

                await dt.click();
                break;
           }
        }

    await page.waitForTimeout(5000);

});