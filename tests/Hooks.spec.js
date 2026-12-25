const { test, expect } = require('@playwright/test');

test.describe('Banking Login Tests', () => {

    // Runs before every test
    test.beforeEach(async ({ page }) => {

        await page.goto('https://your-banking-app-url');

    });

    // Test case 1
    test('Verify successful login', async ({ page }) => {

        await page.getByPlaceholder('Enter username')
            .fill('customer01');

        await page.getByPlaceholder('Enter password')
            .fill('Bank@123');

        await page.getByRole('button', { name: 'Login' })
            .click();

        await expect(
            page.getByText('Welcome to Internet Banking')
        ).toBeVisible();

    });

    // Test case 2
    test('Verify invalid login', async ({ page }) => {

        await page.getByPlaceholder('Enter username')
            .fill('wronguser');

        await page.getByPlaceholder('Enter password')
            .fill('wrongpassword');

        await page.getByRole('button', { name: 'Login' })
            .click();

        await expect(
            page.getByText('Invalid username or password')
        ).toBeVisible();

    });

    // Runs after every test
    test.afterEach(async ({ page }) => {

        console.log('Completed test:', page.url());

    });

});