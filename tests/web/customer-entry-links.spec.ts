/**
 * Test Case: Customer Entry Links - No Submission (Scenario 10)
 *
 * Tags: @master @regression @web
 *
 * Read-only: no credentials are entered and Apply Now is never clicked.
 *
 * Steps:
 * 1) Verify the header Log In link points to the AVANTI_LOGIN_URL host
 * 2) Click Log In and verify the login page loads on that host
 * 3) Return to the homepage and verify Apply Now points to AVANTI_APPLY_URL_HOST
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { envConfig } from '../../avanti/utils/envConfig';

test('Log In and Apply Now point to the Avanti hosts @master @regression @web', async ({ page, homePage, loanCalculatorPage }) => {
    const loginHost = new URL(envConfig.loginUrl as string).host;
    const applyHost = envConfig.applyUrlHost as string;

    await test.step('1) Verify the Log In link target', async () => {
        const loginHref = await homePage.getLogInHref();
        expect(loginHref, 'Log In link should have an href').toBeTruthy();
        expect(new URL(loginHref as string).host, `Log In link should point to ${loginHost}`).toBe(loginHost);
    });

    await test.step('2) Open the login page without entering credentials', async () => {
        await homePage.clickLogIn();
        expect(new URL(page.url()).host, `Login page should load on ${loginHost}`).toBe(loginHost);
    });

    await test.step('3) Verify the Apply Now link target', async () => {
        await homePage.open();
        await loanCalculatorPage.scrollToCalculator();
        const applyHref = await loanCalculatorPage.getApplyNowHref();
        expect(applyHref, 'Apply Now link should have an href').toBeTruthy();
        expect(new URL(applyHref as string).host, `Apply Now should point to ${applyHost}`).toBe(applyHost);
    });

    console.log('✅ ✔️ Customer entry links test completed successfully!');
});
