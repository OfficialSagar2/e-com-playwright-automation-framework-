const base = require('@playwright/test');

const { LoginPage } = require('../POM/LoginPage');
const { DashBoardPage } = require('../POM/DashboardPage');
const { CheckoutPage } = require('../POM/CheckoutPage');
const { OrderPage } = require('../POM/OrderPage');
const { LoginAPI } = require('../Utils/APIs/LoginAPI');
const DataSet = require('../Utils/DataSet/DataSet.json');

exports.test = base.test.extend({

  testData: async ({}, use) => 
  {
  await use(DataSet[0]); // now it's ARRAY
  },

  token: async ({ request }, use) => 
  {
    const loginPayload = {
      userEmail: DataSet.userEmail,
      userPassword: DataSet.userPassword
    };

  //  const apiContext = await request.newContext();
    const loginApi = new LoginAPI(request,loginPayload);
    const token = await loginApi.getToken();

    await use(token);
  },

  // 📄 Page Fixtures
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashBoardPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  orderPage: async ({ page }, use) => {
    await use(new OrderPage(page));
  },

  

});

exports.expect = base.expect;