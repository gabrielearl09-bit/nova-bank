import { test, expect } from '@playwright/test';

test('Verify application is accessible', async ({ page }) => {

    const response = await page.goto('/');

    expect(response?.ok()).toBeTruthy();

    await expect(page.locator('body')).toBeVisible();
});