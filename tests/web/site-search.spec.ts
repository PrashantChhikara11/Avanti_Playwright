/**
 * Test Case: Site Search (Scenario 9)
 *
 * Tags: @master @regression @web
 *
 * Steps:
 * 1) Open the application and search for the Helper search term
 * 2) Verify the Search Results heading and page title
 * 3) Verify results are listed and include the expected result
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../avanti/utils/helper';

test('Site search returns the expected result @master @regression @web', async ({ homePage, contentPage, searchResultsPage }) => {
    const { searchTerm, expectedResult } = Helper.getSearchDetails();

    await test.step('1) Search the site', async () => {
        await homePage.search(searchTerm);
    });

    await test.step('2) Verify the results page heading and title', async () => {
        expect(await contentPage.getHeadingText(), 'h1 should be "Search Results"').toBe('Search Results');
        const title = await contentPage.getPageTitle();
        expect(title, 'Title should contain "You searched for"').toContain('You searched for');
        expect(title, `Title should contain the search term "${searchTerm}"`).toContain(searchTerm);
    });

    await test.step('3) Verify the listed results', async () => {
        const results = await searchResultsPage.getResultTitles();
        expect(results.length, 'At least one result should be listed').toBeGreaterThan(0);
        expect(results, `Results should include "${expectedResult}"`).toContain(expectedResult);
    });

    console.log('✅ ✔️ Site search test completed successfully!');
});
