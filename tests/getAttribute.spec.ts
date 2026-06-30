
import {test} from "@playwright/test";

test('attribute test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let placeholderAtt= await page.getByRole('textbox',{name:'First Name'}).getAttribute('placeholder')
    console.log(placeholderAtt);

    let linkatt= await page.getByRole('link',{name :'Forgotten Password'}).getAttribute('href');
    console.log(linkatt);


    let placeholderVal = await page.getByRole('textbox', { name: 'First Name' }).getAttribute('placeholder');
    console.log(placeholderVal);

    let hrefVal = await page.getByRole('link', { name: 'Forgotten Password' }).getAttribute('href');
    console.log(hrefVal);

    await page.pause();
})