# KiteReload – QA Automation Assessment

![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-10%20Passed-success?style=for-the-badge)

## Project Overview

KiteReload is a demo mobile reload application. This project focuses on functional testing and end-to-end test automation using **Playwright and TypeScript**.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Chromium
- Git & GitHub

## Project Structure

```text
KiteReload-Assessment/
├── KiteReload-App/
├── tests/
│   ├── login.spec.ts
│   ├── reload.spec.ts
│   ├── otp.spec.ts
│   ├── bulk-reload.spec.ts
│   └── history.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Test Coverage

| Module | Test Cases |
|---|---:|
| Login | 4 |
| Single Reload | 2 |
| OTP Verification | 2 |
| Bulk Reload | 1 |
| Transaction History | 1 |
| **Total** | **10** |

## Test Execution Results

| Result | Count |
|---|---:|
| Passed | 10 |
| Failed | 0 |
| Execution Time | 14.7 seconds |

**Status: All tests passed successfully.**

## Installation

```bash
git clone https://github.com/rashanrahul/KiteReload.git
cd KiteReload
npm install
npx playwright install chromium
```

Start the application in a separate terminal:

```bash
cd KiteReload-App
npm install
npm start
```

Application URL: `http://localhost:4300`

## Run Automation Tests

Run all tests:

```bash
npx playwright test
```

Run individual test files:

```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/reload.spec.ts
npx playwright test tests/otp.spec.ts
npx playwright test tests/bulk-reload.spec.ts
npx playwright test tests/history.spec.ts
```

## HTML Report

```bash
npx playwright test --reporter=html
npx playwright show-report
```

## Author

**Rashan Rahul**

QA Engineer | Software Quality Assurance | Test Automation

GitHub: https://github.com/rashanrahul

## Repository

https://github.com/rashanrahul/KiteReload

---

*This is a demo application. No real reloads or payments are made.*