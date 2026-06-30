

import { test } from '@playwright/test';

test('google Title test', async ({page}) => {

    await page.goto('https://google.com'); // this will open url
    let Title : string=await page.title();
    console.log(Title);

    let url:string= page.url();
    console.log(url);
    
});