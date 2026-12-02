/**
 * Test Case: Product Pages - Data Driven (Scenario 12)
 *
 * Tags: @master @datadriven @web
 *
 * Data: testdata/avanti_productpages.json (one independent test per row)
 *
 * Steps (per row):
 * 1) Open AVANTI_BASE_URL + path
 * 2) Verify the page responds without an error
 * 3) Verify the h1 matches "heading" and the title contains "title"
 */

import path from 'path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../avanti/utils/DataReader';

type ProductPageRow = {
    testName?: string;
    TestName?: string;
    path: string;
    heading: string;
    title: string;
};

const dataFile = path.join(__dirname, '../../testdata/avanti_productpages.json');
const rows: ProductPageRow[] = DataProvider.readJson(dataFile);

for (const row of rows) {
    const testName = row.testName ?? row.TestName ?? row.path;

    test(`${testName} @master @datadriven @web`, async ({ contentPage }) => {

        await test.step(`1) Open ${row.path}`, async () => {
            const status = await contentPage.open(row.path);
            expect(status, `${row.path} should respond without an error`).toBeLessThan(400);
        });

        await test.step('2) Verify the heading and title', async () => {
            expect(await contentPage.getHeadingText(), `h1 should be "${row.heading}"`).toBe(row.heading);
            expect(await contentPage.getPageTitle(), `Title should contain "${row.title}"`).toContain(row.title);
        });

        console.log(`✅ ✔️ ${testName} completed successfully!`);
    });
}
