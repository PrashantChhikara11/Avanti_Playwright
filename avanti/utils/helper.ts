export class Helper {

    static convertPriceToNumber(price: string): number {
        const cleaned = price.replace(/[^0-9.]/g, '');
        return Number(cleaned);
    }

    static getLoanCalculatorDetails() {
        return {
            loanType: "I'd like an unsecured personal loan",
            loanAmount: '$5,000',
            paymentFrequency: 'Fortnightly',
            interestRate: '19.95%',
            term: '60 months',
            instalmentLabel: 'Fortnightly payments',
            instalmentAmount: '$65.84',
            totalPayable: '$8,559.20',
        };
    }

    static getSearchDetails() {
        return {
            searchTerm: 'car loan',
            expectedResult: 'Auto Loans',
        };
    }
}
