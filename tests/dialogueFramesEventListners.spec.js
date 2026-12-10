const {test, expect} = require('@playwright/test')

test.describe.configure({mode:'parallel'});
test('Hidden elements/popus', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // navigations
    // await page.goto("https://www.google.com/");
    // await page.goBack();
    // await page.goForward();

    expect(await page.locator('#displayed-text ')).toBeVisible();
    await page.locator('#hide-textbox').click();
    expect(await page.locator('#displayed-text ')).toBeHidden(); 
})

test('java/javascript alerts popus', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    page.on('dialog',async dialog=>{await dialog.dismiss()});
    await page.locator('#confirmbtn').click();
})

test('hover', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   await page.locator('button#mousehover').hover();
   await page.locator('.mouse-hover-content a[href="#top"]').click();
})

test('frames', async({page})=>{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    const framesPage = await page.frameLocator("#courses-iframe");
    await framesPage.locator('a[href="lifetime-access"]').filter({ hasText: 'All Access plan' }).first().click();
    //await framesPage.locator('a[href="lifetime-access"]',{hasText: "All Access plan"})

    const textCheck = await framesPage.locator('.text h2').textContent();
    const joinersCount = textCheck.split(" ")[1];
    console.log(joinersCount);
})

test('Screeenshots and visual comparisons', async({page})=>{
     await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect (page.locator('#displayed-text ')).toBeVisible();
    await page.locator('#displayed-text').screenshot({path: 'elementScreenshot.png'});
    await page.locator('#hide-textbox').click();
    await page.screenshot({path: 'screenshot.png'});
    expect(await page.locator('#displayed-text ')).toBeHidden();
})

test('Visual testing', async({page})=>
{
    await page.goto("https://www.rediff.com/");
    expect(await page.screenshot()).toMatchSnapshot('landing.png');
})



