import {test} from '@playwright/test'

test.use({storageState :'saucedemoStorage.json'});
test('login satate test',async({page})=>{

    await page.goto('https://www.saucedemo.com/cart.html');

    await page.pause();
})