

import {test} from "@playwright/test";

test('page load test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home', {waitUntil :"load"});
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=common/home', {waitUntil :"domcontentloaded"});

    //page load state:
    //1. load-- wait till load all element (Images, css, element ,script)  this is default state
    //2. DomContentloaded--- wait till all dom content is avilable (HTML)
    //3. networkideal--- if the network is ideal then only load url
    //4. commit--- considered to operation finish when the respose received from server and the document starting loaded

})