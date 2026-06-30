
import{Locator, test} from "@playwright/test"


test('locator chain test', async({page})=>{

    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('textbox', {name:'First Name'}).fill('Naveen Automation Labs');
    await page.locator('form').getByRole('checkbox').click();
    await page.locator('#column-right').getByRole('link',{name:'Login'}).click();

    await page.pause();

})

test('webtable checkbox click test', async({page})=>{

    await page.goto('https://qavbox.github.io/demo/webtable/');
    let tool = 'Coded UI';// stored td string in varible and used this to find the locator 
    await page.locator('#table01').locator('tr')
        .filter({ hasText: `${tool}` })
        .getByRole('checkbox')
        .click();

    await page.locator('#table01').locator('tr')
        .filter({hasText: 'Selenium'})
        .getByRole('button',{name:'Delete'})
        .click();   


    await page.pause();

})


test('webtable column value test', async({page})=>{

    await page.goto('https://qavbox.github.io/demo/webtable/');
    let value= await page.locator('#table02').locator('tr').filter({hasText:'Ashton Cox'}).locator('td').nth(3).innerText();
    console.log(value);

    await page.pause();
    

})


test('webtable user data test', async({page})=>{
    await page.goto('https://qavbox.github.io/demo/webtable/');
    let userData :string[]= await page.locator('#table02').locator('tr').filter({hasText:'Ashton Cox'}).locator('td').allInnerTexts();
    console.log(userData.length);


    for(let e of userData){
        console.log(e);
    }

    await page.pause();
})


test('total row and column test', async({page})=>{
    await page.goto('https://qavbox.github.io/demo/webtable/');
    let rowCount: number= await page.locator('#table02 tr').count();
    let columnCount: number= await page.locator('#table02 th').count();

    console.log('Row Count :', rowCount ,'and ', 'Column Count :', columnCount);

    await page.pause();
})


test('crickInfo data test', async({page})=>{
    await page.goto('https://www.espncricinfo.com/series/ipl-2026-1510719/chennai-super-kings-vs-mumbai-indians-44th-match-1529287/full-scorecard');
    let wktTakerName= await page.locator('table.ci-scorecard-table').first().locator('tr')
                .filter({hasText:'Tilak Varma'})
                .first().locator('td').nth(1).locator('span').last()
                .innerText();
    
    console.log(wktTakerName);            

    await page.pause();
})

test('get webtable full data', async({page})=>{
    await page.goto('https://www.w3schools.com/html/html_tables.asp');
    let webtableData: string[]= await page.locator('table').first().locator('tr').allInnerTexts();	

    for(let e of webtableData){
        console.log(e);
        console.log('=============');
    }

    await page.pause();
})


test('all checkbox check in webtable test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/webtable.html');

    let allCheckboxes : Locator[]=await page.locator('table tr td').getByRole('checkbox').all();

    for(let e of allCheckboxes){
        await e.click();

        await page.waitForTimeout(500);
    }

    await page.pause();
})