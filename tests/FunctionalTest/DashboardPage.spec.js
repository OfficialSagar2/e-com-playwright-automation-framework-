const { test, expect } = require('../../fixtures/testBase');

test.describe('E2E Flow With Fixture', () => {
    test.beforeEach(async ({ page, token }) => {
        await page.addInitScript(value => { window.localStorage.setItem('token', value); }, token);
        const loginpage = new LoginPage(page);
        await loginpage.goTo();

    });
    test("@dashboard All Product List  Visibility ", async ({ page }) => {
        const productList = await page.locator(".card-body b").allTextContents();
        console.log(productList);

        await page.getByRole('button', { name: 'View' }).first().click();
        await page.waitForLoadState("load");
        await expect(page.getByRole('heading', { name: 'ADIDAS ORIGINAL' })).toBeVisible();
    });

    test("@dashboard No Cart Page  Visibility ", async ({ page }) => {
        await page.getByText('HOME ORDERS Cart Sign Out').click();
        await page.waitForLoadState("load");
        await expect(page.getByRole('heading', { name: 'No Products in Your Cart !' })).toBeVisible();

    });
    test("@dashboard Search Field Testing ", async ({ page }) => {
        await page.getByRole('textbox', { name: 'search' }).fill('ADIDAS ORIGINAL');
        await page.getByRole('textbox', { name: 'search' }).press('Enter');
        await expect(page.getByText('textbox', { name: 'ADIDAS ORIGINAL' })).toBeVisible();   // check product is showing or not 

        await page.getByRole('textbox', { name: 'search' }).fill('ZARA COAT');
        await page.getByRole('textbox', { name: 'search' }).press('Enter');
        await expect(page.getByText('textbox', { name: 'ZARA COAT' })).toBeVisible();
    });


    test("@dashboard Price Range Field Testing ", async ({ page }) => {
        await page.getByRole('textbox', { name: 'Min Price' }).click();
        await page.getByRole('textbox', { name: 'Min Price' }).fill('11000');

        await page.getByRole('textbox', { name: 'Max Price' }).click();
        await page.getByRole('textbox', { name: 'Max Price' }).fill('12000');
        await page.getByRole('textbox', { name: 'Max Price' }).press('Enter');

        const productList = await page.locator(".card-body b").allTextContents();
        console.log(productList);
    });

    test("@dashboard Price Range Field Testing ", async ({ page }) => {
        await page.locator('#sidebar').getByText('fashion')
        await page.getByRole('checkbox').first().check();
        await expect(page.getByLabel('No Products Found')).toBeVisible();

        await page.getByRole('checkbox').first().uncheck();
        await page.locator('#sidebar').getByText('electronics');
        await page.getByRole('checkbox').nth(2).check();

        const productList = await page.locator(".card-body b").allTextContents();
        console.log(productList);
    });

    test("@dashboard Link Field Testing ", async ({ page }) => {
        await page.getByText('Next page').click();
        const page1Promise = page.waitForEvent('popup');
        await page.getByRole('link', { name: 'Get Shortlisted by Recruiters' }).click();
        const page1 = await page1Promise;
        await page1.getByRole('heading', { name: 'Hire by Real Skills, Not' }).click();
        await page1.getByRole('button', { name: 'Close popup' }).click();
    });
});