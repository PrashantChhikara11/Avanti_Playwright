import { Page, Locator } from '@playwright/test';

export class LoanCalculatorPage {
    private readonly page: Page;

    // Locators
    private readonly calculatorHeading: Locator;
    private readonly loanTypeLabels: Locator;
    private readonly tabMyLoanRepayments: Locator;
    private readonly tabHowMuchCanIBorrow: Locator;
    private readonly lblLoanAmount: Locator;
    private readonly lblRepayQuestion: Locator;
    private readonly paymentFrequencyContainer: Locator;
    private readonly lblInterestRate: Locator;
    private readonly lblTerm: Locator;
    private readonly lblInstalmentFrequency: Locator;
    private readonly lblInstalmentAmount: Locator;
    private readonly txtSummary: Locator;
    private readonly lblTotalPayable: Locator;
    private readonly txtDisclaimer: Locator;
    private readonly lnkApplyNow: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.calculatorHeading = page.getByRole('heading', { level: 2, name: 'Loan calculator' });
        this.loanTypeLabels = page.locator('#loantype_container label');
        this.tabMyLoanRepayments = page.getByRole('tab', { name: 'My loan repayments' });
        this.tabHowMuchCanIBorrow = page.getByRole('tab', { name: 'How much can I borrow?' });
        this.lblLoanAmount = page.locator('#loanvalue_amount_value');
        this.lblRepayQuestion = page.getByText('How much would you like to repay per instalment?');
        this.paymentFrequencyContainer = page.locator('#schedtype_container');
        this.lblInterestRate = page.locator('#interest_rate_label');
        this.lblTerm = page.locator('#term_label');
        this.lblInstalmentFrequency = page.locator('#instalment_frequency_1');
        this.lblInstalmentAmount = page.locator('#instalment_amount_1');
        this.txtSummary = page.locator('#feedback_right p').filter({ hasText: /^\s*If you/ });
        this.lblTotalPayable = page.locator('#principal_total');
        this.txtDisclaimer = page.locator('#disclaimer_rh');
        this.lnkApplyNow = page.locator('#apply_container').getByRole('link', { name: 'Apply Now' });
    }

    /**
     * Scrolls the Loan calculator section into view
     */
    async scrollToCalculator(): Promise<void> {
        await this.calculatorHeading.scrollIntoViewIfNeeded();
    }

    /**
     * Selects a loan type by clicking its visible label (the radio inputs are hidden)
     * @param loanType - e.g. "I'd like a car loan"
     */
    async selectLoanType(loanType: string): Promise<void> {
        await this.loanTypeLabels.filter({ hasText: loanType }).click();
    }

    /**
     * Checks whether a loan type is the selected option
     * @param loanType - e.g. "I'd like an unsecured personal loan"
     * @returns Promise<boolean> - true if the loan type is selected
     */
    async isLoanTypeSelected(loanType: string): Promise<boolean> {
        return await this.page.getByLabel(loanType).isChecked();
    }

    /**
     * Selects a payment frequency by clicking its visible label
     * @param frequency - "Weekly", "Fortnightly" or "Monthly"
     */
    async selectPaymentFrequency(frequency: string): Promise<void> {
        await this.paymentFrequencyContainer.getByText(frequency, { exact: true }).click();
    }

    /**
     * Checks whether a payment frequency option is visible
     * @param frequency - "Weekly", "Fortnightly" or "Monthly"
     * @returns Promise<boolean> - true if the option is visible
     */
    async isPaymentFrequencyOptionVisible(frequency: string): Promise<boolean> {
        return await this.paymentFrequencyContainer.getByText(frequency, { exact: true }).isVisible();
    }

    /**
     * Returns the payment frequency currently selected
     * @returns Promise<string> - "Weekly", "Fortnightly" or "Monthly"
     */
    async getSelectedPaymentFrequency(): Promise<string> {
        const selectedId = await this.paymentFrequencyContainer.locator('input:checked').getAttribute('id');
        return (await this.paymentFrequencyContainer.locator(`label[for="${selectedId}"]`).innerText()).trim();
    }

    /**
     * Clicks the "My loan repayments" tab
     */
    async clickMyLoanRepaymentsTab(): Promise<void> {
        await this.tabMyLoanRepayments.click();
    }

    /**
     * Clicks the "How much can I borrow?" tab
     */
    async clickHowMuchCanIBorrowTab(): Promise<void> {
        await this.tabHowMuchCanIBorrow.click();
    }

    /**
     * Checks whether the "My loan repayments" tab is the active tab
     * @returns Promise<boolean> - true if the tab is selected
     */
    async isMyLoanRepaymentsTabActive(): Promise<boolean> {
        return (await this.tabMyLoanRepayments.getAttribute('aria-selected')) === 'true';
    }

    /**
     * Checks whether the "How much can I borrow?" tab is the active tab
     * @returns Promise<boolean> - true if the tab is selected
     */
    async isHowMuchCanIBorrowTabActive(): Promise<boolean> {
        return (await this.tabHowMuchCanIBorrow.getAttribute('aria-selected')) === 'true';
    }

    /**
     * Checks whether the borrow-mode question is displayed
     * @returns Promise<boolean> - true if the question is visible
     */
    async isRepayQuestionVisible(): Promise<boolean> {
        return await this.lblRepayQuestion.isVisible();
    }

    /**
     * Returns the loan amount shown in repayment mode, e.g. "$5,000"
     * @returns Promise<string> - Loan amount text
     */
    async getLoanAmount(): Promise<string> {
        return (await this.lblLoanAmount.innerText()).trim();
    }

    /**
     * Returns the estimated interest rate, e.g. "19.95%"
     * @returns Promise<string> - Interest rate text
     */
    async getInterestRate(): Promise<string> {
        return (await this.lblInterestRate.innerText()).trim();
    }

    /**
     * Checks whether the estimated interest rate is visible
     * @returns Promise<boolean> - true if visible
     */
    async isInterestRateVisible(): Promise<boolean> {
        return await this.lblInterestRate.isVisible();
    }

    /**
     * Returns the preferred term, e.g. "60 months"
     * @returns Promise<string> - Term text
     */
    async getTerm(): Promise<string> {
        return (await this.lblTerm.innerText()).trim();
    }

    /**
     * Checks whether the preferred term is visible
     * @returns Promise<boolean> - true if visible
     */
    async isTermVisible(): Promise<boolean> {
        return await this.lblTerm.isVisible();
    }

    /**
     * Returns the instalment label, e.g. "Fortnightly payments"
     * @returns Promise<string> - Instalment label text
     */
    async getInstalmentLabel(): Promise<string> {
        return (await this.lblInstalmentFrequency.innerText()).trim();
    }

    /**
     * Returns the instalment amount, e.g. "$65.84"
     * @returns Promise<string> - Instalment amount text
     */
    async getInstalmentAmount(): Promise<string> {
        return (await this.lblInstalmentAmount.innerText()).trim();
    }

    /**
     * Returns the repayment summary sentence (starts with "If you ...")
     * @returns Promise<string> - Summary text with whitespace collapsed
     */
    async getSummaryText(): Promise<string> {
        return (await this.txtSummary.innerText()).replace(/\s+/g, ' ').trim();
    }

    /**
     * Returns the total to be repaid, e.g. "$8,559.20"
     * @returns Promise<string> - Total payable text
     */
    async getTotalPayable(): Promise<string> {
        return (await this.lblTotalPayable.innerText()).trim();
    }

    /**
     * Returns the calculator disclaimer text
     * @returns Promise<string> - Disclaimer text
     */
    async getDisclaimerText(): Promise<string> {
        return (await this.txtDisclaimer.innerText()).replace(/\s+/g, ' ').trim();
    }

    /**
     * Returns the href of the calculator's Apply Now link (the link is never clicked)
     * @returns Promise<string | null> - Link target
     */
    async getApplyNowHref(): Promise<string | null> {
        return await this.lnkApplyNow.getAttribute('href');
    }
}
