
import {test} from "@playwright/test"

test('google serach test', async({page})=>{

    await page.goto('https://www.google.com');
    await page.getByRole('combobox',{name :'search'}).fill('Naveen Automation Labs');
    await page.locator('div.wM6W7d span').filter({hasText :'github'}).click();




    await page.pause();

})

test('amazon serach test ', async({page})=>{

    await page.goto('https://www.amazon.com');
    await page.getByRole('searchbox',{name :'Search Amazon'}).fill('MacBook Pro');
    await page.locator('div.s-suggestion span').filter({hasText :'charger'}).click();

    await page.pause();
})


test('search exact macbook pro' , async({page})=>{
    await page.goto('https://www.amazon.com');
    await page.getByRole('searchbox',{name :'Search Amazon'}).fill('MacBook Pro');
    //await page.getByRole('button',{name:'Macbook pro', exact: true}).click();
    await page.getByRole('button', { name: 'macbook pro', exact: true }).click();


    await page.pause();


})