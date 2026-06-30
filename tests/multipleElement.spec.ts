
import{Locator, test } from "@playwright/test";

test('Total links', async({page})=>{

    //link are with <a>--- this tag
    //images are with <img>----this tag
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let allLinkcount : number= await page.locator('a').count();

    console.log(allLinkcount);

    await page.pause();
})


test('Total links on the page', async({page})=>{

    //Links are with ----<a> this tag
    //images are with ----<img> this tag
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let locatorarr : Locator[]=await page.locator('a').all();// all method will return array of all locator avilable on page
    let totalLinkLocator=locatorarr.length;
    console.log(totalLinkLocator);
    //console.log(locatorarr);

    for(let e of locatorarr){
        let text= await e.innerText();
        let link= await e.getAttribute('href');

        console.log(text ,' : ', link);
    }

    await page.pause();

})

test('Total Images on page Test', async({page})=>{

    //<img> tag for images
    await page.goto('https://flipkart.com');
    let allImageLocator: Locator[]= await page.locator('img').all();
    let allImagesCount : number= allImageLocator.length;
    console.log(allImagesCount);

    for(let e of allImageLocator){

        let altValues = await e.getAttribute('alt');
        let srcvalues = await e.getAttribute('src');

        console.log( altValues , ' : ', srcvalues);
    }

    await page.pause();
})

test('Iterate over all links and click with break test ', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    let allElent : Locator[]=await page.locator('a.list-group-item').all();

    for(let e of allElent){
        await page.waitForTimeout(500);
        await e.highlight();
        let innertTextOfele : string=(await e.innerText()).trim();
        console.log(innertTextOfele);

        if(innertTextOfele ==='Transactions'){
            await e.click();
            break;
        }
    }

    await page.pause();

})