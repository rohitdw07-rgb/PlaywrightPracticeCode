//IIFE function : config file is not applicable for this

import{Browser, chromium, Page} from "playwright"

(async()=>{

    //let browser: Browser= await chromium.launch({channel: 'chrome', headless : false})// this will open chrome
    //let browser : Browser= await chromium.launch({channel: 'chromium', headless: false})// this will CFT(chrome for test)
    //for opera , brave and safari browser need to give executable path
    let browser : Browser =await chromium.launch({channel: 'msedge', headless :false})
    let page : Page= await browser.newPage();
    await page.goto('https://www.amazon.com');
    await page.waitForTimeout(10000);
    let title: string= await page.title();
    console.log(`title is ${title}`);
    let url : string= page.url();
    console.log(`Url is ${url}`);
    await page.waitForTimeout(5000);
    await browser.close();
})();