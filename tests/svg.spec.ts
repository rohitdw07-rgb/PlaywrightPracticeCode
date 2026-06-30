
import {Locator, test} from "@playwright/test";

//Svg
//CSS selector- only work normal way
//x-path- normal x path will not support
//loacl-name() and name()-----> will work

test('Svg element test', async({page})=>{

    await page.goto('https://www.flipkart.com/');
    await page.getByRole('textbox',{name:'Search for products'}).fill('Macbook Pro');
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Search for Products, Brands and More' }).locator('//*[local-name()="svg"]').click();

    await page.pause();
})

test('svg graph element test', async({page})=>{

    await page.goto('https://petdiseasealerts.org/forecast-map');
    await page.waitForTimeout(5000);

    let frame= page.frameLocator('iframe[id*="map-instance"]');

    let allRegions : Locator[]=await frame.locator('g.region').all();
    console.log('Total number of region: ', allRegions.length);

     for (let reg of allRegions) {
        //await reg.hover();

        let box = await reg.boundingBox();
        let centerX = box!.x + box!.width / 2;
        let centerY = box!.y + box!.height / 2;
        await page.mouse.move(centerX, centerY);

        let stateName = await reg.getAttribute('id');
        console.log(stateName);
        await page.waitForTimeout(500);

    }

    await page.pause();
})