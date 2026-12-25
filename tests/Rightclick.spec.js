const {test,expect} = require('@playwright/test');

test('Right click', async({page})=>{

    await page.goto('https://vinothqaacademy.com/mouse-event/');
    
    //approach 1
    const button =  await page.locator('#rightBtn').click({button:'right'});

   // approach 2
   //await button.click({button:'right'});

   await page.waitForTimeout(5000);



});