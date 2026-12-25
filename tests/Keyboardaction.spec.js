const {test,expect} = require ('@playwright/test');

test('Keyboard actions', async ({page})=>{

    await page.goto('https://gotranscript.com/text-compare');

    
    await page.getByPlaceholder('Paste one version of the text here').fill('Hello World');
    //ctrl +A  || we can use "press" when we have to use combination of two Keys
    await page.keyboard.press('Control+A');
    //ctrl +c
    await page.keyboard.press('Control+C');
    await page.getByPlaceholder('Paste another version of the text here').click();
    //ctrl + v
    await page.keyboard.press('Control+V');
    //Tab
    await page.keyboard.down('Tab');
    await page.keyboard.up('Tab');

    //click;
    await page.click('#simple');


    

   

    await page.waitForTimeout(3000);


});