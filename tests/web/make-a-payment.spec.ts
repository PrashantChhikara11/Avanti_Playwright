/**
 * Test Case: How to Make a Payment (Scenario 8)
 *
 * Tags: @master @sanity @web
 *
 * Steps:
 * 1) Open the application and click Make a Payment in the header
 * 2) Verify the URL and FAQs heading
 * 3) Verify the payment FAQ panel is displayed and expanded
 */

import { test, expect } from '../../fixtures/pageFixtures';

test('Make a Payment link opens the payment FAQ @master @sanity @web', async ({ homePage, contentPage, faqPage }) => {

    await test.step('1) Click Make a Payment in the header', async () => {
        await homePage.clickMakeAPayment();
        expect(contentPage.getUrl(), 'URL should end with /faqs/#how-to-make-a-payment').toMatch(/\/faqs\/#how-to-make-a-payment$/);
    });

    await test.step('2) Verify the FAQs page heading', async () => {
        expect(await contentPage.getHeadingText(), 'h1 should be "Frequently Asked Questions"').toBe('Frequently Asked Questions');
    });

    await test.step('3) Verify the payment FAQ panel is expanded', async () => {
        // The live panel (#how-to-make-a-payment) is titled "How do I make a payment?"
        expect(await faqPage.getPaymentPanelTitle(), 'Payment FAQ panel title').toBe('How do I make a payment?');
        expect(await faqPage.isPaymentPanelExpanded(), 'Payment FAQ panel should be expanded with its answer visible').toBeTruthy();
    });

    console.log('✅ ✔️ Make a Payment test completed successfully!');
});
