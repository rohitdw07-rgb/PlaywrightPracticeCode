

import {test} from "@playwright/test"

test('fill test with delay', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox',{name:'First Name'}).pressSequentially('Naveen Automation Labs', {delay :500});
 
    await page.pause();

})