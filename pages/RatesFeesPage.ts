import { Page, Locator } from '@playwright/test';

export class RatesFeesPage {
    private readonly page: Page;

    // Locators
    private readonly personalLoanFeesSection: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.personalLoanFeesSection = page.locator('#PL_fees');
    }

    /**
     * Checks whether the personal loan fees section (#PL_fees) is inside the browser viewport
     * @returns Promise<boolean> - true if the section is in view
     */
    async isPersonalLoanFeesSectionInView(): Promise<boolean> {
        return await this.personalLoanFeesSection.evaluate((element) => {
            const box = element.getBoundingClientRect();
            return box.bottom > 0 && box.top < window.innerHeight;
        });
    }
}
