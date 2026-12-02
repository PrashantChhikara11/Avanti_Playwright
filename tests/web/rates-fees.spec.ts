/**
 * Test Case: Rates & Fees Page (Scenario 7)
 *
 * Tags: @master @regression @web
 *
 * Steps:
 * 1) Open the application and click Rates & Fees
 * 2) Verify the URL, heading and the three loan rate sections
 * 3) Open Rates & Fees > Personal Loans and verify the fees section is in view
 */

import { test, expect } from '../../fixtures/pageFixtures';

// Visible heading of each loan section (the "... Loan Interest Rates" tables sit in collapsed accordions)
const RATE_SECTIONS = ['Auto Interest Rate Guide', 'Personal Interest Rate Guide', 'Property Interest Rate Guide'];

test('Rates & Fees page shows all loan sections @master @regression @web', async ({ homePage, contentPage, ratesFeesPage }) => {

    await test.step('1) Open Rates & Fees from the main navigation', async () => {
        await homePage.clickMainNavItem('Rates & Fees');
        expect(contentPage.getUrl(), 'URL should end with /rates-fees/').toMatch(/\/rates-fees\/$/);
        expect(await contentPage.getHeadingText(), 'h1 should be "Rates & Fees"').toBe('Rates & Fees');
    });

    await test.step('2) Verify the auto, personal and property loan rate sections', async () => {
        for (const section of RATE_SECTIONS) {
            expect(await contentPage.isSectionHeadingVisible(section), `"${section}" section should be present`).toBeTruthy();
        }
    });

    await test.step('3) Open Rates & Fees > Personal Loans', async () => {
        // Start from the homepage: on the Rates & Fees page itself the site scrolls
        // to the section without adding #PL_fees to the URL
        await homePage.open();
        await homePage.openSubMenuItem('Rates & Fees', 'Personal Loans');
        await expect.poll(() => contentPage.getUrl(), { message: 'URL should contain #PL_fees' }).toContain('#PL_fees');
        await expect.poll(() => ratesFeesPage.isPersonalLoanFeesSectionInView(), { message: 'Personal loan fees section should be in view' }).toBeTruthy();
    });

    console.log('✅ ✔️ Rates & Fees test completed successfully!');
});
