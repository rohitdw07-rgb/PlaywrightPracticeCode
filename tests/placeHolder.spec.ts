import {test} from "@playwright/test"

test('element by placeholder test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByPlaceholder('First Name').fill('Testing');
    await page.getByPlaceholder('Telephone').fill('9898989898');
    await page.getByPlaceholder('Password',{exact: true}).fill('test@123');
    await page.getByPlaceholder('Password Confirm').fill('test@123');

    await page.pause();

})