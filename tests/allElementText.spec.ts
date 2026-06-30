
import{test} from "@playwright/test";

test('get text of all element test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let innertextOfAllLink : string[] = await page.locator('a[href]').allInnerTexts();
    let innerTextContentOfLink : string[]= await page.locator('a[href]').allTextContents();

    for(let e of innertextOfAllLink){
        
        console.log(e);
    }
    for(let e of innerTextContentOfLink){
        console.log(e);
    }

    await page.pause();
})