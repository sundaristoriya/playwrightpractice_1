const {test,expect} = require ('@playwright/test');

test('Drag and Drop', async({page})=>{

    await page.goto('https://vinothqaacademy.com/mouse-event/');

    const Dragable = page.locator('#dragItem')
    const Dropzone = page.locator('#dropZone')

    //Approach1
    // await Dragable.hover()
    // await page.mouse.down()

    // await Dropzone.hover()
    // await page.mouse.up()

  //  await page.waitForTimeout(5000);

    //Approach2
    await Dragable.dragTo(Dropzone);
    await page.waitForTimeout(5000);


})