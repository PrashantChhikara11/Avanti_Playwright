/**
 * Test Cases: Loan Calculator (Scenarios 3-6)
 *
 * Tags: @master @sanity / @regression @web
 *
 * Read-only: the calculator is only adjusted on the page, nothing is submitted.
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { Helper } from '../../avanti/utils/helper';

const CURRENCY = /^\$\d{1,3}(,\d{3})*\.\d{2}$/;
const PERSONAL_LOAN = "I'd like an unsecured personal loan";
const CAR_LOAN = "I'd like a car loan";
const HOME_LOAN = "I'd like a home loan";

test.describe('Loan Calculator', () => {

    test.beforeEach(async ({ homePage, loanCalculatorPage }) => {
        expect(await homePage.isHomePageExists(), 'Homepage should be displayed').toBeTruthy();
        await loanCalculatorPage.scrollToCalculator();
    });

    // ---------------------------------------------------------
    // Scenario 3 - Default Repayments
    // ---------------------------------------------------------

    test('Loan calculator shows default personal loan repayments @master @sanity @web', async ({ loanCalculatorPage }) => {
        const expected = Helper.getLoanCalculatorDetails();

        await test.step('1) Verify the default loan type and tab', async () => {
            expect(await loanCalculatorPage.isLoanTypeSelected(expected.loanType), `"${expected.loanType}" should be selected`).toBeTruthy();
            expect(await loanCalculatorPage.isMyLoanRepaymentsTabActive(), '"My loan repayments" tab should be active').toBeTruthy();
        });

        await test.step('2) Verify the default calculator inputs', async () => {
            expect(await loanCalculatorPage.getLoanAmount(), 'Default loan amount').toBe(expected.loanAmount);
            expect(await loanCalculatorPage.getSelectedPaymentFrequency(), 'Default payment frequency').toBe(expected.paymentFrequency);
            expect(await loanCalculatorPage.getInterestRate(), 'Default estimated interest rate').toBe(expected.interestRate);
            expect(await loanCalculatorPage.getTerm(), 'Default preferred term').toBe(expected.term);
        });

        await test.step('3) Verify the instalment and repayment summary', async () => {
            expect(await loanCalculatorPage.getInstalmentLabel(), 'Instalment label').toBe(expected.instalmentLabel);

            const instalment = Helper.convertPriceToNumber(await loanCalculatorPage.getInstalmentAmount());
            expect(instalment, 'Instalment amount').toBe(Helper.convertPriceToNumber(expected.instalmentAmount));

            const summary = await loanCalculatorPage.getSummaryText();
            expect(summary, 'Summary should state the total to be repaid').toContain(`Total to be re-paid is ${expected.totalPayable}`);

            const totalPayable = Helper.convertPriceToNumber(await loanCalculatorPage.getTotalPayable());
            expect(totalPayable, 'Total payable').toBe(Helper.convertPriceToNumber(expected.totalPayable));
        });

        console.log('✅ ✔️ Default repayments test completed successfully!');
    });

    // ---------------------------------------------------------
    // Scenario 4 - Change Payment Frequency
    // ---------------------------------------------------------

    test('Loan calculator recalculates when payment frequency changes @master @regression @web', async ({ loanCalculatorPage }) => {
        let fortnightlyAmount = 0;

        await test.step('1) Record the default fortnightly instalment', async () => {
            expect(await loanCalculatorPage.isLoanTypeSelected(PERSONAL_LOAN), 'Personal loan should be selected').toBeTruthy();
            fortnightlyAmount = Helper.convertPriceToNumber(await loanCalculatorPage.getInstalmentAmount());
            expect(fortnightlyAmount, 'Fortnightly instalment should be a positive amount').toBeGreaterThan(0);
        });

        await test.step('2) Select Monthly and verify the recalculation', async () => {
            await loanCalculatorPage.selectPaymentFrequency('Monthly');
            await expect.poll(() => loanCalculatorPage.getInstalmentLabel(), { message: 'Instalment label should change to Monthly' }).toBe('Monthly payments');

            const monthlyAmount = Helper.convertPriceToNumber(await loanCalculatorPage.getInstalmentAmount());
            expect(monthlyAmount, 'Monthly instalment should be greater than the fortnightly instalment').toBeGreaterThan(fortnightlyAmount);
            expect(await loanCalculatorPage.getSummaryText(), 'Summary should mention the monthly term').toContain('per month over 60 months');
        });

        await test.step('3) Select Weekly and verify the recalculation', async () => {
            await loanCalculatorPage.selectPaymentFrequency('Weekly');
            await expect.poll(() => loanCalculatorPage.getInstalmentLabel(), { message: 'Instalment label should change to Weekly' }).toBe('Weekly payments');

            const weeklyAmount = Helper.convertPriceToNumber(await loanCalculatorPage.getInstalmentAmount());
            expect(weeklyAmount, 'Weekly instalment should be less than the fortnightly instalment').toBeLessThan(fortnightlyAmount);
        });

        console.log('✅ ✔️ Payment frequency test completed successfully!');
    });

    // ---------------------------------------------------------
    // Scenario 5 - Change Loan Type
    // ---------------------------------------------------------

    test('Loan calculator updates rate and fees when loan type changes @master @regression @web', async ({ loanCalculatorPage }) => {
        let personalRate = '';
        let carRate = '';

        await test.step('1) Record the personal loan rate', async () => {
            personalRate = await loanCalculatorPage.getInterestRate();
            expect(personalRate, 'Personal loan rate should be a percentage').toMatch(/%$/);
        });

        await test.step('2) Select car loan and verify the recalculation', async () => {
            await loanCalculatorPage.selectLoanType(CAR_LOAN);
            await expect.poll(() => loanCalculatorPage.getInterestRate(), { message: 'Car loan rate should differ from the personal loan rate' }).not.toBe(personalRate);
            carRate = await loanCalculatorPage.getInterestRate();

            expect(await loanCalculatorPage.getInstalmentAmount(), 'Car loan instalment should be a currency value').toMatch(CURRENCY);
            expect(await loanCalculatorPage.getTotalPayable(), 'Car loan total repayable should be a currency value').toMatch(CURRENCY);
            expect(await loanCalculatorPage.getDisclaimerText(), 'Disclaimer should mention the security registration fee').toContain('security registration fee');
        });

        await test.step('3) Select home loan and verify the recalculation', async () => {
            await loanCalculatorPage.selectLoanType(HOME_LOAN);
            await expect.poll(() => loanCalculatorPage.getInterestRate(), { message: 'Home loan rate should differ from the car loan rate' }).not.toBe(carRate);

            expect(await loanCalculatorPage.getInstalmentAmount(), 'Home loan instalment should be a currency value').toMatch(CURRENCY);
            expect(await loanCalculatorPage.getTotalPayable(), 'Home loan total repayable should be a currency value').toMatch(CURRENCY);
        });

        console.log('✅ ✔️ Loan type test completed successfully!');
    });

    // ---------------------------------------------------------
    // Scenario 6 - How Much Can I Borrow
    // ---------------------------------------------------------

    test('Loan calculator switches to how much can I borrow mode @master @regression @web', async ({ loanCalculatorPage }) => {

        await test.step('1) Open the "How much can I borrow?" tab', async () => {
            await loanCalculatorPage.clickHowMuchCanIBorrowTab();
            await expect.poll(() => loanCalculatorPage.isHowMuchCanIBorrowTabActive(), { message: 'Borrow tab should become active' }).toBeTruthy();
            expect(await loanCalculatorPage.isRepayQuestionVisible(), 'Repay-per-instalment question should be displayed').toBeTruthy();
        });

        await test.step('2) Verify the borrow-mode inputs', async () => {
            for (const frequency of ['Weekly', 'Fortnightly', 'Monthly']) {
                expect(await loanCalculatorPage.isPaymentFrequencyOptionVisible(frequency), `"${frequency}" option should be displayed`).toBeTruthy();
            }
            expect(await loanCalculatorPage.isInterestRateVisible(), 'Estimated interest rate should be displayed').toBeTruthy();
            expect(await loanCalculatorPage.isTermVisible(), 'Preferred term should be displayed').toBeTruthy();
        });

        await test.step('3) Verify the borrowing summary', async () => {
            // The live site words the borrow-mode summary as
            // "If you paid $X per ... , the initial loan advance would be $Y."
            await expect.poll(() => loanCalculatorPage.getSummaryText(), { message: 'Borrow summary should start with "If you paid"' })
                .toMatch(/^If you paid \$[\d,]+\.\d{2}/);
            expect(await loanCalculatorPage.getSummaryText(), 'Borrow summary should show the loan advance as a currency amount')
                .toMatch(/initial loan advance would be \$\d{1,3}(,\d{3})*\.\d{2}/);
        });

        await test.step('4) Return to "My loan repayments"', async () => {
            await loanCalculatorPage.clickMyLoanRepaymentsTab();
            await expect.poll(() => loanCalculatorPage.isMyLoanRepaymentsTabActive(), { message: 'Repayments tab should become active' }).toBeTruthy();
            await expect.poll(() => loanCalculatorPage.getSummaryText(), { message: 'Summary should be back in repayment mode' })
                .toMatch(/^If you borrowed \$/);
        });

        console.log('✅ ✔️ How much can I borrow test completed successfully!');
    });
});
