
import {test, Page ,Browser, Locator} from "@playwright/test";


test('Two window test', async({browser})=>{

    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://orangehrm.com/contact-sales');

    let [childWindow] =await Promise.all([
        context.waitForEvent('page'),
        page.getByRole('link',{name:'About Us'}).click()
    ])

    await childWindow.waitForLoadState();

    let allPages= context.pages();
    console.log('Total Number Of Pages ', allPages.length);

    await childWindow.bringToFront();

    console.log('Title of Child page :', await childWindow.title());
    //close child window
    await childWindow.close();


    await page.bringToFront();
    console.log('Parent page Title :', await page.title());


    await page.pause();

})

test('Multiple window handle test', async({browser})=>{

    let context= await browser.newContext();
    let page = await context.newPage();

    await page.goto('https://orangehrm.com/contact-sales');

    //store all locators in array
    let links : Locator[]=[
        page.getByRole('link', { name: 'About Us' }),
        page.getByRole('link', { name: 'Contact Us' }),
        page.getByRole('link', { name: 'Press Releases' }),
        page.getByRole('link', { name: 'Become a Partner' })
        
    ];

    let childWindowPages : Page[]=[];

    for(let e of links){
        let [childWin]=await Promise.all([
            context.waitForEvent('page'),
            e.click()
        ])
        await childWin.waitForLoadState();
        childWindowPages.push(childWin);
    }

    console.log('Total pages : ', context.pages().length);

    //go to the each child window and gets its title then close it
    for(let i=0; i< childWindowPages.length; i++){
        let child= childWindowPages[i];
        await child.bringToFront();
        console.log(await child.title());
        await child.waitForTimeout(1000);
        await child.close();
    }

    await page.bringToFront();
    console.log('Title of Main Page:' , await page.title());
    console.log('Reaming pages :', await context.pages().length);

    await page.pause();
})


