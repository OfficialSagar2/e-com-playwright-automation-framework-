const { test } = require('../../fixtures/testBase');
//const users = require('../../Utils/DataSet/DataSet.json');

test.describe('E2E Flow With Fixture', () => 
{
  //   users.forEach((data) => 
  // {

   test("Client Login ", async ({ page, token, dashboardPage, checkoutPage, orderPage, testData }) => 
   {
    await page.addInitScript(value => { window.localStorage.setItem('token', value);}, token);

    await page.goto("https://rahulshettyacademy.com/client");

    await dashboardPage.searchProduct(testData.prodName);
    await dashboardPage.cartPage();

    await checkoutPage.fillPaymentDetails(testData.cvv,testData.nameOnCard,testData.countryName);

    await checkoutPage.summaryPage();
    await orderPage.orderListPage();
   });

  // })
});