const { test, expect } = require('../../fixtures/testBase');

test.describe('Login Page Tests', () => 
{
  test('Valid Login', async ({ page, loginPage, testData }) => 
  {
    await loginPage.goTo();
    await loginPage.validLogin(testData.userEmail, testData.userPassword);

    await expect(page).toHaveURL(/dashboard/); // or any validation

  });

  test('Invalid Password', async ({ loginPage , testData}) => 
  {
    await loginPage.goTo();
    await loginPage.validLogin(testData.userEmail, "wrongPassword");
    
    await expect(loginPage.errorMessage).toBeVisible();

  });

  test('Invalid Email', async ({ loginPage,testData }) => 
  {
    await loginPage.goTo();
    await loginPage.validLogin("wrong@gmail.com", testData.userPassword);
    
    await expect(loginPage.errorMessage).toBeVisible();
    console.log(await loginPage.errorMessage.textContent());

  });

  test('Both Empty Data ', async ({ loginPage }) => 
  {
    await loginPage.goTo();
    await loginPage.validLogin("", "");
    
   await expect(loginPage.emailErroMsg).toBeVisible();
   console.log(await loginPage.emailErroMsg.textContent());

   await expect(loginPage.pwdErroMsg).toBeVisible();
   console.log(await loginPage.pwdErroMsg.textContent());

  });

  test('One Empty Data ', async ({loginPage,testData }) => 
  {
    await loginPage.goTo();
    await loginPage.validLogin("", testData.userPassword);
    
    await expect(loginPage.emailErroMsg).toBeVisible();
    console.log(await loginPage.emailErroMsg.textContent());

  });

  test('Login button state', async ({ loginPage }) => 
  {
    await loginPage.goTo();
    await expect(loginPage.loginButton).toBeEnabled();
  });

});