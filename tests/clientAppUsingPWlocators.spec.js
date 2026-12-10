const {test, expect} = require('@playwright/test');

test("new page test", async({page})=>{
    const titles = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const product = 'ZARA COAT 3';
    const email = "ukumeshnaik@gmail.com"

    await page.goto("https://rahulshettyacademy.com/client");
    await page.getByPlaceholder("email@example.com").fill("ukumeshnaik@gmail.com");                 
    await page.getByPlaceholder("enter your passsword").type("Umesh@9632");
    await page.getByRole("button",{name:"Login"}).click();
    //====================================================================================
    //await titles.first().textContent(); 
    //await page.waitForLoadState("networkIdle")    ;//waiting untill the all calls are successfully made 
    // network becomes idle in the netwprk tab so that below statment can show results
    //Not recommended may become flaky use waitfor
    //await titles.waitFor(); //works only if has single element
    //await titles.first().waitFor(); // waits only for first element
    await page.locator(".card-body b").first().waitFor();
    //const title = await titles.allTextContents(); //this method doesn't support auto waits hence using above wwait mechanisms
    //========================================================================================
    //console.log(title);

    // go to Zara coat 3 and add to cart
    
    await page.locator(".card-body").filter({hasText:"ZARA COAT 3"}).getByRole("button",{name:"Add To Cart"}).click();
    await page.getByRole("listitem").getByRole("button",{name:"Cart"}).click();

    await page.locator("div li").first().waitFor(); // bcs isVisible from next line it doesnt support auto waiting
    await expect(page.getByText("ZARA COAT 3")).toBeVisible();
    //await expect(page.locator("h3", { hasText: 'ZARA COAT 3' })).toBeVisible();
    await page.getByRole("button",{name:"Checkout   "}).click();
    //await page.locator("text=Checkout").click();

    
    // Auto suggestive drop down
    await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:150});
    await page.getByRole("button",{name:"India"}).nth(1).click();

    await page.getByText("Place Order").click();
    
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
    const orderIdText = await page.locator("tbody").filter({hasText:"Thankyou for the order."}).locator("label.ng-star-inserted").textContent();
    const orderId = orderIdText.replace(/\|/g,"").trim();


    await page.getByRole("listitem").filter({hasText:"ORDERS"}).getByRole("button").click();

    await expect(page.getByRole("table").getByText(orderId)).toBeVisible();
    await page.getByRole("row").filter({hasText:orderId}).getByRole("button",{name:"View"}).click();
    await expect(page.getByText(orderId)).toBeVisible();
    

    // table validation 


    })
