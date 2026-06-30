
import{test} from "@playwright/test"

test('fetch text value test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');

    await page.getByRole('textbox',{name:'First Name'}).fill('Naveen Automation lab');
    let inputText= await page.getByRole('textbox',{name:'First Name'}).inputValue();

    console.log(inputText);


    await page.pause();

})