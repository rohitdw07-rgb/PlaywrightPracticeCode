import {Frame, FrameLocator, test} from "@playwright/test";

test('frame locator test', async({page})=>{
    await page.goto('https://www.formsite.com/templates/registration-form-templates/vehicle-registration-form/');
    await page.getByTitle('Vehicle-Registration-Forms-and-Examples').click();

    //i-frame Dom

    let framelocator : FrameLocator =page.frameLocator('#frame-one748593425');//capture frame 

    await framelocator.getByRole('textbox',{name: 'Location'}).fill('Pune');
    await framelocator.locator('#RESULT_TextField-1').fill('My Title');

    let header : string= await page.locator('.details__form-preview-title').innerText();// this element is outside of the i frame so we can drectly fetch this
    console.log(header);


    await page.pause();
})


test('frame test 2', async({page})=>{

    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');

    let header =await page.frameLocator(('[name="main"]')).getByRole('heading',{name:'Title bar'}).textContent();
    console.log(header);

    let footer : string=await page.frameLocator(('[name="bot"]')).getByRole('heading',{name:'Footer'}).innerText();
    console.log(footer);

    await page.pause();
})


test('Total Number of frame test', async({page})=>{

    await page.goto('https://www.londonfreelance.org/courses/frames/index.html');

    let allFrame : Frame[]= page.frames();// no need to find any locator frames() method will give all frame avilable on page directly
    let countOfFrame = allFrame.length;
    console.log(countOfFrame);

    for(let fr of allFrame){
        let frameName : string= fr.name();// name is like attribute on the frame directly we can use name() from frame to retrive the name of frame
        let frameUrl : string =fr.url();// using url() we can retrive url of frame 

        console.log( frameName , ' : ', frameUrl);
    }
    await page.pause();

})

test('nested iframe test', async({page})=>{

    await page.goto('https://www.dezlearn.com/nested-iframes-example/');

    let parentFrame = page.frameLocator('#parent_iframe');
    let childFrame = parentFrame.frameLocator('#iframe1');

    await childFrame.getByRole('button', { name: 'Click Here' }).click();
    let mesg = await childFrame.locator('#processing').innerText();
    console.log(mesg);

    console.log('----------');

    await parentFrame.getByRole('button', { name: 'Click Here' }).click();
    let outerMesg = await parentFrame.locator('#processing').innerText();
    console.log(outerMesg);


    // await page.frameLocator('#parent_iframe')
    //     .frameLocator('#iframe1')
    //     .getByRole('button', { name: 'Click Here' }).click();


    await page.pause();

})