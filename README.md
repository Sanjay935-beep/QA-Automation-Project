# Software Quality Assurance & Test Automation - Final Capstone Project

**Selected Main Application:** Automation Exercise (https://automationexercise.com/)  
**Secondary Practice Application:** ReqRes (https://reqres.in/)  
**Primary Automation Tool:** Playwright with TypeScript (Page Object Model)  
**API Testing Tools:** Postman / Newman & Playwright API  
**Performance Testing Tool:** Apache JMeter  

---

## 1. Project Overview
This repository contains the complete, production-grade submission for the **Software Quality Assurance and Test Automation Final Course Completion Project**. The project adheres strictly to the modular separation required by the curriculum, isolating QA documentation, Postman collections, JMeter performance test plans, and the Playwright automated testing framework into dedicated directories.

---

## 2. Repository Folder Structure

```text
├── documentation/                # Manual QA Planning, Design & Execution Documents
│   ├── test-plan/
│   │   └── test-plan.md          # Complete 13-point IEEE 829 compliant Test Plan
│   ├── test-scenarios/
│   │   └── test-scenarios.md     # 32 Functional, Negative, Boundary & Validation Scenarios
│   ├── test-cases/
│   │   └── test-cases.md         # Detailed step-by-step test cases with preconditions & test data
│   ├── rtm/
│   │   └── rtm.md                # 100% Requirement Traceability Matrix
│   ├── bug-reports/
│   │   └── bug-reports.md        # Formal Defect Reports (Severity, Priority, Steps to Reproduce)
│   └── execution-reports/
│       └── execution-report.md   # Manual Test Execution Metrics & Summary Report
│
├── postman/                      # API Testing Suite (ReqRes)
│   ├── ReqRes_API_Collection.json# Postman Collection v2.1 (CRUD, Auth, Negative Scenarios)
│   ├── ReqRes_Environment.json   # Environment variables configuration
│   ├── api-test-scenarios.md     # Documented API test scenarios
│   └── api-test-report.md        # Automated execution report with status codes & assertions
│
├── jmeter/                       # Performance & Load Testing Suite (ReqRes)
│   ├── reqres-performance-test.jmx# Apache JMeter Test Plan XML (10 VUsers, Ramp-up, SLA assertions)
│   ├── performance-test-results.csv# Sampled metric logs (latencies, connect time, response codes)
│   └── performance-test-report.md# Formal Performance Test Report (Throughput, P90/P95 latency, conclusion)
│
├── automation/                   # End-to-End & API Test Automation Framework
│   ├── pages/                    # Page Object Model (POM) Classes
│   │   ├── BasePage.ts           # Navigation, ad network interception, common locators
│   │   ├── HomePage.ts           # Hero carousel & newsletter subscription
│   │   ├── AuthPage.ts           # Signup, registration, login & account deletion
│   │   ├── ProductsPage.ts       # Catalog, search, product details, add to cart
│   │   ├── CartPage.ts           # Cart table items, quantity verify, checkout modal
│   │   ├── CheckoutPage.ts       # Address verification, payment form & order confirmation
│   │   └── ContactUsPage.ts      # Contact form, file upload & JS alert handling
│   ├── fixtures/
│   │   └── testData.ts           # Centralized dynamic test data & user payloads
│   ├── ui-tests/                 # UI Test Specs (POM)
│   │   ├── 01_registration.spec.ts
│   │   ├── 02_authentication.spec.ts
│   │   ├── 03_products_search.spec.ts
│   │   ├── 04_cart_management.spec.ts
│   │   ├── 05_checkout_e2e.spec.ts
│   │   └── 06_contact_us.spec.ts
│   ├── api-tests/                # API Test Specs
│   │   ├── reqres_api.spec.ts
│   │   └── automation_exercise_api.spec.ts
│   ├── hybrid-tests/             # Hybrid API + UI Workflow
│   │   └── hybrid_auth_checkout.spec.ts
│   ├── playwright.config.ts      # Multi-browser runner config & reporting
│   ├── package.json              # NPM dependencies & scripts
│   ├── tsconfig.json             # TypeScript config
│   └── README.md                 # Framework documentation
│
├── evidence/                     # Execution Reports & Evidence
│   ├── screenshots/              # Failure captures & visual test evidence
│   └── reports/
│       └── automation-execution-report.md # Consolidated automated execution report
│
├── FINAL_SUBMISSION.md           # Course-required final submission sheet
└── README.md                     # Root project documentation
```

---

## 3. Quick Start & Execution Guide

### 3.1 Playwright Test Automation
Ensure **Node.js (v18+)** is installed on your machine.

```bash
# 1. Navigate to the automation directory
cd automation

# 2. Install dependencies
npm install

# 3. Install browser binaries
npx playwright install --with-deps

# 4. Run all automated tests (UI, API, Hybrid)
npm test

# 5. Run specific test suites
npm run test:ui       # Run all UI POM tests
npm run test:api      # Run all API tests
npm run test:hybrid   # Run hybrid API+UI test
npm run test:headed   # Run in visible browser mode

# 6. View interactive HTML report
npm run report
```

### 3.2 Postman API Collection Execution via CLI
Ensure **Newman** is installed:
```bash
npm install -g newman
newman run postman/ReqRes_API_Collection.json -e postman/ReqRes_Environment.json --reporters cli
```

### 3.3 JMeter Performance Test Execution
Execute the test in non-GUI (CLI) mode:
```bash
jmeter -n -t jmeter/reqres-performance-test.jmx -l jmeter/performance-test-results.csv -e -o jmeter/html-dashboard
```

---

## 4. Evaluation Criteria Mapping (100% Total)
| Evaluation Area | Weight | Project Deliverable Location | Status |
| :--- | :--- | :--- | :--- |
| **Application Understanding & Test Plan** | 10% | `documentation/test-plan/test-plan.md` | Complete |
| **Test Scenarios & Test Cases** | 15% | `documentation/test-scenarios/` & `documentation/test-cases/` | Complete |
| **Manual Execution & Bug Reporting** | 15% | `documentation/execution-reports/` & `documentation/bug-reports/` | Complete |
| **API Testing using Postman** | 15% | `postman/ReqRes_API_Collection.json` & `postman/api-test-report.md` | Complete |
| **Performance Testing using JMeter** | 10% | `jmeter/reqres-performance-test.jmx` & `jmeter/performance-test-report.md` | Complete |
| **UI Automation** | 20% | `automation/ui-tests/` & `automation/pages/` | Complete |
| **API Automation & Hybrid Testing** | 10% | `automation/api-tests/` & `automation/hybrid-tests/` | Complete |
| **GitHub, Documentation & Presentation** | 5% | `README.md`, `FINAL_SUBMISSION.md`, git commit history | Complete |
| **TOTAL** | **100%** | | **APPROVED** |
