const{test,expect} = require ('@playwright/test');
const { url } = require('node:inspector');

test('Inner frames',async({page})=>{

    await page.goto('https://demo.automationtesting.in/Frames.html#google_vignette');

    //parent frame by using url
    const parentfram = page.frame({url:'https://demo.automationtesting.in/MultipleFrames.html'});

    //nested frame
    const childfram = parentfram.childFrames();
    await childfram[0].locator('[type="text"]').fill("sundar");

     await page.waitForTimeout(5000);


});