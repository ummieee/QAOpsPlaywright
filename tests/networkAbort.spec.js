const { test, expect } = require('@playwright/test');

test('Browser context playwright test1', async ({ page }/* or {browser}*/) => {
    //  const context = await browser.newContext();
    //  const page = await context.newPage();
    await page.route("**/*.css", route=>{
        route.abort();

    })
    await page.route("**/*.{jpg,png,gif,jpeg}", route => {
        route.abort();
    })

    const username = page.locator('#username');
    const signin = page.locator('#signInBtn');
    const password = page.locator("[type='password']");
    const card_titles = page.locator(".card-body a");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title())
    await username.fill("rahulshettyacademy"); //or use type which is deprecated
    await password.fill("Learning@830$3mK2");
    await signin.click();
    const message = await page.locator("[style*='block']").textContent();
    await page.pause();
})

test('Browser context playwright test', async ({ page }) => {
 
    page.on('request', request => {
        console.log(request.url());
    })
    page.on('response', response => {
        console.log(response.url(), response.status() );
    })
    const username = page.locator('#username');
    const signin = page.locator('#signInBtn');
    const password = page.locator("[type='password']");
    const card_titles = page.locator(".card-body a");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title())
    await username.fill("rahulshettyacademy"); //or use type which is deprecated
    await password.fill("Learning@830$3mK2");
    await signin.click();
    const message = await page.locator("[style*='block']").textContent();
});