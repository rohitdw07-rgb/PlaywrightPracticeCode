
import path from "node:path";
import {Browser, chromium , Page } from "playwright"

(async()=>{

    let browser : Browser = await chromium.launch({channel :'chrome', headless: false});
    let page : Page = await browser.newPage();
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/login', {waitUntil : 'load'});
    await page.waitForTimeout(2000);
    await page.getByRole('textbox', { name: 'E-Mail Address' }).fill('rohitware98500@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Rohit@0707');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForTimeout(2000);
    await page.waitForSelector("img[title='naveenopencart']");
    //await page.pause();

    await page.context().storageState({path:'storageStage.json'});
    await browser.close();
    

})();