# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: llc.spec.js >> @Web Playwright special locators
- Location: tests\llc.spec.js:3:1

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('.my-4').first()
Expected: "Shop"
Received: "Shop Name"
Timeout:  5000ms

Call log:
  - Expect "toHaveText" locator('.my-4').first() with timeout 5000ms
  - waiting for locator('.my-4').first()
    12 × locator resolved to <h1 class="my-4">Shop Name</h1>
       - unexpected value "Shop Name"

```

```yaml
- heading "Shop Name" [level=1]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test('@Web Playwright special locators', async({page})=>{
  4  |     
  5  |     await page.goto("https://rahulshettyacademy.com/angularpractice/");
  6  |     await page.getByLabel("Check me out if you Love IceCreams!").click();       
  7  |     await page.getByLabel("Employed").check();// or check() for checkboxes
  8  |     await page.getByLabel("Gender").selectOption("Male");
  9  |     await page.getByPlaceholder("Password").fill("abc123");
  10 |     await page.getByRole("button" ,{name: 'Submit'}).click();   
  11 |     await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); // here just returns doesnt fail
  12 | 
  13 |     expect(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible({timeout:10_000}); // pass or fail
  14 |     await page.getByRole("link", {name:'Shop'}).click();
> 15 |     await expect(page.locator(".my-4").first()).toHaveText("Shop");
     |                                                 ^ Error: expect(locator).toHaveText(expected) failed
  16 |     await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button",{name:"Add "}).click(); // {name:"Add "} this is optional as only one button
  17 | 
  18 | })
  19 | 
  20 | test('Playwright timeouts ', async({page})=>{
  21 | 
  22 |     test.setTimeout(60000);
  23 | 
  24 |     const slowExpect = expect.configure({timeout:9000})
  25 |     page.setDefaultTimeout(9000);
  26 | 
  27 |     await page.goto("https://rahulshettyacademy.com/angularpractice/");
  28 |     await page.getByLabel("Check me out if you Love IceCreams!").click();       
  29 |     await page.getByLabel("Employed").check();// or check() for checkboxes
  30 |     await page.getByLabel("Gender").selectOption("Male");
  31 |     await page.getByPlaceholder("Password").fill("abc123");
  32 |     await page.getByRole("button" ,{name: 'Submit'}).click();   
  33 |     await page.getByText("Success! The Form has been submitted successfully!.").isVisible(); // here just returns doesnt fail
  34 | 
  35 |     expeslowExpectct(page.getByText("Success! The Form has been submitted successfully!.")).toBeVisible(); // pass or fail
  36 |     await page.getByRole("link", {name:'Shop'}).click({timeout:15000});
  37 | 
  38 |     await slowExpect(page.locator(".my-4").first()).toHaveText("Shop");
  39 |     await page.locator("app-card").filter({hasText:"Nokia Edge"}).getByRole("button",{name:"Add "}).click(); // {name:"Add "} this is optional as only one button
  40 |  
  41 | })
  42 | 
```