# Utility Files – Prompts (Avanti Finance & FakeStore API)

This file covers the utility files for both projects:

- **Part A – Shared:** identical in both projects.
- **Part B – Avanti Finance (web):** only for the Avanti project.
- **Part C – FakeStore API:** only for the FakeStore project.

**Target folder:** each project's own `utils/` folder.

## Common Requirements

For every prompt below:

- Create the file in the existing `utils/` folder of the project named in that part, using TypeScript.
- Use only the existing dependencies already present in that project's `package.json`:
  - **Avanti:** `@faker-js/faker`, `dotenv`, `csv-parse`, `xlsx`
  - **FakeStore:** `@faker-js/faker`, `dotenv`, `csv-parse`, `xlsx`
- Do not add any other methods, classes, interfaces, types, constants, dependencies, validation, logging, or functionality beyond what the prompt specifies.
- Do not change the class names, method names, parameter names, return structures, values, or behavior specified below.
- Use clean, beginner-friendly TypeScript suitable for a Playwright automation framework.
- Do not create any additional files.
- Return only the complete code for the requested file.

---

# Part A – Shared (Avanti & FakeStore)

## A1. Create `DataReader.ts`

### Prompt

Create a new file named `DataReader.ts` in the existing folder `utils`.

Use the existing dependencies:

- `fs`
- `csv-parse`
- `xlsx`

Create and export a class named `DataProvider`.

Implement exactly these three static methods:

#### A1.1 `readJson(filePath: string)`

- Read the JSON file using `fs.readFileSync(filePath, 'utf8')`.
- Parse the file contents using `JSON.parse()`.
- Return the parsed data.

#### A1.2 `readCsv(filePath: string)`

- Read the CSV file using `fs.readFileSync(filePath)`.
- Parse the CSV using `parse()` from `csv-parse/sync`.
- Use these parsing options:
  - `columns: true`
  - `skip_empty_lines: true`
- Return the parsed data.

#### A1.3 `readExcel(filePath: string)`

- Read the Excel workbook using `XLSX.readFile(filePath)`.
- Select the first worksheet using `workbook.SheetNames[0]`.
- Get that worksheet from `workbook.Sheets[sheetName]`.
- Convert the worksheet to JSON data using `XLSX.utils.sheet_to_json(worksheet)`, so each row is returned as an object keyed by the header row.
- Return the resulting data.

Do not add support for additional file formats.

Do not add sheet-name parameters.

Do not add additional methods, classes, interfaces, types, constants, validation, logging, error handling, or functionality.

### Expected Result

A `utils/DataReader.ts` file exporting the `DataProvider` class with three static methods for reading JSON, CSV, and Excel test data files. All three return rows as objects keyed by column name (for example `{ testName, path, heading, title }` for Avanti or `{ testName, email, password, expected }` for login data).

---

# Part B – Avanti Finance (Web)

## B1. Create `helper.ts`

### Prompt

Create or update a file named `helper.ts` in the existing folder `utils`.

Create and export a class named `Helper` with exactly these static methods:

#### B1.1 `convertPriceToNumber(price: string): number`

- Remove all characters from the input except digits and the decimal point.
- Convert the resulting value to a number.
- Return the number.

Example: `"$8,559.20"` returns `8559.2`.

#### B1.2 `getLoanCalculatorDetails()`

