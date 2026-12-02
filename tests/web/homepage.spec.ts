/**
 * Test Case: Homepage Load (Scenario 1)
 *
 * Tags: @master @sanity @web
 *
 * Steps:
 * 1) Open the application
 * 2) Verify the page title and hero heading
 * 3) Verify the header logo, Make a Payment and Log In links
 * 4) Verify the main navigation items
 * 5) Verify the Loan calculator section
 */

import { test, expect } from '../../fixtures/pageFixtures';

const MAIN_NAV_ITEMS = ['Products', 'Rates & Fees', 'Customers', 'Help', 'Introducers', 'Investors', 'About Us'];

test('Homepage loads with key content @master @sanity @web', async ({ homePage }) => {

    await test.step('1) Verify the page title and hero heading', async () => {
        expect(await homePage.getPageTitle(), 'Page title should contain "Avanti Finance"').toContain('Avanti Finance');
        expect(await homePage.isHomePageExists(), 'Hero heading "Moving lending forward" should be displayed').toBeTruthy();
    });

    await test.step('2) Verify the header logo and links', async () => {
        expect(await homePage.isLogoVisible(), 'Avanti logo link should be visible in the header').toBeTruthy();
        expect(await homePage.isMakeAPaymentLinkVisible(), 'Header should show the Make a Payment link').toBeTruthy();
        expect(await homePage.isLogInLinkVisible(), 'Header should show the Log In link').toBeTruthy();
    });

    await test.step('3) Verify the main navigation items', async () => {
        for (const menuName of MAIN_NAV_ITEMS) {
            expect(await homePage.isMainNavItemVisible(menuName), `Main navigation should show "${menuName}"`).toBeTruthy();
        }
    });

    await test.step('4) Verify the Loan calculator section', async () => {
        expect(await homePage.isLoanCalculatorVisible(), 'Loan calculator section should be displayed').toBeTruthy();
    });

    console.log('✅ ✔️ Homepage load test completed successfully!');
});
