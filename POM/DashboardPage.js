const { expect } = require('@playwright/test');
class DashBoardPage {

    constructor(page) {

        this.page = page;
        this.products = page.locator(".card-body");
        this.productTextlist = page.locator(".card-body b");
        this.cart = page.locator("[routerlink*='cart']")
    }

    async searchProduct(prodName) {

         // Wait for products
        await this.productTextlist.first().waitFor();
        
        // Validate page loaded
        await expect(this.page.getByText("Automation Practice")).toBeVisible();

        // List of all products
        const title = await this.productTextlist.allTextContents();
        console.log(title);

        const count = await this.products.count();

        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() === prodName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }
    async cartPage() {

        await this.cart.click();
        await this.page.locator("div li").first().waitFor();
        const boolean = await this.page.locator("h3:has-text('iphone 13 pro')").isVisible();
        expect(boolean).toBeTruthy();
        await this.page.locator("text=Checkout").click();
    }
}
module.exports = { DashBoardPage };