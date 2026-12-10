const {test, expect, request} = require("@playwright/test");
const ApIUtils = require('./utils/ApIUtils');

const loginPayload = {userEmail: "ukumeshnaik@gmail.com", userPassword: "Umesh@9632"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let response;

test.beforeAll(async () => {
  const APIContext = await request.newContext();
  const apiUtils = new ApIUtils(APIContext, loginPayload);
  response = await apiUtils.createOrder(orderPayload);
});

 // verify if order created is showing in history page
    // precondition create aorder and get orderId
test("@API new page test", async({page})=>{


   await page.addInitScript(value=>{
    window.localStorage.setItem('token', value);
   }, response.token);


    await page.goto("https://rahulshettyacademy.com/client"); 
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const rows = await page.locator("tbody tr");
    for(let i=0; i<await rows.count();i++){
        const rowOrderId = await rows.nth(i).locator("th").textContent();
        if(response.orderId.includes(rowOrderId)){
            await rows.nth(i).locator("button").first().click(); 
            break;
        }
    }
    await page.pause();
    });





