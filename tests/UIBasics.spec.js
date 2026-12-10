const {test,expect} = require ('@playwright/test');

// test('First PLaywright test', function(){
//     //playwright code here
// })

test(`Browser context playwright test`, async ({page }/* or {browser}*/)=>{
//  const context = await browser.newContext();
//  const page = await context.newPage();
const username = page.locator('#username');
const signin = page.locator('#signInBtn');
const password = page.locator("[type='password']");
const card_titles = page.locator(".card-body a");

 await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
 console.log(await page.title());

 await username.fill("rahulshetty"); //or use type which is deprecated
 await password.fill("Learning@830$3mK2"); 
 await signin.click();
 const message = await page.locator("[style*='block']").textContent();
 await expect(page.locator("[style*='block']")).toContainText('Incorrect');
//  console.log(message);
//  await expect(message).toContainText('Incorrect'); // Invalid syntax use this assertion to the locator 
await username.fill("");//unfill or wipe
await username.fill("rahulshettyacademy");
await signin.click();
console.log(await card_titles.first().textContent());
console.log(await card_titles.nth(1).textContent());
const titles = await card_titles.allTextContents(); //
console.log(titles);
//expect (titles.toContainText());
})

test("UI COntrols", async({page})=>{

const username = page.locator('#username');
const signin = page.locator('#signInBtn');
const password = page.locator("[type='password']");
const dropdown = page.locator("select.form-control ");
const documentLink= page.locator('[href= "https://rahulshettyacademy.com/documents-request"]');

await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
 console.log(await page.title());

 await username.fill("rahulshetty"); //or use type which is deprecated
 await password.fill("Learning@830$3mK2"); 
 //=================================> Dropdowns ======================================>
 await dropdown.selectOption("consult");
 //=================================== Radio buttons ==================================>
await page.locator(".radiotextsty ").last().click();
await page.locator("#okayBtn").click();
await expect (page.locator(".radiotextsty").last()).toBeChecked();
//  await page.pause();
//===================================== CheckBox =========================================>
await page.locator("#terms").click(); //checked
await expect(page.locator("#terms")).toBeChecked();
await page.locator("#terms").uncheck(); // To Unckeck
//await expect(page.locator(".ternms")).toBeChecked(); // This doesn't work for Uncheck() method
expect(await page.locator("#terms").isChecked()).toBeFalsy();
await expect(documentLink).toHaveAttribute('class','blinkingText');
})


test("WIndow handling",async({browser})=>{
const context = await browser.newContext();
const page = await context.newPage();
const username =  page.locator("#username");
await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
const documentLink= page.locator('[href*="documents-request"]');  

//============================= switching to new window or page=======================>
    //wait/listen  for if any new page open and new page is opened
   const [newPage/*,newPage2 */] = await Promise.all  // Making two statements asynchronous to run together
   ([ 
    context.waitForEvent('page'),
    documentLink.click()
   ]); 
   const text = await newPage.locator(".red").textContent();
   console.log(text);
   await expect(text).toContain("Please email");
   const array_texts = text.split("@");
   const domain_username = array_texts[1].split(" ")[0];
   console.log(domain_username); //rahulshettyacademy.com

   await username.type(domain_username) ;//Parent page
   console.log(await username.inputValue()); //toget the text of input fields
})