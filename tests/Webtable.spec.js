const{test,expect} = require ('@playwright/test');

test('webtable handling', async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');
    //capture table
   const table = page.locator("#productTable");

   // 1)total number of rows and columns
   
   //columns 
   const colums = table.locator('thead tr th');
   console.log("number of columns:", await colums.count());

   //rows
   const row = table.locator('tbody tr');
   console.log("number of rows:", await row.count());

   expect(await colums.count()).toBe(4);
   expect(await row.count()).toBe(5);

   //2) select the product4 check box

//    const matched_product = row.filter({
//         has: page.locator('td'),
//         hasText: 'Smartwatch'
//    })
//   await matched_product.locator('[type="checkbox"]').check();

  //3) select multiple products by reusable fuctions

  await slectmultipleproduct(row,page,'Smartphone');
  await slectmultipleproduct(row,page,'Tablet');
  await slectmultipleproduct(row,page,'Wireless Earbuds');

  // Print all products details using loops

  for(let i =0; i<await row.count(); i++)
  {     
        const current_row = row.nth(i);
        const tds = current_row.locator('td');
        for(let j=0; j<await tds.count()-1; j++)
        {
          console.log(await tds.nth(j).textContent());
        }

  }

  // Pagination - read data from all the pages in the table

   const pages =  page.locator('#pagination li a')
   console.log("number of pages in the table:", await pages.count());

   for(let p=0; p< await pages.count(); p++){

    if(p>0){
        await pages.nth(p).click();
    }
      for(let i = 0; i<await row.count(); i++){
        const current_row = row.nth(0);
        const tds = current_row.locator('td');

        for(let j =0; j<await colums.count();j++){
            console.log(await tds.nth(j).textContent());
        }
  }


}



  await page.waitForTimeout(5000);
});

async function slectmultipleproduct(row,page,name) {

    const matched_product = row.filter({
            has: page.locator('td'),
            hasText: name
    });

    await matched_product.locator('[type="checkbox"]').check();

    
}