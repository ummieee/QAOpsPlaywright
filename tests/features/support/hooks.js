const { Before, After, BeforeStep, AfterStep, Status } = require("@cucumber/cucumber");
const {chromium} = require('@playwright/test');
const {POManager} = require('../../pageobjects/POManager.js')

Before({ timeout: 60000 },async function () {
    this.browser = await chromium.launch({
        headless:true
    });
    const context = await this.browser.newContext();
    this.page = await context.newPage();

    this.poManager = new POManager(this.page);
});

BeforeStep({tags:"@foo or @bar" },async function(){

})
BeforeStep({tags:"@foo and @bar" },async function(){

})

AfterStep(async function({result}){
    if(result.status === Status.FAILED){
        await this.page.screenshot({path:'screenshot1.png'});
    }
})
After(async function () {
    console.log("I am last to execute");
})
