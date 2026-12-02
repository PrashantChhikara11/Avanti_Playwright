import { Page, Locator } from '@playwright/test';

export class FaqPage {
    private readonly page: Page;

    // Locators
    private readonly paymentPanel: Locator;
    private readonly paymentPanelTitle: Locator;
    private readonly paymentPanelBody: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.paymentPanel = page.locator('#how-to-make-a-payment');
        this.paymentPanelTitle = this.paymentPanel.locator('.vc_tta-title-text');
        this.paymentPanelBody = this.paymentPanel.locator('.vc_tta-panel-body');
    }

    /**
     * Returns the title of the "make a payment" FAQ panel
     * @returns Promise<string> - Panel title text
     */
    async getPaymentPanelTitle(): Promise<string> {
        return (await this.paymentPanelTitle.innerText()).trim();
    }

    /**
     * Checks that the "make a payment" FAQ panel is displayed and expanded
     * (the accordion marks the open panel with the "vc_active" class)
     * @returns Promise<boolean> - true if the panel is expanded and its answer is visible
     */
    async isPaymentPanelExpanded(): Promise<boolean> {
        try {
            await this.paymentPanelBody.waitFor({ state: 'visible' });
            const panelClass = await this.paymentPanel.getAttribute('class');
            return panelClass !== null && panelClass.includes('vc_active');
        } catch (error) {
            console.log(`Error checking payment FAQ panel: ${error}`);
            return false;
        }
    }
}
