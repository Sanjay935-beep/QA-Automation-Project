# Software Quality Assurance & Test Automation - Final Capstone Project

**Selected Main Application:** Automation Exercise (https://automationexercise.com/)  
**Secondary Practice Application:** ReqRes (https://reqres.in/)  
**Primary Automation Tool:** Playwright with TypeScript (Page Object Model)  
**API Testing Tools:** Postman / Newman & Playwright API  
**Performance Testing Tool:** Apache JMeter  

---

## 1. Project Overview
This repository contains the complete submission for the **Software Quality Assurance and Test Automation Final Course Completion Project**. The project separates QA documentation, Postman collections, JMeter performance test plans, and the Playwright automated testing framework into dedicated directories.

---

## 2. Repository Folder Structure

```text
├── documentation/                # Manual QA Planning, Design & Execution Documents
│   ├── test-plan/
│   │   └── test-plan.md          # Test Plan
│   ├── test-scenarios/
│   │   └── test-scenarios.md     # Functional, Negative, Boundary & Validation Scenarios
│   ├── test-cases/
│   │   └── test-cases.md         # Step-by-step test cases with preconditions & test data
│   ├── rtm/
│   │   └── rtm.md                # Requirement Traceability Matrix
│   ├── bug-reports/
│   │   └── bug-reports.md        # Defect Reports (Severity, Priority, Steps to Reproduce)
│   └── execution-reports/
│       └── execution-report.md   # Manual Test Execution Metrics & Summary Report
│
├── Test Planning/Test Planning/  # Word/Excel versions of the manual QA documents
│   ├── Test_Plan.docx
│   ├── Test_Scenarios.docx
│   ├── Test_Cases_Formatted_Template_Style.docx
│   ├── Automation_Exercise_RTM_Template_Aligned.xlsx
│   ├── Bug_Reports.docx
│   └── Test_Execution_Report.docx
│
├── postman/                      # API Testing Suite (ReqRes)
│   ├── ReqRes_API_Collection.json
│   ├── ReqRes_Environment.json
│   ├── api-test-scenarios.md
│   └── api-test-report.md
│
├── Postman Collection/postman/   # Postman export files, report and evidence
│   ├── ReqRes - user-crud-api-4.postman_collection.json
│   ├── ReqRes - user-crud-api-4 Environment.postman_environment.json
│   ├── API Test Execution Report ReqRes Service.docx
│   └── evidence 1-3.jpeg
│
├── jmeter/                       # Performance & Load Testing Suite (ReqRes)
│   ├── reqres-performance-test.jmx
│   ├── performance-test-results.csv
│   └── performance-test-report.md
│
├── Jmeter Collection/Jmeter/     # JMeter test plan, report and evidence
│   ├── ReqRes_Performance_Test.jmx
│   ├── Performance & Load Test Report ReqRes Service.docx
│   └── ev 1.jpeg, ev2.jpeg
│
├── automation/                   # End-to-End & API Test Automation Framework
│   ├── pages/                    # Page Object Model (POM) Classes
│   │   ├── BasePage.ts
│   │   ├── HomePage.ts
│   │   ├── AuthPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts
│   │   └── ContactUsPage.ts
│   ├── fixtures/
│   │   └── testData.ts           # Centralized test data & user payloads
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
├── PLaywright_reports/playwright/ # Playwright execution report and HTML report screenshot
│   ├── Playwright Test Execution Report.docx
│   └── playwright-html-report-60-passed.png
│
├── evidence/                     # Execution Reports & Evidence
│   ├── screenshots/              # Failure captures & visual test evidence
│   └── reports/
│       └── automation-execution-report.md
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
| Evaluation Area | Weight | Project Deliverable Location |
| :--- | :--- | :--- |
| **Application Understanding & Test Plan** | 10% | `documentation/test-plan/test-plan.md`, `Test Planning/Test Planning/Test_Plan.docx` |
| **Test Scenarios & Test Cases** | 15% | `documentation/test-scenarios/` & `documentation/test-cases/` |
| **Manual Execution & Bug Reporting** | 15% | `documentation/execution-reports/` & `documentation/bug-reports/` |
| **API Testing using Postman** | 15% | `postman/ReqRes_API_Collection.json` & `postman/api-test-report.md` |
| **Performance Testing using JMeter** | 10% | `jmeter/reqres-performance-test.jmx` & `jmeter/performance-test-report.md` |
| **UI Automation** | 20% | `automation/ui-tests/` & `automation/pages/` |
| **API Automation & Hybrid Testing** | 10% | `automation/api-tests/` & `automation/hybrid-tests/` |
| **GitHub, Documentation & Presentation** | 5% | `README.md`, `FINAL_SUBMISSION.md`, git commit history |