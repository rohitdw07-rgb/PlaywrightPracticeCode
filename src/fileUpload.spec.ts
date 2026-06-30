
import {test} from "@playwright/test";

test('Single file upload test', async({page})=>{
    //It should have type="file" attribute 
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#single-file').setInputFiles("E:/spot speed data 23.pdf");

    await page.pause();

    //if we want to remove the uploaded file then need give blank array in setInputFiled method

    await page.locator('#single-file').setInputFiles([]);
    await page.pause();

})

test('Multiple file upload test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');
    await page.locator('#multi-file').setInputFiles([
        "D:/Pravin_Resume.pdf",
        "D:/spot speed data.pdf"
    ])

    await page.pause();
})


test ('file upload when type file is not present ', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/ui/file-upload.html');

    let [fileUpload]=await Promise.all([
        page.waitForEvent('filechooser'),
        page.locator('#custom-upload-btn').click()
    ])

    await fileUpload.setFiles([
        "D:/Pravin_Resume.pdf",
        "D:/spot speed data.pdf"
    ])


    await page.pause();
})