
import {test} from "@playwright/test"

test('Xpath locator test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await page.locator('//input[@name="firstname"]').fill('Rohit');

    // let header =await page.locator('//input[@name="firstname"]').textContent();
    // console.log(header);

    let header= await page.locator('//h1[text()="Register Account"]').textContent();
    console.log(header);

    let header1=await page.locator('//h1[text()="Register Account"]').innerText();
    console.log(header1);

    await page.pause();

})