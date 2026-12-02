import { test as base } from '@playwright/test';
import { envConfig } from '../avanti/utils/envConfig';
import { HomePage } from '../pages/HomePage';
import { LoanCalculatorPage } from '../pages/LoanCalculatorPage';
import { ContentPage } from '../pages/ContentPage';
import { RatesFeesPage } from '../pages/RatesFeesPage';
import { FaqPage } from '../pages/FaqPage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

// envConfig calls dotenv.config(), so AVANTI_* values from the shared root .env are loaded here
const APP_URL = envConfig.baseUrl as string;

type PageFixtures = {
    homePage: HomePage;
    loanCalculatorPage: LoanCalculatorPage;
    contentPage: ContentPage;
    ratesFeesPage: RatesFeesPage;
    faqPage: FaqPage;
    searchResultsPage: SearchResultsPage;
};

export const test = base.extend<PageFixtures>({
    // Entry point: opens AVANTI_BASE_URL
    homePage: async ({ page }, use) => {
        await page.goto(APP_URL, { waitUntil: 'domcontentloaded', timeout: envConfig.navigationTimeout });
        await use(new HomePage(page));
    },
    loanCalculatorPage: async ({ page }, use) => {
        await use(new LoanCalculatorPage(page));
    },
    contentPage: async ({ page }, use) => {
        await use(new ContentPage(page));
    },
    ratesFeesPage: async ({ page }, use) => {
        await use(new RatesFeesPage(page));
    },
    faqPage: async ({ page }, use) => {
        await use(new FaqPage(page));
    },
    searchResultsPage: async ({ page }, use) => {
        await use(new SearchResultsPage(page));
    },
});

test.afterEach(async ({ page, context }) => {
    if (!page.isClosed()) {
        await page.close();
    }
    await context.close();
});

export { expect } from '@playwright/test';
