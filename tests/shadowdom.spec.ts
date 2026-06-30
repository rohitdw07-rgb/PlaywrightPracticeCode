
import {test} from "@playwright/test";

test('shadow dom test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/ui/shadow-dom.html');
    await page.locator('#shadow-btn').click();

    //fill the form
    await page.getByText('Username').fill('Rohit');
    await page.getByRole('button',{name :'Submit'}).click();

    //2nd level
    await page.locator('#inner-input').fill('I love pw');

    //close Shadow DOM :
    await page.locator('#closed-input').fill('hey its closed');


    await page.pause();

})