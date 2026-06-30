import {test} from "@playwright/test"

test('Test by getByTestid ', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/ui/data-testid-page.html'); //enter the url
    //data-testid --mandatory to have
    await page.getByTestId('email-input').fill('naveen@gmail.com');
    await page.getByTestId('username-input').fill('Rohit@0707');

    await page.pause();

    // await page.goto('			');
    // await page.getByTestId('FormControl1').fill('naveen@open.com');


    // await page.pause();
    // //hubspot: data-test-id in the DOM

})