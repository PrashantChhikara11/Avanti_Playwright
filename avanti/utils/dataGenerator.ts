import { faker } from '@faker-js/faker';

export class RandomDataUtil {

    // ===== Person =====

    static getFirstName(): string {
        return faker.person.firstName();
    }

    static getLastName(): string {
        return faker.person.lastName();
    }

    static getFullName(): string {
        return faker.person.fullName();
    }

    static getEmail(): string {
        return faker.internet.email();
    }

    static getPhoneNumber(): string {
        return faker.phone.number();
    }

    static getCity(): string {
        return faker.location.city();
    }

    static getStreetAddress(): string {
        return faker.location.streetAddress();
    }

    static getZipCode(): string {
        return faker.location.zipCode();
    }

    // ===== Date & Time =====

    static getCurrentDate(): string {
        return new Date().toISOString().split('T')[0];
    }

    static getFutureDate(years: number = 1): string {
        return faker.date.future({ years }).toISOString().split('T')[0];
    }

    static getPastDate(years: number = 1): string {
        return faker.date.past({ years }).toISOString().split('T')[0];
    }

    // ===== Loan Data =====

    static getLoanAmount(min: number = 2000, max: number = 50000): number {
        const amount = faker.number.int({ min, max });
        return Math.round(amount / 100) * 100;
    }

    static getLoanTerm(): number {
        return faker.number.int({ min: 6, max: 84 });
    }

    static getPaymentFrequency(): string {
        return faker.helpers.arrayElement(['Weekly', 'Fortnightly', 'Monthly']);
    }

    static getLoanType(): string {
        return faker.helpers.arrayElement([
            "I'd like an unsecured personal loan",
            "I'd like a car loan",
            "I'd like a home loan",
        ]);
    }
}
