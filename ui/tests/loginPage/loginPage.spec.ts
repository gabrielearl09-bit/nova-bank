
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/login/login.page';
import { DashboardPage } from '../../src/pages/dashboard/dashboard.page';
import { env } from '../../src/config/env';

test.describe('Login', () => {

    test('User can log in with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);

        await loginPage.goto();
        await loginPage.login(env.email, env.password);

        await expect(dashboardPage.appName).toBeVisible();
    });

    test('User cannot log in with an invalid password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await loginPage.goto();
        await loginPage.login(env.email, 'invalid-password');

        await expect(loginPage.errorMessage).toBeVisible();
    });

});
