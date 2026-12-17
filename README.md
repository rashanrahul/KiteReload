# KiteReload

## 1. Automated Test Cases

The following test cases were selected for automation:

| Test Case | Reason for Selection |
|---|---|
| Verify successful login | Validates the main authentication functionality. |
| Verify login with invalid credentials | Checks authentication error handling. |
| Verify login with empty fields | Ensures required field validation works correctly. |
| Verify successful logout | Confirms that users can securely log out. |
| Verify direct URL access after logout | Checks access control and session security. |
| Verify successful reload | Validates the core reload functionality. |

These test cases were selected because they cover critical business functionality, authentication, validation, and security-related scenarios.

## 2. Project Organisation

The automation project is organised using Playwright and TypeScript.


## 3. Installation and Execution

- Node.js
- npm
- Visual Studio Code

### Installation

Clone the repository:

```bash
git clone (https://github.com/rashanrahul/KiteReload.git )
```

Navigate to the project directory:

```bash
cd qa task
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install chromium
```

### Run Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View HTML report:

```bash
npx playwright show-report
```

## 4. Test Results


      
