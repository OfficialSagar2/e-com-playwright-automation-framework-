const { test, expect, request } = require('@playwright/test');
const { LoginPage } = require('../../POM/LoginPage');
const { DashBoardPage } = require('../../POM/DashboardPage');
const { CheckoutPage } = require('../../POM/CheckoutPage');
const { OrderPage } = require('../../POM/OrderPage');
const { LoginAPI } = require('../../Utils/APIs/LoginAPI');
//javscript-> string-> Js object
const DataSet = require('../../Utils/DataSet/DataSet.json');

let token;

test.describe('E2E Flow', () => 
{

test.beforeAll(async ()=>
{
    const loginPayload= {
        userEmail: DataSet.userEmail, 
        userPassword: DataSet.userPassword
    };

    const apiContext = await request.newContext();
    const loginApi= new LoginAPI(apiContext,loginPayload);
    token = await loginApi.getToken();
});

test.only('Client Login', async ({ page }) => {

    await page.addInitScript(value=>{ window.localStorage.setItem('token',value);},token);
    
    // const username = "spawar@gmail.com";
    // const paswword = "Test@12345";
    const prodName = DataSet.prodName;
    const cvv= DataSet.cvv;
    const nameOnCard = DataSet.nameOnCard;
    const countryName = DataSet.countryName;

    const loginpage = new LoginPage(page);
    await loginpage.goTo();
    //await loginpage.validLogin(username, paswword);

    //Home Page , All Content
    const dashBoardPage =new DashBoardPage(page);
    await dashBoardPage.searchProduct(prodName);
    await dashBoardPage.cartPage();

    const checkoutPage =new CheckoutPage(page);
    await checkoutPage.fillPaymentDetails(cvv,nameOnCard,countryName);
    await checkoutPage.summaryPage();

    const orderPage = new OrderPage(page);
    await orderPage.orderListPage();

});
})