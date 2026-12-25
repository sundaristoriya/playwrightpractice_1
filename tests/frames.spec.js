const{test,expect} = require ('@playwright/test');

test('frames',async({page})=>{

    await page.goto('https://demo.automationtesting.in/Frames.html#google_vignette');

    //page.frame("//div[@class='col-xs-6 col-xs-offset-5']");

    //total number of fram\
    const allframs = page.frames();
    console.log("total number of frams:",allframs.length);

    //approach -1
   // await page.frameLocator('iframe[src="SingleFrame.html"]').locator('[type="text"]').fill("sundar")

    //approach -2
    const frame1 = page.frame({url:'https://demo.automationtesting.in/SingleFrame.html'});
    await frame1.fill('[type="text"]', "Hello" );

    
    
    await page.waitForTimeout(5000);




}); 