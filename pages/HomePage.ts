import { Page, Locator } from '@playwright/test';
import { envConfig } from '../avanti/utils/envConfig';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly lnkLogo: Locator;
    private readonly lnkMakeAPayment: Locator;
    private readonly lnkLogIn: Locator;
    private readonly heroHeading: Locator;
    private readonly mainNavItems: Locator;
    private readonly loanCalculatorHeading: Locator;
    private readonly txtSearch: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        // The header renders a hidden mobile copy of each link, so only the visible one is used
        this.lnkLogo = page.getByRole('banner').getByRole('link', { name: 'Avanti Logo' });
        this.lnkMakeAPayment = page.getByRole('banner').getByRole('link', { name: 'Make a Payment', exact: true }).filter({ visible: true });
        this.lnkLogIn = page.getByRole('banner').getByRole('link', { name: 'Log In' }).filter({ visible: true });
        this.heroHeading = page.getByRole('heading', { level: 1, name: 'Moving lending forward' });
        this.mainNavItems = page.locator('#menu-main-navigation-menu > li');
        this.loanCalculatorHeading = page.getByRole('heading', { level: 2, name: 'Loan calculator' });
        this.txtSearch = page.locator('input.gd_search_form_field');
    }

    /**
     * Opens the Avanti homepage (AVANTI_BASE_URL)
     */
    async open(): Promise<void> {
        await this.page.goto(envConfig.baseUrl as string, {
            waitUntil: 'domcontentloaded',
            timeout: envConfig.navigationTimeout,
        });
    }

    /**
     * Returns the browser tab title
     * @returns Promise<string> - Page title
     */
    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Verifies the homepage is displayed by checking the hero heading
     * @returns Promise<boolean> - true if the hero heading is visible
     */
    async isHomePageExists(): Promise<boolean> {
        try {
            await this.heroHeading.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Error checking homepage: ${error}`);
            return false;
        }
    }

    /**
     * Checks the Avanti logo link in the header
     * @returns Promise<boolean> - true if the logo is visible
     */
    async isLogoVisible(): Promise<boolean> {
        return await this.lnkLogo.isVisible();
    }

    /**
     * Checks the Make a Payment link in the header
     * @returns Promise<boolean> - true if the link is visible
     */
    async isMakeAPaymentLinkVisible(): Promise<boolean> {
        return await this.lnkMakeAPayment.isVisible();
    }

    /**
     * Checks the Log In link in the header
     * @returns Promise<boolean> - true if the link is visible
     */
    async isLogInLinkVisible(): Promise<boolean> {
        return await this.lnkLogIn.isVisible();
    }

    /**
     * Checks that a top-level main navigation item is visible
     * @param menuName - Menu text, e.g. "Products"
     * @returns Promise<boolean> - true if the menu item is visible
     */
    async isMainNavItemVisible(menuName: string): Promise<boolean> {
        return await this.getMainNavItem(menuName).isVisible();
    }

    /**
     * Opens a main navigation menu by hovering it, then clicks one of its sub-menu links
     * @param menuName - Top-level menu text, e.g. "Products"
     * @param subMenuName - Sub-menu link text, e.g. "Auto Loans"
     */
    async openSubMenuItem(menuName: string, subMenuName: string): Promise<void> {
        try {
            const menuItem = this.getMainNavItem(menuName);
            await menuItem.hover();
            await menuItem.getByRole('link', { name: subMenuName, exact: true }).click();
            await this.page.waitForLoadState('domcontentloaded');
        } catch (error) {
            console.log(`Error opening "${menuName} > ${subMenuName}": ${error}`);
            throw error;
        }
    }

    /**
     * Clicks a top-level main navigation link, e.g. "Rates & Fees"
     * @param menuName - Top-level menu text
     */
    async clickMainNavItem(menuName: string): Promise<void> {
        await this.getMainNavItem(menuName).getByRole('link', { name: menuName, exact: true }).click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Clicks the Make a Payment link in the header
     */
    async clickMakeAPayment(): Promise<void> {
        await this.lnkMakeAPayment.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Returns the href of the header Log In link
     * @returns Promise<string | null> - Link target
     */
    async getLogInHref(): Promise<string | null> {
        return await this.lnkLogIn.getAttribute('href');
    }

    /**
     * Clicks the header Log In link (no credentials are entered)
     */
    async clickLogIn(): Promise<void> {
        await this.lnkLogIn.click();
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Checks the Loan calculator section heading
     * @returns Promise<boolean> - true if the section is visible
     */
    async isLoanCalculatorVisible(): Promise<boolean> {
        await this.loanCalculatorHeading.scrollIntoViewIfNeeded();
        return await this.loanCalculatorHeading.isVisible();
    }

    /**
     * Enters a term in the site search field and submits it
     * @param searchTerm - Text to search for
     */
    async search(searchTerm: string): Promise<void> {
        await this.txtSearch.fill(searchTerm);
        await this.txtSearch.press('Enter');
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Returns the top-level <li> of a main navigation menu
     * @param menuName - Top-level menu text
     * @returns Locator - The menu item
     */
    private getMainNavItem(menuName: string): Locator {
        const escaped = menuName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return this.mainNavItems.filter({ hasText: new RegExp(`^\\s*${escaped}`) }).first();
    }
}
