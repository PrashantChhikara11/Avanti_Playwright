/**
 * Test Case: Help Pages (Scenario 11)
 *
 * Tags: @master @regression @web
 *
 * Steps:
 * 1) Help > FAQs: verify heading and FAQ categories
 * 2) Help > Financial Hardship Support: verify heading and "How to apply"
 * 3) Help > Feedback & Complaints: verify heading and "Our Complaints Process"
 */

import { test, expect } from '../../fixtures/pageFixtures';

const HELP_PAGES = [
    { menuItem: 'FAQs', heading: 'Frequently Asked Questions', sections: ['General', 'Managing your loan', 'Applying for a loan'] },
    { menuItem: 'Financial Hardship Support', heading: 'Financial Hardship Support', sections: ['How to apply'] },
    { menuItem: 'Feedback & Complaints', heading: 'Feedback & Complaints', sections: ['Our Complaints Process'] },
];

test('Help menu pages show expected headings and sections @master @regression @web', async ({ homePage, contentPage }) => {

    for (const [index, helpPage] of HELP_PAGES.entries()) {
        await test.step(`${index + 1}) Help > ${helpPage.menuItem}`, async () => {
            if (index > 0) {
                await homePage.open();
            }
            await homePage.openSubMenuItem('Help', helpPage.menuItem);

            expect(await contentPage.getHeadingText(), `h1 should be "${helpPage.heading}"`).toBe(helpPage.heading);
            for (const section of helpPage.sections) {
                expect(await contentPage.isSectionHeadingVisible(section), `"${section}" section should be displayed`).toBeTruthy();
            }
        });
    }

    console.log('✅ ✔️ Help pages test completed successfully!');
});
