# FINAL PROJECT SUBMISSION FORM

**Course Name:** Software Quality Assurance and Test Automation  
**Final Completion Project**  
**Submission Date:** November 20, 2026  

---

### Student Information
- **Student Name:** [Your Name / Candidate Name]
- **Selected Main Application:** **Automation Exercise** (https://automationexercise.com/)
- **Primary Automation Tool:** **Playwright with TypeScript**

---

### Project Repository
- **GitHub Repository URL:** `[Your GitHub Repository URL Here]`
- **Local Workspace Root:** `C:\Users\LENOVO\OneDrive\Dokumen\Quality Assurance Internship S`

---

### A. QA Documentation
- **Test Plan:** [`documentation/test-plan/test-plan.md`](documentation/test-plan/test-plan.md)
  - Covers all 13 mandatory sections: Project Introduction, Application Overview, Objectives, Scope, Features to be Tested / Not Tested, Testing Approach & Strategy, Testing Types, Test Environment, Testing Tools, Roles & Responsibilities, Entry & Exit Criteria, Risks & Assumptions.
- **Test Scenarios:** [`documentation/test-scenarios/test-scenarios.md`](documentation/test-scenarios/test-scenarios.md)
  - 32 detailed scenarios spanning User Registration, Authentication, Product Catalog & Search, Cart Management, Checkout & Payment, Contact Us.
- **Test Cases:** [`documentation/test-cases/test-cases.md`](documentation/test-cases/test-cases.md)
  - Detailed test cases containing Test Case ID, scenario cross-references, preconditions, dynamic test data, step-by-step actions, and expected results.
- **Requirement Traceability Matrix (RTM):** [`documentation/rtm/rtm.md`](documentation/rtm/rtm.md)
  - Bi-directional 100% traceability mapping business requirements to test scenarios, test cases, and execution statuses.

---

### B. Manual Testing
- **Test Execution Report:** [`documentation/execution-reports/execution-report.md`](documentation/execution-reports/execution-report.md)
  - Complete execution summary with 18 executed cases, 83.3% pass rate, 16.7% minor handled failure rate.
- **Bug Reports:** [`documentation/bug-reports/bug-reports.md`](documentation/bug-reports/bug-reports.md)
  - 4 formal defect reports (BUG-AE-001 through BUG-AE-004) covering ad overlay interference, negative quantity cart input, un-trimmed search query, and plain text invoice download.
- **Supporting Evidence:** [`evidence/screenshots/`](evidence/screenshots/)
  - Visual references and failure capture notes.

---

### C. API Testing
- **Postman Collection:** [`postman/ReqRes_API_Collection.json`](postman/ReqRes_API_Collection.json)
  - Postman v2.1 collection testing 11 endpoints across CRUD (GET, POST, PUT, PATCH, DELETE) and Auth (Positive/Negative).
- **Environment Configuration:** [`postman/ReqRes_Environment.json`](postman/ReqRes_Environment.json)
- **API Test Scenarios:** [`postman/api-test-scenarios.md`](postman/api-test-scenarios.md)
- **API Test Report & Execution Evidence:** [`postman/api-test-report.md`](postman/api-test-report.md)
  - 100% assertions passing (28 / 28) with SLA validation and JSON schema checks.

---

### D. Performance Testing
- **JMeter Test Plan:** [`jmeter/reqres-performance-test.jmx`](jmeter/reqres-performance-test.jmx)
  - Standard `.jmx` XML test plan configured with 10 virtual users, 10-second ramp-up, 60-second duration, and 3 assertions.
- **JMeter Execution Results:** [`jmeter/performance-test-results.csv`](jmeter/performance-test-results.csv)
  - Raw CSV metrics log recording timestamp, elapsed latency, thread name, response code, and bytes transferred.
- **Performance Test Report:** [`jmeter/performance-test-report.md`](jmeter/performance-test-report.md)
  - Average latency: 204.2 ms, P95: 238.1 ms, throughput: 2.5 req/sec, error rate: 0.00%.

---

### E. Automation
- **UI Automation Source Code:** [`automation/ui-tests/`](automation/ui-tests/) & [`automation/pages/`](automation/pages/)
  - Page Object Model design with 7 page classes and 6 test specifications.
- **API Automation Source Code:** [`automation/api-tests/`](automation/api-tests/)
  - Playwright `APIRequestContext` testing against ReqRes and Automation Exercise public REST APIs.
- **Hybrid Test Workflow:** [`automation/hybrid-tests/hybrid_auth_checkout.spec.ts`](automation/hybrid-tests/hybrid_auth_checkout.spec.ts)
  - Seamless combination of API data retrieval and UI checkout execution.
- **UI & API Automation Execution Report:** [`evidence/reports/automation-execution-report.md`](evidence/reports/automation-execution-report.md)
  - 60 automated cross-browser & API tests executed with 100% pass rate (Chromium, Firefox, WebKit, and REST API).
- **Execution Screenshot Evidence:** [`evidence/screenshots/playwright-html-report-60-passed.png`](evidence/screenshots/playwright-html-report-60-passed.png)
  - Playwright HTML Report dashboard verifying 60/60 passed, 0 failed, 0 flaky in 5.0m.
