const {test, expect} = require('@playwright/test');

test("new page test", async({page})=>{
    const titles = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const product = 'ZARA COAT 3';
    const email = "ukumeshnaik@gmail.com"

    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").type("ukumeshnaik@gmail.com");
    await page.locator("#userPassword").type("Umesh@9632");
    await page.locator("#login").click();
    //====================================================================================
    //await titles.first().textContent(); 
    //await page.waitForLoadState("networkIdle");//waiting untill the all calls are successfully made 
    // network becomes idle in the netwprk tab so that below statment can show results
    //Not recommended may become flaky use waitfor
    //await titles.waitFor(); //works only if has single element
    //await titles.first().waitFor(); // waits only for first element
    await page.locator(".card-body b").first().waitFor();
    //const title = await titles.allTextContents(); //this method doesn't support auto waits hence using above wwait mechanisms
    //========================================================================================
    //console.log(title);

    // go to Zara coat 3 and add to cart
    const count = await products.count();
    for(let i=0; i<count;i++){
        if(await products.nth(i).locator("b").textContent() === product){
            // add prodcut to hte cart
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor(); // bcs isVisible from next line it doesnt support auto waiting
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(bool).toBeTruthy();
    //await expect(page.locator("h3", { hasText: 'ZARA COAT 3' })).toBeVisible();
    await page.locator("button:has-text('Checkout')").click();
    //await page.locator("text=Checkout").click();

    
    // Auto suggestive drop down
    await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:150});
    const dropdown = await page.locator(".ta-results ");
    await dropdown.first().waitFor();
    const optionsCount = await dropdown.locator("button").count();
    for(let i=0; i<optionsCount;i++){
        const text = await dropdown.locator("button").nth(i).textContent();
        if(text === " India"){
            dropdown.locator("button").nth(i).click();
            break;
        }
    }
    expect (page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderIdText = await page.locator("td.em-spacer-1 label:not([routerlink])").textContent();
    const orderId = orderIdText.replace(/\|/g,"").trim();
    console.log(orderId);

    // table validation 
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr ");
    for(let i=0; i<await rows.count();i++){
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderId)){
            await rows.nth(i).locator("button").first().click(); 
            break;
        }
    }
                
    //const orderidDetailsPage = await page.locator(".col-text").textContent();
    await expect(page.locator(".col-text")).toContainText(orderId);
    })
