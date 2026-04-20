const { expect } = require('@playwright/test');

class CheckoutPage 
{

    constructor(page) {
        this.page = page;
        this.cvv = page.locator(".small [type='text']");
        this.name = page.locator(".field [class='input txt']");
        this.submit = page.locator(".action__submit");
    }

    async fillPaymentDetails(cvv, nameOnCard, countryName) {

        await this.cvv.first().fill(cvv);
        await this.name.last().fill(nameOnCard);

        await this.page.locator("[placeholder*='Country']").pressSequentially(countryName);
        const dropdown = this.page.locator(".search-item");
        await dropdown.waitFor();
        const optioncount = await dropdown.locator("button").count();

        for (let i = 0; i < optioncount; i++) {
            const optiontext = await dropdown.locator("button").nth(i).textContent();
            if (optiontext === " India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }

        await this.submit.click();
    }
    async summaryPage() 
    {
        await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderId = await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log(orderId);
    }
}
module.exports = { CheckoutPage };