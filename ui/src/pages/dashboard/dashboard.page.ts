import type {Page, Locator} from "playwright/test";

export class DashboardPage {
    readonly page: Page;

    // Locators
    readonly appName: Locator;
    readonly historyButton: Locator;
    readonly depositButton: Locator;
    readonly transferButton: Locator;
    readonly payBillsButton: Locator;
    readonly cardsButton: Locator;
    readonly loansButton: Locator;
    readonly referButton: Locator;
    readonly notificationsButton: Locator;
    readonly profileButton: Locator;

    constructor(page:Page){
        this.page = page;

        // Locators
        this.appName = page.getByText('NNovaBank');
        this.historyButton = page.getByRole('button', { name: 'History' });
        this.depositButton = page.getByRole('button', { name: 'Deposit', exact: true });
        this.transferButton = page.getByRole('button', { name: 'Transfer', exact: true });
        this.payBillsButton = page.getByRole('button', { name: 'Pay Bills', exact: true });
        this.cardsButton = page.getByRole('button', { name: 'Cards' });
        this.loansButton = page.getByRole('button', { name: 'Loans' });
        this.referButton = page.getByRole('button', { name: 'Refer and Earn' });
        this.notificationsButton = page.getByRole('button', { name: 'Notifications' });
        this.profileButton = page.getByRole('button', { name: 'Profile' });

    }
}