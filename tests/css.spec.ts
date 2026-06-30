

import {test} from '@playwright/test';

test('css test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.locator('#input-firstname').fill('Rohit');
    await page.locator('input#input-email').fill('rohitware98500@gmail.com');

    await page.pause();

})