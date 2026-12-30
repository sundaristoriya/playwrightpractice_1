const{test,expect} = require ('@playwright/test');

test("Locators", async({page})=>{
        await page.goto("https://demoqa.com/automation-practice-form");
        //using Css locators -ID
        await pagwae.locator("#firstName").click();
        await page.locator("#firstName").click();
        // await page.fill('#firstName', 'Sundar');
        await page.locator("#lastName").fill("Munuswamy");
       // await page.fill('#lastName','Munuswamy');
        await page.locator("#userEmail").fill("Sundar@gmail.com");
        await page.click("#gender-radio-1");
        await page.locator("#userNumber").fill("9566192650");

        await page.locator("#hobbies-checkbox-1").check();

        //using CSS locator- class
        await page.locator(".subjects-auto-complete__input").fill("Filling Subject space")

        //using locator -attribute
        await page.locator('id=currentAddress').fill("Chennai");

        //using X-path - ID
        await page.locator("//input[@id='firstName']").fill("Sundar");
        await page.locator("//input[@id='lastName']").fill('Munuswamy');

        //using X-path -class
        await page.locator("//div[@class='subjects-auto-complete__input-container css-19bb58m']").fill('filling subject space');


        //using x-path -text
        await page.locator("//label[text()='Sports']").check();


        
        //using timeout for 5sec
        await page.waitForTimeout(5000)
        


}) 


test.only('multipel locator',async({page})=>{

        await page.goto("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_4uhrie6xi7_e&adgrpid=155259814713&hvpone=&hvptwo=&hvadid=831286012526&hvpos=&hvnetw=g&hvrand=11486918327293273031&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9061910&hvtargid=kwd-776851800707&hvcampaign=20577402623&hydadcr=5619_2525671&mcid=11c0c69d7e1c3f8b89596be6ab98a91e&hvocijid=11486918327293273031--&hvexpln=nav&gad_source=1");

        await page.locator("//i[@class='hm-icon nav-sprite']").click();
        await page.locator("//a[(text()='New Releases')]").click();
        const multipelelement = await page.$$("//span[@class='a-list-item']//li");

        for(let link in multipelelement)
        {
                const linktext = await link.textContent();
                console.log(linktext);
        }


});  