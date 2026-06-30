
import{test} from "@playwright/test"

test('Radio and checkbox test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=account/register');
    await page.getByRole('radio',{name:'Yes'}).click();
    await page.getByRole('radio',{name:'No'}).click();
    await page.getByRole('checkbox').click();   

    await page.pause();

})


test('Address field test',async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=42');

    let Address=`101, NFC
                 new colony,
                 south banglore,
                 near petrol pump,
                banglore,898989`;

    await page.getByRole('textbox',{name:'Textarea'}).fill(Address);            

    await page.pause();
})