# Avanti Finance Website – Web Test Scenarios

**Application URL:** `https://www.avantifinance.co.nz/` (read from `AVANTI_BASE_URL` in `.env`)

Implement these scenarios following the framework conventions defined in `playwright-mcp-context.md`.

## Common Requirements

For every scenario:

- Create a **Playwright web test using TypeScript**.
- Use the existing Playwright project/framework structure, page objects, and fixtures.
- Read the application URL from `AVANTI_BASE_URL`; do not hard-code it in specs.
- Use fixed test data from `Helper` and generated data from `RandomDataUtil` (see `utilities_prompt.md`, Part B).
- Prefer user-facing locators (`getByRole`, `getByLabel`, `getByText`) over CSS/XPath.
- Add meaningful test and assertion messages.
- Avoid weak assertions such as checking only that a page loaded.
- Keep tests independent; do not rely on execution order.

### Production Site Safety

This is a live production website for a real lender. Tests must be **read-only**:

- Do **not** submit loan applications, contact forms, top-up, update-details, or any other form.
- Do **not** attempt to log in, with valid or invalid credentials.
- For links that leave the marketing site (**Log In**, **Apply Now**), verify the link target only. Do not fill or submit anything on the destination.
- Keep `AVANTI_WORKERS` low and do not run these tests in a loop or under load.

---

# 1. Homepage Load

Validate that the homepage loads with its key content.

1. Open the application.
2. Verify the page title contains **"Avanti Finance"**.
3. Verify the hero heading **"Moving lending forward"** is displayed.
4. Verify the Avanti logo link is visible in the header.
5. Verify the header shows the **Make a Payment** and **Log In** links.
6. Verify the main navigation shows **Products**, **Rates & Fees**, **Customers**, **Help**, **Introducers**, **Investors**, and **About Us**.
7. Verify the **Loan calculator** section is displayed.

## Expected Result

The homepage loads with the hero heading, header links, main navigation, and loan calculator visible.

---

# 2. Products Navigation

Validate navigation to each loan product page through the main menu.

1. Open the application.
2. Hover over or open **Products** in the main navigation.
3. Click **Auto Loans**.
4. Verify the URL ends with `/products/auto-loans/`.
5. Verify the page heading (`h1`) is **"Auto Loans"**.
6. Repeat steps 2–5 for:
   - **Business Loans** → `/products/business-loans/` → **"Business Loans"**
   - **Personal Loans** → `/products/personal-loans/` → **"Personal Loans"**
   - **Property Loans** → `/products/home-loans/` → **"Property Loans"**

## Expected Result

Each Products menu item opens the correct product page with the expected heading.

---

# 3. Loan Calculator – Default Repayments

Validate the loan calculator's default state for an unsecured personal loan.

1. Open the application.
2. Scroll to the **Loan calculator** section.
3. Verify **I'd like an unsecured personal loan** is selected.
4. Verify the **My loan repayments** tab is active.
5. Verify the default values match `Helper.getLoanCalculatorDetails()`:
   - Loan amount: `$5,000`
   - Payment frequency: **Fortnightly**
   - Estimated interest rate: `19.95%`
   - Preferred term: `60 months`
6. Verify the instalment label reads **"Fortnightly payments"**.
7. Verify the instalment amount is `$65.84`.
8. Verify the summary text states the total to be repaid is `$8,559.20`.
9. Use `Helper.convertPriceToNumber()` to compare displayed currency values as numbers.

## Expected Result

The calculator shows the expected default personal loan values and repayment summary.

---

# 4. Loan Calculator – Change Payment Frequency

Validate that changing the payment frequency recalculates repayments.

1. Open the application and scroll to the **Loan calculator**.
2. Keep **unsecured personal loan** selected.
3. Record the default fortnightly instalment amount.
4. Select **Monthly**.
5. Verify the instalment label changes to **"Monthly payments"**.
6. Verify the instalment amount changes from the fortnightly amount and is greater than it.
7. Verify the summary text says **"per month over 60 months"**.
8. Select **Weekly**.
9. Verify the instalment label changes to **"Weekly payments"**.
10. Verify the weekly instalment is less than the fortnightly instalment.

## Expected Result

The instalment label, amount, and summary update for each payment frequency.

---

# 5. Loan Calculator – Change Loan Type

Validate that switching loan type updates the estimated rate and fees.

1. Open the application and scroll to the **Loan calculator**.
2. Record the estimated interest rate for **unsecured personal loan**.
3. Select **I'd like a car loan**.
4. Verify the estimated interest rate changes from the personal loan rate.
5. Verify the instalment amount and total repayable are shown as valid currency values.
6. Verify the disclaimer text mentions the **security registration fee**.
7. Select **I'd like a home loan**.
8. Verify the estimated interest rate changes again.
9. Verify the instalment amount and total repayable are shown as valid currency values.

Do not hard-code car or home loan rates. They are set by Avanti and change over time.

## Expected Result

Each loan type shows its own estimated rate and a recalculated repayment summary.

---

# 6. Loan Calculator – How Much Can I Borrow

Validate the borrowing-capacity mode of the calculator.

1. Open the application and scroll to the **Loan calculator**.
2. Click the **How much can I borrow?** tab.
3. Verify the question **"How much would you like to repay per instalment?"** is displayed.
4. Verify the payment frequency options **Weekly**, **Fortnightly**, and **Monthly** are displayed.
5. Verify the estimated interest rate and preferred term are displayed.
6. Verify the summary text starts with **"If you borrowed"** and shows a valid currency amount.
7. Click **My loan repayments** and verify the calculator returns to repayment mode.

