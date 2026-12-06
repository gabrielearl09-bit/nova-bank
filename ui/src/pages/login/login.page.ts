
import type { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;

    // Sign In Tab
    readonly signInTab: Locator;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;
    readonly errorMessage: Locator;

    // Create Account Tab
    readonly createAccountTab: Locator;
    readonly nameInput: Locator;
    readonly referralCodeInput: Locator;
    readonly createAccountButton: Locator;


    constructor(page: Page) {
        this.page = page;

        // Sign In Tab
        this.signInTab = page.locator('#loginTab');
        this.emailInput = page.getByRole('textbox', { name: 'Email' })
        this.passwordInput = page.getByRole('textbox', { name: 'Password' })
        this.signInButton = page.locator('#login').getByRole('button', { name: 'Sign in' });
        this.errorMessage = page.getByText('Invalid credentials');

        // Create Account Tab
        this.createAccountTab = page.locator('#registerTab');
        this.nameInput = page.getByRole('textbox', { name: 'Name' });
        this.referralCodeInput = page.getByRole('textbox', { name: 'Referral code (optional)' });
        this.createAccountButton = page.locator('#register').getByRole('button', { name: 'Create account' })

    }

    async goto(): Promise<void> {
        await this.page.goto('');
    }

    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }
}
