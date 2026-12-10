const {test, expect, request} = require("@playwright/test");
const ApIUtils = require('./utils/ApIUtils');

const loginPayload = {userEmail: "ukumeshnaik@gmail.com", userPassword: "Umesh@9632"};
const orderPayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const fakePayLoadOrder = {data: [], message: "No Orders"}; // javascript objcct
let response;

test.beforeAll(async () => {
  const APIContext = await request.newContext();        
  const apiUtils = new ApIUtils(APIContext, loginPayload);
  response = await apiUtils.createOrder(orderPayload);
});

test("new page test", async({page})=>{

   await page.addInitScript(value=>{
    window.localStorage.setItem('token', value);
   }, response.token);


    await page.goto("https://rahulshettyacademy.com/client");
   await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", 
        async route =>{
            //INtercepting response - API response->{playwirght fakeresponse} ->browser-render dara on front end
            const routeResponse = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayLoadOrder); // convert javascript object to json string          
            route.fulfill(
                {
                    response,
                    body
                }
            )
        }
    );
 
    await page.locator("button[routerlink*='myorders']").click();
   // await page.pause();// or 
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator('.mt-4').textContent());
})
    