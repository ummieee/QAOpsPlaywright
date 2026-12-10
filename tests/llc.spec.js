import {test, expect} from '@playwright/test';

test('@Web Playwright special locators', async({page})=>{
    
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();       
    await page.getByLabel("Employed").check();// or check() for checkboxes
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button" ,{name: 'Submit'}).click();   
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); // here just returns doesnt fail

    expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10_000}); // pass or fail
    await page.getByRole("link", {name:'Shop'}).click();
    await expect(page.locator(".my-4").first()).toHaveText("Shop");
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button",{name:"Add "}).click(); // {name:"Add "} this is optional as only one button

})

test('Playwright timeouts ', async({page})=>{

    test.setTimeout(60000);

    const slowExpect = expect.configure({timeout:9000})
    page.setDefaultTimeout(9000);

    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").click();       
    await page.getByLabel("Employed").check();// or check() for checkboxes
    await page.getByLabel("Gender").selectOption("Male");
    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button" ,{name: 'Submit'}).click();   
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); // here just returns doesnt fail

    expeslowExpectct(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible(); // pass or fail
    await page.getByRole("link", {name:'Shop'}).click({timeout:15000});

    await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");
    await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button",{name:"Add "}).click(); // {name:"Add "} this is optional as only one button
 
})
