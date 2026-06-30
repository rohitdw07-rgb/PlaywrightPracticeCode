import {Page, test} from "@playwright/test";

test('Drop dowm test without select tag', async({page})=>{

    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox').click();

    await page.locator('span.comboTreeItemTitle')
                        .filter({hasText :'choice 5'})
                        .first()
                        .click();





    await page.pause();

})

test('select multiple choices from dropdown test', async({page})=>{
    await page.goto('https://www.jqueryscript.net/demo/Drop-Down-Combo-Tree/');
    await page.locator('#justAnInputBox').click();

    await selectdtropDown(page, ['choice 5','choice 4', 'choice 6 2 2','choice 7']);

    await page.pause();

})

async function selectdtropDown(page :Page , choices : string[]): Promise<void>{

    for(let ch of choices){
        await page.locator('span.comboTreeItemTitle').filter({hasText :`${ch}`}).first().click();
    }

}