## Expected Result

The calculator switches between "repayments" and "how much can I borrow" modes and shows a borrowing summary.

---

# 7. Rates & Fees Page

Validate the Rates & Fees page and its section links.

1. Open the application.
2. Click **Rates & Fees** in the main navigation.
3. Verify the URL ends with `/rates-fees/`.
4. Verify the page heading is **"Rates & Fees"**.
5. Verify the auto loan, personal loan, and property loan rate sections are present.
6. Open **Rates & Fees → Personal Loans** from the navigation.
7. Verify the URL contains `#PL_fees` and the personal loan fees section is in view.

## Expected Result

The Rates & Fees page loads with all three loan sections, and section links scroll to the correct section.

---

# 8. How to Make a Payment

Validate that the header **Make a Payment** link opens the payment FAQ.

1. Open the application.
2. Click **Make a Payment** in the header.
3. Verify the URL ends with `/faqs/#how-to-make-a-payment`.
4. Verify the page heading is **"Frequently Asked Questions"**.
5. Verify the **How to make a payment** FAQ panel is displayed and expanded.

## Expected Result

The Make a Payment link opens the FAQs page with the payment answer visible.

---

# 9. Site Search

Validate the website search.

1. Open the application.
2. Locate the site search field.
3. Enter `searchTerm` from `Helper.getSearchDetails()`.
4. Submit the search.
5. Verify the page heading is **"Search Results"**.
6. Verify the page title contains **"You searched for"** and the search term.
7. Verify at least one result is listed.
8. Verify `expectedResult` from `Helper.getSearchDetails()` appears in the results.

## Expected Result

The search results page is displayed and contains the expected result for the search term.

---

# 10. Customer Entry Links (No Submission)

Validate the external customer links without logging in or applying.

1. Open the application.
2. Verify the header **Log In** link points to the host in `AVANTI_LOGIN_URL`.
3. Click **Log In** and verify the login page loads on that host.
4. Do not enter any credentials.
5. Go back to the homepage and scroll to the **Loan calculator**.
6. Verify the **Apply Now** link `href` points to the host in `AVANTI_APPLY_URL_HOST`.
7. Do not click through to submit an application.

## Expected Result

Log In and Apply Now point to the correct Avanti hosts, and no credentials or application data are submitted.

---

# 11. Help Pages

Validate the Help menu pages.

1. Open the application.
2. Open **Help → FAQs** and verify the heading **"Frequently Asked Questions"**.
3. Verify FAQ categories such as **General**, **Managing your loan**, and **Applying for a loan** are displayed.
4. Open **Help → Financial Hardship Support** and verify the heading **"Financial Hardship Support"**.
5. Verify the **How to apply** section is displayed.
6. Open **Help → Feedback & Complaints** and verify the heading **"Feedback & Complaints"**.
7. Verify the **Our Complaints Process** section is displayed.

## Expected Result

Each Help page opens with the expected heading and key sections.

---

# 12. Product Pages (Data Driven using External File)

Validate Avanti product pages using test data loaded from an external file, with one independent test per data row.

## Test Data

Load rows from an external data file, one of:

- `testdata/avanti_productpages.csv`
- `testdata/avanti_productpages.xlsx`
- `testdata/avanti_productpages.json`

Each row contains:

- `testName` or `TestName`: scenario name
- `path`: page path relative to `AVANTI_BASE_URL`, such as `/products/auto-loans/`
- `heading`: expected `h1` text
- `title`: expected text contained in the page title

Use `DataProvider` from `utils/DataReader.ts` to read the file. Do not hard-code test data in the spec.

Sample rows:

| testName | path | heading | title |
|---|---|---|---|
| Auto Loans page | `/products/auto-loans/` | Auto Loans | Auto Loans - Avanti Finance |
| Business Loans page | `/products/business-loans/` | Business Loans | Business Loans - Avanti Finance |
| Personal Loans page | `/products/personal-loans/` | Personal Loans | Personal Loans - Avanti Finance |
| Property Loans page | `/products/home-loans/` | Property Loans | Home Loans - Avanti Finance |
| Rates & Fees page | `/rates-fees/` | Rates & Fees | Rates & Fees - Avanti Finance |
| FAQs page | `/faqs/` | Frequently Asked Questions | FAQs - Avanti Finance |
| Contact Us page | `/contact-us/` | Get In Touch | Contact Us - Avanti Finance |

## Test Flow

For each data row:

1. Open `AVANTI_BASE_URL` + `path`.
2. Verify the page responds without an error page.
3. Verify the `h1` matches `heading`.
4. Verify the page title contains `title`.

## Expected Result

Loading the external test data produces one independent test per row, and each page shows the expected heading and title.

---

# Final Implementation Quality Criteria

The generated web tests must:

- Use TypeScript and Playwright.
- Follow the existing framework structure, page objects, and fixtures.
- Read URLs and settings from `.env` instead of hard-coding them.
- Stay read-only against the production site: no form submissions, logins, or applications.
- Use strong assertions for headings, URLs, and calculator values.
- Not hard-code rates or fees that Avanti can change, except the documented default calculator values.
- Produce useful failure messages.
- Keep independent tests isolated.
- Keep the implementation simple enough for beginners to understand.
