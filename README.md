# KiteReload – QA Automation Assessment

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Test Status](https://img.shields.io/badge/Tests-10%20Passed-success?style=for-the-badge)

## 1. Project Overview

KiteReload is a web-based mobile reload application developed for demonstration and QA assessment purposes.

This project focuses on testing the main functionalities of the KiteReload application through manual testing and automated end-to-end testing using **Playwright with TypeScript**.

The automation suite validates important application workflows, including user authentication, mobile reload validation, OTP verification, bulk reload processing, and transaction history.

**Application URL:** `http://localhost:4300`

> This is a demo application. No real reloads or payments are made.

## 2. Project Objectives

- Understand and analyze the application requirements.
- Identify important functional test scenarios.
- Prepare and execute test cases.
- Validate positive and negative scenarios.
- Automate critical application workflows using Playwright.
- Verify application responses and validation messages.
- Generate an HTML test execution report.
- Maintain and publish automation source code using GitHub.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | End-to-end test automation |
| TypeScript | Automation programming language |
| Node.js | JavaScript runtime |
| npm | Package management |
| Chromium | Browser execution |
| Visual Studio Code | Development environment |
| Git | Version control |
| GitHub | Source code repository |

## 4. Project Structure

```text
KiteReload-Assessment/
│
├── KiteReload-App/
│   └── Application source files
│
├── tests/
│   ├── login.spec.ts
│   ├── reload.spec.ts
│   ├── otp.spec.ts
│   ├── bulk-reload.spec.ts
│   └── history.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## 5. Application Modules Tested

### 5.1 Login

- Verify login with valid credentials.
- Verify login with empty mobile number.
- Verify login with empty password.
- Verify login with invalid credentials.

### 5.2 Single Reload

- Verify invalid recipient number validation.
- Verify invalid reload amount validation.

### 5.3 OTP Verification

- Verify successful OTP verification.
- Verify incorrect OTP validation.

### 5.4 Bulk Reload

- Verify valid CSV file upload.
- Verify CSV preview and row validation.
- Verify successful processing of valid rows.

### 5.5 Transaction History

- Verify previous transactions are displayed.
- Verify transaction details.
- Verify transaction history pagination.

## 6. Test Execution Summary

The following results were obtained during the final Playwright test execution.

| Test Module | Test Cases | Passed |
|---|---:|---:|
| Login | 4 | 4 |
| Single Reload | 2 | 2 |
| OTP Verification | 2 | 2 |
| Bulk Reload | 1 | 1 |
| Transaction History | 1 | 1 |
| **Total** | **10** | **10** |

### Final Execution Result

| Result | Count |
|---|---:|
| Total Tests | 10 |
| Passed | 10 |
| Failed | 0 |
| Execution Time | 14.7 seconds |

**Overall Status: PASSED**

Browser: Chromium  
Workers: 1

*Results are based on the recorded final test execution.*

## 7. Prerequisites

Before running the automation tests, install the following:

- Node.js
- npm
- Visual Studio Code
- Git
- Playwright browsers

## 8. Installation and Setup

### Step 1 – Clone the Repository

```bash
git clone https://github.com/rashanrahul/KiteReload.git
```

### Step 2 – Navigate to the Project Folder

```bash
cd KiteReload
```

### Step 3 – Install Project Dependencies

```bash
npm install
```

### Step 4 – Install Playwright Browsers

```bash
npx playwright install chromium
```

### Step 5 – Start the KiteReload Application

Open a separate terminal:

```bash
cd KiteReload-App
npm install
npm start
```

Make sure the application is accessible at:

```text
http://localhost:4300
```

Keep the application server running while executing the automation tests.

## 9. Running Automation Tests

### Run All Tests

```bash
npx playwright test
```

### Run Login Tests

```bash
npx playwright test tests/login.spec.ts
```

### Run Reload Tests

```bash
npx playwright test tests/reload.spec.ts
```

### Run OTP Tests

```bash
npx playwright test tests/otp.spec.ts
```

### Run Bulk Reload Tests

```bash
npx playwright test tests/bulk-reload.spec.ts
```

### Run Transaction History Tests

```bash
npx playwright test tests/history.spec.ts
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

## 10. HTML Test Report

Generate the Playwright HTML report:

```bash
npx playwright test --reporter=html
```

Open the report:

```bash
npx playwright show-report
```

The HTML report provides detailed information about test execution, including passed and failed tests.

## 11. Test Data

The assessment application provides demo customer accounts for testing.

| Customer | Mobile Number | Password |
|---|---|---|
| Asha Fernando | 0791234567 | Kite@123 |
| Ruwan Silva | 0797654321 | Kite@456 |
| Meena Rajan | 0792345678 | Kite@321 |
| Farhan Nazeer | 0793456789 | Kite@654 |
| Tharushi Bandara | 0794567890 | Kite@789 |
| Kamal Jayasuriya | 0795678901 | Kite@987 |

OTP verification codes can be accessed through the application's Demo Phone page.

## 12. Key Testing Areas

- Positive and negative testing
- Input field validation
- Authentication testing
- Reload transaction validation
- OTP verification
- CSV file upload validation
- Transaction history verification
- UI element visibility and assertions
- End-to-end workflow automation

## 13. Version Control

The project is maintained using Git and hosted on GitHub.

**GitHub Repository:**

https://github.com/rashanrahul/KiteReload

## 14. Author

**Rashan Rahul**

QA Engineer | Software Quality Assurance | Test Automation

GitHub: https://github.com/rashanrahul

---

## 15. Conclusion

The KiteReload QA Automation Assessment demonstrates the implementation of essential end-to-end test scenarios using Playwright and TypeScript.

A total of 10 automated test cases were executed successfully against the KiteReload demo application using Chromium.

The project demonstrates practical knowledge of functional testing, test automation, validation testing, browser automation, test execution, and reporting.

**Final Result: 10 Tests Passed | 0 Tests Failed**
