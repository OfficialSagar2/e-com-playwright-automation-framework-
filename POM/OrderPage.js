class OrderPage {

    constructor(page) {
       this.page=page;
       this.myOrder = page.locator("button[routerlink*='myorders']");
    }

    async orderListPage() 
    {
        await this.myOrder.click();
        await this.page.locator("tbody").waitFor();
        const rows = await this.page.locator("tbody tr");

        for (let i = 0; i < rows.count(); i++) 
        {
            const roworderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(roworderId)) 
            {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }

    }
}
module.exports={OrderPage};