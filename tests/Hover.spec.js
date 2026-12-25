const{test,expect} = require('@playwright/test');

test('mouse hover', async({page})=>{

    await page.goto('https://vinothqaacademy.com/mouse-event/');

      //approach 1
     // await page.locator("#tooltipTarget").hover();

    //approach 2
    const Toooltiptext = page.locator("#tooltipTarget");
    await Toooltiptext.hover();

    await page.waitForTimeout(3000);

    




});