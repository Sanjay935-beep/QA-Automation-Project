# Playwright E2E & API Test Automation Framework

**Framework:** Playwright with TypeScript  
**Design Pattern:** Page Object Model (POM)  
**Target Application:** Automation Exercise (https://automationexercise.com/) & ReqRes (https://reqres.in/)  
**Version:** 1.0.0  

---

## 1. Framework Architecture & Structure

```
automation/
├── pages/                    # Page Object Model (POM) Classes
│   ├── BasePage.ts           # Common navigation, ad blocking, shared locators
│   ├── HomePage.ts           # Home carousel & newsletter subscription
│   ├── AuthPage.ts           # Signup, detailed registration, login & account deletion
│   ├── ProductsPage.ts       # Catalog, search, product details, add to cart modal
│   ├── CartPage.ts           # Cart table items, quantity verify, checkout modal
│   ├── CheckoutPage.ts       # Address verification, payment form & order confirmation
│   └── ContactUsPage.ts      # Contact form, file upload & JS dialog handling
│
├── fixtures/                 # Centralized test data & dynamic generators
│   └── testData.ts           # Valid/invalid users, payment credentials, search data
│
├── ui-tests/                 # End-to-End UI Automation Test Suites
│   ├── 01_registration.spec.ts
│   ├── 02_authentication.spec.ts
│   ├── 03_products_search.spec.ts
│   ├── 04_cart_management.spec.ts
│   ├── 05_checkout_e2e.spec.ts
│   └── 06_contact_us.spec.ts
│
├── api-tests/                # API Automation Suites (Playwright RequestContext)
│   ├── reqres_api.spec.ts    # ReqRes CRUD and authentication verification
│   └── automation_exercise_api.spec.ts # Automation Exercise REST API verification
│
├── hybrid-tests/             # Hybrid API + UI Integration Suites
│   └── hybrid_auth_checkout.spec.ts # API catalog query + UI validation & checkout
│
├── playwright.config.ts      # Playwright runner configuration
├── package.json              # NPM dependencies and execution scripts
├── tsconfig.json             # TypeScript compiler configuration
└── README.md                 # Framework documentation
```

---

## 2. Prerequisites
- **Node.js:** v18.0.0 or higher (v20+ recommended)
- **NPM:** v9.0.0 or higher
- **Internet connection** for accessing test web endpoints.

---

## 3. Installation

Navigate into the `automation` folder and install dependencies:

```bash
cd automation
npm install
npx playwright install --with-deps
```

---

## 4. Execution Commands

### Run all tests (UI, API, Hybrid) across configured browsers:
```bash
npm test
```

### Run only UI tests:
```bash
npm run test:ui
```

### Run only API tests:
```bash
npm run test:api
```

### Run only Hybrid tests:
```bash
npm run test:hybrid
```

### Run tests in Headed mode (Visible Browser):
```bash
npm run test:headed
```

### Run on a specific browser:
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### View Interactive HTML Test Report:
```bash
npm run report
```

---

## 5. Key Highlights of this Implementation
1. **Separation of Concerns:** Page locators, actions, and test assertions are cleanly decoupled using the Page Object Model.
2. **Ad & Pop-up Handling:** `BasePage.blockDisruptiveAds()` utilizes Playwright network routing (`page.route()`) to abort disruptive third-party ad requests, guaranteeing rock-solid test stability without flaky failures.
3. **Traceability:** Test descriptions correlate directly to test case IDs (`TC_REG_001`, `TC_AUTH_001`, `TC_CHK_002`, etc.) defined in the RTM.
4. **Data Isolation:** Dynamic test data generators (`generateRandomEmail()`) ensure independent, idempotent test runs without state collisions.
