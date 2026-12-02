import { Page, Locator } from '@playwright/test';
import { envConfig } from '../avanti/utils/envConfig';

/**
 * Common content page of the Avanti site (product, help, contact pages):
 * a single h1 heading plus section headings.
 */
export class ContentPage {
    private readonly page: Page;

    // Locators
    private readonly pageHeading: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.pageHeading = page.getByRole('heading', { level: 1 });
    }

    /**
     * Opens a page by its path relative to AVANTI_BASE_URL
     * @param path - e.g. "/products/auto-loans/"
     * @returns Promise<number> - HTTP status code of the response (0 if none)
     */
    async open(path: string): Promise<number> {
        const url = new URL(path, envConfig.baseUrl).toString();
        const response = await this.page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: envConfig.navigationTimeout,
        });
        return response ? response.status() : 0;
    }

    /**
     * Returns the page h1 heading text
     * @returns Promise<string> - Heading text with whitespace collapsed
     */
    async getHeadingText(): Promise<string> {
        return (await this.pageHeading.innerText()).replace(/\s+/g, ' ').trim();
    }

    /**
     * Returns the browser tab title
     * @returns Promise<string> - Page title
     */
    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    /**
     * Returns the current URL
     * @returns string - Page URL
     */
    getUrl(): string {
        return this.page.url();
    }

    /**
     * Checks that a section heading (h2-h4) is visible on the page
     * @param sectionName - Exact section heading text
     * @returns Promise<boolean> - true if the section heading is visible
     */
    async isSectionHeadingVisible(sectionName: string): Promise<boolean> {
        const heading = this.page.getByRole('heading', { name: sectionName, exact: true }).first();
        try {
            await heading.waitFor({ state: 'visible' });
            return true;
        } catch (error) {
            console.log(`Section heading "${sectionName}" not visible: ${error}`);
            return false;
        }
    }
}
