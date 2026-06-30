import {test} from '@playwright/test'

test('open cart home page Test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/account');
    await page.waitForTimeout(2000);


})

test('open cart page test',async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart');
    await page.waitForTimeout(2000);

})