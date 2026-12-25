const{test,expect} = require ('@playwright/test');

test.skip('Alert with OK',async({page})=>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    //enableing alert handling
    page.on('dialog',async dialog =>{

        expect(dialog.type()).toContain('alert');
        expect(dialog.message()).toContain('I am an alert box!');
        await dialog.accept();
    });

    await page.click('#alertBtn');
    await page.waitForTimeout(5000);


});

test.skip('confirmation Dialog alert with oK and cancel',async({page})=>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    //enableing alert handling
    page.on('dialog',async dialog =>{

        expect(dialog.type()).toContain('confirm');
        expect(dialog.message()).toContain('Press a button!');
        await dialog.accept(); //close by using OK button.
       // await dialog.dismiss(); // close by using cancel button.
    });

    await page.click('#confirmBtn');
    await expect(page.locator('#demo')).toHaveText('You pressed OK!');
    await page.waitForTimeout(5000);

});

test('Prompt Dialog alert',async({page})=>{
     
    await page.goto("https://testautomationpractice.blogspot.com/");

    //enableing alert handling
    page.on('dialog',async dialog =>{

        expect(dialog.type()).toContain('prompt');
        expect(dialog.message()).toContain('Please enter your name:');
        expect(dialog.defaultValue()).toContain('Harry Potter');
        await dialog.accept('sundar'); //close by using OK button with name sundar
       // await dialog.dismiss(); // close by using cancel button.
    });

    await page.click('#promptBtn');
    await expect(page.locator('#demo')).toHaveText('Hello sundar! How are you today?');
    await page.waitForTimeout(5000);


});