Return exactly this object structure (the calculator's default state for an unsecured personal loan):

- `loanType: "I'd like an unsecured personal loan"`
- `loanAmount: "$5,000"`
- `paymentFrequency: "Fortnightly"`
- `interestRate: "19.95%"`
- `term: "60 months"`
- `instalmentLabel: "Fortnightly payments"`
- `instalmentAmount: "$65.84"`
- `totalPayable: "$8,559.20"`

#### B1.3 `getSearchDetails()`

Return exactly this object structure:

- `searchTerm: "car loan"`
- `expectedResult: "Auto Loans"`

### Expected Result

A `utils/helper.ts` file exporting the `Helper` class with the three specified static methods, used for currency conversion and fixed Avanti test data.

---

## B2. Create `dataGenerator.ts`

### Prompt

Create or update a file named `dataGenerator.ts` in the existing folder `utils`.

Use the existing `@faker-js/faker` dependency. Import Faker exactly from:

`@faker-js/faker`

Create and export a class named `RandomDataUtil`.

#### B2.1 Person

Implement exactly these static methods:

- `getFirstName(): string`
- `getLastName(): string`
- `getFullName(): string`
- `getEmail(): string`
- `getPhoneNumber(): string`
- `getCity(): string`
- `getStreetAddress(): string`
- `getZipCode(): string`

Use the corresponding Faker person, internet, and location APIs.

#### B2.2 Date & Time

Implement exactly these static methods:

- `getCurrentDate(): string`
- `getFutureDate(years: number = 1): string`
- `getPastDate(years: number = 1): string`

Use ISO date formatting so the returned value is in `YYYY-MM-DD` format.

#### B2.3 Loan Data

Implement exactly these static methods:

- `getLoanAmount(min: number = 2000, max: number = 50000): number`
- `getLoanTerm(): number`
- `getPaymentFrequency(): string`
- `getLoanType(): string`

Rules:

- `getLoanAmount()` returns a random integer between `min` and `max`, rounded to the nearest `100`.
- `getLoanTerm()` returns a random integer number of months between `6` and `84`.
- `getPaymentFrequency()` returns one random value from `["Weekly", "Fortnightly", "Monthly"]`.
- `getLoanType()` returns one random value from `["I'd like an unsecured personal loan", "I'd like a car loan", "I'd like a home loan"]`.

Use Faker's number and helpers APIs.

Do not generate loan application, login, or contact form payloads. The Avanti tests are read-only and never submit forms on the production site.

### Expected Result

A `utils/dataGenerator.ts` file exporting the `RandomDataUtil` class that generates random person, date, and loan data for use in tests.

---

## B3. Create `envConfig.ts`

### Prompt

Create a new file named `envConfig.ts` in the existing folder `utils`.

Use the existing `dotenv` dependency.

Import:

- `dotenv` from `dotenv`

Call:

`dotenv.config()`

Create and export exactly one constant object named `envConfig` with these properties, read from environment variables:

- `baseUrl` from `AVANTI_BASE_URL`
- `loginUrl` from `AVANTI_LOGIN_URL`
- `applyUrlHost` from `AVANTI_APPLY_URL_HOST`
- `defaultTimeout` from `DEFAULT_TIMEOUT`, converted to a number
- `navigationTimeout` from `NAVIGATION_TIMEOUT`, converted to a number

When a timeout variable is not available, use `undefined`.

Do not add default URLs, validation, logging, classes, interfaces, types, additional functions, or additional properties.

### Expected Result

A `utils/envConfig.ts` file exporting an `envConfig` object that exposes the Avanti URLs and timeouts from `.env`.

---

# Part C – FakeStore API

## C1. Create `helper.ts`

### Prompt

Create or update a file named `helper.ts` in the existing folder `utils`.

Create and export a class named `Helper` with exactly these static methods:

#### C1.1 `convertPriceToNumber(price: string): number`

- Remove all characters from the input except digits and the decimal point.
- Convert the resulting value to a number.
- Return the number.

#### C1.2 `getProductDetails()`

Return exactly this object structure:

- `productName: "MacBook"`
- `productQuantity: "1"`
- `totalPrice: "$602.00"`

#### C1.3 `getLoginDetails()`

Return exactly this object structure:

- `email: "pavanol@xyz.com"`
- `password: "test@123"`

### Expected Result

A `utils/helper.ts` file exporting the `Helper` class with the three specified static methods, used for price conversion and fixed test data.

---

## C2. Create `dataGenerator.ts`

### Prompt

Create or update a file named `dataGenerator.ts` in the existing folder `utils`.

Use the existing `@faker-js/faker` dependency. Import Faker exactly from:

`@faker-js/faker`

Create and export a class named `RandomDataUtil`.

#### C2.1 Person

Implement exactly these static methods:

- `getFirstName(): string`
- `getLastName(): string`
- `getFullName(): string`
- `getEmail(): string`
- `getPhoneNumber(): string`
- `getUsername(): string`
- `getPassword(length: number = 10): string`
- `getCountry(): string`
- `getState(): string`
- `getCity(): string`
- `getStreet(): string`
- `getStreetAddress(): string`
- `getZipCode(): string`
- `getLatitude(): string`
- `getLongitude(): string`

Use the corresponding Faker person, internet, and location APIs.

#### C2.2 Date & Time

Implement exactly these static methods:

- `getCurrentDate(): string`
- `getRecentDate(days: number = 10): string`
- `getFutureDate(years: number = 1): string`
- `getPastDate(years: number = 1): string`

Use ISO date formatting so the returned value is in `YYYY-MM-DD` format.

#### C2.3 Commerce

Implement exactly these static methods:

- `getProductName(): string`
- `getProductDescription(): string`
- `getProductPrice(): string`
- `getDepartment(): string`
- `getImageUrl(): string`
- `getNumber(): number`

For product price, generate a Faker commerce price between `1` and `500` with `2` decimal places.

For `getNumber()`, generate a random integer between `1` and `999`.

#### C2.4 API Payload Generators

Reference link: https://documenter.getpostman.com/view/4790112/2sBY4WnGCZ

Implement exactly these static methods:

- `generateInvalidLoginPayload()`
- `generateProductPayload()`
- `generateUpdatedProductPayload()`
- `generateUserPayload()`
- `generateUserUpdatePayload()`
- `generateCartPayload(userId: number)`
- `generateUpdatedCartPayload(userId: number)`

Required return structures:

- `generateInvalidLoginPayload()` must return:
  - `username` generated using `getUsername()`
  - `password` generated using `getPassword()`

- `generateProductPayload()` must return:
  - `title`
  - `price` as a number
  - `description`
  - `image`
  - `category` in lowercase

- `generateUpdatedProductPayload()` must return the same product payload structure, but the title must start with `Updated `.

- `generateUserPayload()` must return this structure:
  - `email`
  - `username`
  - `password`
  - `name`
    - `firstname`
    - `lastname`
  - `address`
    - `city`
    - `street`
    - `number`
    - `zipcode`
    - `geolocation`
      - `lat`
      - `long`
  - `phone`

- `generateUserUpdatePayload()` must return the same user structure, with the username prefixed with `updated-`.

- `generateCartPayload(userId: number)` and `generateUpdatedCartPayload(userId: number)` must return:
  - `userId`
  - `date` in `YYYY-MM-DD` format
  - `products`
    - `productId`
    - `quantity`

Use the existing methods within `RandomDataUtil` wherever applicable instead of duplicating Faker logic.

### Expected Result

A `utils/dataGenerator.ts` file exporting the `RandomDataUtil` class that generates random person, date, commerce, and API payload data for use in tests.

---

## Final Implementation Quality Criteria

The generated utility files must:

- Exist in the correct project's `utils/` folder with the exact file names specified.
- Export the exact class, constant, and function names specified:
  - **Shared:** `DataProvider`
  - **Avanti:** `Helper`, `RandomDataUtil`, `envConfig`
  - **FakeStore:** `Helper`, `RandomDataUtil`
- Match the specified method signatures and return structures exactly.
- Reuse existing dependencies only; do not install or invent new ones.
- Use internal `RandomDataUtil` methods instead of duplicating Faker logic where applicable.
- Be simple enough for beginners to understand.
- Be free of extra functionality, logging, or error handling not requested.
