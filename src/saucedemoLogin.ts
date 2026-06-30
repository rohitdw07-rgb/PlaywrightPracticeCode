
import { channel } from 'node:diagnostics_channel';
import {Browser, chromium} from 'playwright'

(async()=>{

    let browse= await chromium.launch({channel : 'chrome', headless : false});
    let page=await browse.newPage();
    page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    //await page.pause()
    await page.waitForTimeout(2000);
    await page.context().storageState({path: 'saucedemoStorage.json'});
    await browse.close();

})();