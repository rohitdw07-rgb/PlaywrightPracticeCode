
import {test} from "@playwright/test";

test('js pop up alert handle test',async({page})=>{

    //1. Alert -- just accept its
    page.on('dialog', async(popup)=>{

        if(popup.type()==='alert'){
            console.log(popup.message());
            await popup.accept();
        }

    });

    //2. Confirm ---just accept it

    page.on('dialog', async(popup)=>{

        if(popup.type()==='confirm'){ //confirm
            console.log(popup.message());
            await popup.accept();// this will accept this popup---click on ok
            //await popup.dismiss()// this will cancel ---click on cancel
        }

    });

    //3. prompt---pass text and accept it

    page.on('dialog', async(popup)=>{

        if(popup.type()==='prompt'){
            console.log(popup.message());
            await popup.accept('Naveen Automation Lab');// click ok
        }
    });

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
    await page.getByRole('button',{name: 'Click for JS Alert'}).click();
    await page.waitForTimeout(3000);

     await page.getByRole('button', { name: 'Click for JS Confirm' }).click(); //alwys handled
    await page.waitForTimeout(3000);

    await page.getByRole('button', { name: 'Click for JS Prompt' }).click();///alwys handled
    await page.waitForTimeout(3000);


    await page.getByRole('button', { name: 'Click for JS Alert' }).click(); //PW will accept it or it wont be handled

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click(); //alwys handled

    await page.getByRole('button', { name: 'Click for JS Alert' }).click(); //PW will accept it or it wont be handled


    await page.getByRole('button', { name: 'Click for JS Alert' }).click(); //PW will accept it or it wont be handled

    await page.getByRole('button', { name: 'Click for JS Confirm' }).click(); //alwys handled

    await page.pause();

})