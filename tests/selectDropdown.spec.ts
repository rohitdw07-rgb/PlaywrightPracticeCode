
import {test} from "@playwright/test";
//when <select> tag is avilable then only selectoption() method need to use

test('Select values from dropdown when select Html tag is avilable test', async({page})=>{

    await page.goto('https://orangehrm.com/contact-sales');
    let currentValue : string= await page.getByRole('combobox', {name :'Country'}).inputValue();// inputValue method will give us the current value avilable in this field
    console.log(currentValue);
    page.waitForTimeout(500);

    await page.getByRole('combobox',{name: 'Country'}).selectOption('India'); // by directly providing value
    currentValue= await page.getByRole('combobox', {name :'Country'}).inputValue();// inputValue method will give us the current value avilable in this field
    console.log(currentValue);
    page.waitForTimeout(500);

    await page.getByRole('combobox',{name :'Country'}).selectOption({label:'Andorra'})/// we need to use this visble text is there
    currentValue= await page.getByRole('combobox', {name :'Country'}).inputValue();// inputValue method will give us the current value avilable in this field
    console.log(currentValue);
    page.waitForTimeout(500);

    await page.getByRole('combobox',{ name :'Country'}).selectOption({value:'Argentina'})// select by using value attribute
    currentValue= await page.getByRole('combobox', {name :'Country'}).inputValue();// inputValue method will give us the current value avilable in this field
    console.log(currentValue);
    page.waitForTimeout(500);

    await page.getByRole('combobox',{name:'Country'}).selectOption({index :10});// select by using the index
    currentValue= await page.getByRole('combobox', {name :'Country'}).inputValue();// inputValue method will give us the current value avilable in this field
    console.log(currentValue);
    page.waitForTimeout(500);
    

    await page.pause();
})


test('Select the Multiple values in the feild test',async({page})=>{

    await page.goto('https://selenium08.blogspot.com/2019/11/dropdown.html');
    await page.locator('select[name="Month"]').selectOption(["January", "May", "November"]);// to select the multiple values need to provide values in the array
    


    await page.pause();

})