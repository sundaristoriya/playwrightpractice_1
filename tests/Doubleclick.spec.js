const {test,expect} = require ('@playwright/test');

test('Double Click', async({page})=>{

    await page.goto('https://vinothqaacademy.com/mouse-event/');

    //approach 1
   const Doubleclick = await page.locator('#doubleBtn').dblclick();

    //approach 2
   //await Doubleclick.dblclick();

   await page.waitForTimeout(5000);

});