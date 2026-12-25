const{test,expect} = require ('@playwright/test');

test('dropdown', async({page})=>{
    //approach -1
    await page.goto("https://automationtesting.co.uk/dropdown.html");

        //selecting dropdown with lable
//  await page.locator('#cars').selectOption({label:'BMW'});

        //selecting dropdown with visible text
//   await page.locator('//select[@name="cars"]').selectOption('Ford');

        // selecting dropdown with value
//    await page.locator('#cars').selectOption({value :'honda'});

        // selecting dropdown with index
//      await page.locator('#cars').selectOption({index:5});

        //Approach -2
//    await page.selectOption("#cars",'BMW');  // BY text

     //Assertions - approach 1
// 1) check number of options in dropdown
//    const options = page.locator("#cars");
//    await expect(options).toHaveCount(1);


// 2) check the number of option in dropdwon - approach -2
   const Options =  await page.$$('#cars');
   //console.log("Number of options :", Options.length);
   await expect(Options.length).toBe(1);


    await page.waitForTimeout(3000);



});

