import { Page, Locator } from '@playwright/test';

export class SearchResultsPage {
    private readonly page: Page;

    // Locators
    private readonly resultTitles: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        // Each search result is a level-2 heading link inside the main content
        this.resultTitles = page.getByRole('main').getByRole('heading', { level: 2 }).getByRole('link');
    }

    /**
     * Returns the titles of all listed search results
     * @returns Promise<string[]> - Result titles
     */
    async getResultTitles(): Promise<string[]> {
        await this.resultTitles.first().waitFor({ state: 'visible' });
        const titles = await this.resultTitles.allInnerTexts();
        return titles.map((title) => title.trim());
    }
}
