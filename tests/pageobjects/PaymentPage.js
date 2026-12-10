const {expect} = require('@playwright/test');
class PaymentPage {
    constructor(page) {
        this.page = page;
        this.country = page.locator("[placeholder*='Country']");
        this.CountryDropDown = page.locator(".ta-results ");
        this.checkoutButton = page.locator(".action__submit");
    }


    async placeOrder(username,countryKeys, country) {
        await this.country.pressSequentially(`${countryKeys}`, { delay: 150 });
        await this.CountryDropDown.first().waitFor();
        const optionsCount = await this.CountryDropDown.locator("button").count();
        for (let i = 0; i < optionsCount; i++) {
            const text = await this.CountryDropDown.locator("button").nth(i).textContent();
            if (text === country) {
                await this.CountryDropDown.locator("button").nth(i).click();
                break;
            }
        }
        expect(this.page.locator(".user__name [type='text']").first()).toHaveText(username);
        await this.checkoutButton.click();
    }
}
module.exports = { PaymentPage };