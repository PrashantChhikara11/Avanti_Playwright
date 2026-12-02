/**
 * Test Case: Products Navigation (Scenario 2)
 *
 * Tags: @master @regression @web
 *
 * Steps (for each product):
 * 1) Open the application
 * 2) Hover Products in the main navigation and click the product
 * 3) Verify the URL and the h1 heading
 */

import { test, expect } from '../../fixtures/pageFixtures';

const PRODUCTS = [
    { menuItem: 'Auto Loans', urlPath: '/products/auto-loans/', heading: 'Auto Loans' },
    { menuItem: 'Business Loans', urlPath: '/products/business-loans/', heading: 'Business Loans' },
    { menuItem: 'Personal Loans', urlPath: '/products/personal-loans/', heading: 'Personal Loans' },
    { menuItem: 'Property Loans', urlPath: '/products/home-loans/', heading: 'Property Loans' },
];

test('Products menu opens each product page @master @regression @web', async ({ homePage, contentPage }) => {

    for (const [index, product] of PRODUCTS.entries()) {
        await test.step(`${index + 1}) Products > ${product.menuItem}`, async () => {
            if (index > 0) {
                await homePage.open();
            }
            await homePage.openSubMenuItem('Products', product.menuItem);

            expect(contentPage.getUrl(), `URL should end with ${product.urlPath}`).toMatch(new RegExp(`${product.urlPath}$`));
            expect(await contentPage.getHeadingText(), `h1 should be "${product.heading}"`).toBe(product.heading);
        });
    }

    console.log('✅ ✔️ Products navigation test completed successfully!');
});
