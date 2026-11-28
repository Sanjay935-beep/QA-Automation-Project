# Comprehensive Test Plan: Automation Exercise Application

**Document ID:** TP-AE-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** Automation Exercise (https://automationexercise.com/)  
**Document Version:** 1.0  
**Status:** Approved / Baselined  
**Date:** November 20, 2026  

---

## 1. Project Introduction
This Test Plan defines the formal quality assurance strategy, test scope, methodologies, resources, environments, and deliverables for verifying the web-based e-commerce platform **Automation Exercise** (`https://automationexercise.com/`). This project serves as the core capstone evaluation for the Software Quality Assurance and Test Automation program, demonstrating proficiency across manual test planning, test design, defect management, API testing, performance analysis, and end-to-end test automation.

---

## 2. Application Overview
**Automation Exercise** is an open e-commerce platform purpose-built for practicing and evaluating real-world QA engineering practices. The platform replicates a fully functional online apparel retail shop with core user journeys:
- **Target URL:** `https://automationexercise.com/`
- **Application Type:** Web E-Commerce Application (B2C)
- **API Documentation:** `https://automationexercise.com/api_list`
- **Core Architecture:** Multi-tier web application featuring dynamic catalog rendering, search indexing, shopping cart session management, user authorization, invoice generation, and mock payment gateway processing.

---

## 3. Testing Objectives
The principal objectives of this testing effort are:
1. **Functional Correctness:** Verify all core business operations (account registration, authentication, product browsing, cart manipulation, checkout, and order completion) conform to e-commerce specifications.
2. **Negative & Edge Validation:** Evaluate error-handling capabilities when subjected to invalid input data, boundary conditions, empty fields, and unauthorized operations.
3. **Data Integrity:** Confirm persistent synchronization across sessions (e.g., cart retention across pages, user profile accuracy, invoice totals calculation including VAT/discounts).
4. **Cross-Browser & Device Compatibility:** Verify layout responsiveness, locator stability, and functional rendering across modern rendering engines (Chromium, Firefox, WebKit).
5. **Traceability & Governance:** Establish 100% requirements traceability linking business specifications to test scenarios, test cases, and defect logs.

---

## 4. Scope of Testing

### 4.1 In-Scope (Main Application: Automation Exercise)
- **User Management:** Account registration with full personal/address details, login with valid/invalid credentials, logout, and account deletion.
- **Product Catalog & Discovery:** Browsing categories (Women, Men, Kids), subcategories (Dress, Tops, Saree), brand filters (Polo, H&M, Madame), and keyword search.
- **Product Details & Review:** Product details view (name, price, availability, condition, brand), quantity increment/decrement, and product review submission.
- **Shopping Cart Operations:** Add to cart from home/product list/detail pages, cart quantity verification, line-item removal, and price calculations.
- **Checkout & Order Processing:** Address verification (billing vs delivery), order notes, credit card simulation, order confirmation modal, invoice download.
- **Support & Communication:** "Contact Us" form submission with file attachment, subscription form in footer/cart page.

### 4.2 In-Scope (Supplementary APIs & Performance: ReqRes)
- **REST API Verification:** CRUD operations against `https://reqres.in/` using Postman and Playwright API testing.
- **Performance & Load:** Controlled load and latency profiling using Apache JMeter on target endpoints.

---

## 5. Features to be Tested
| Feature Module | Key Functionalities |
| :--- | :--- |
| **MOD-01: User Registration** | New user signup, duplicate email prevention, mandatory field validation, account creation confirmation. |
| **MOD-02: Authentication** | Valid credentials login, invalid email/password handling, session persistence, secure logout. |
| **MOD-03: Product Search & Browse** | Keyword search, exact match, partial match, brand/category facet filtering, empty results handling. |
| **MOD-04: Product Details & Reviews** | Product metadata inspection, quantity adjustment, customer review form validation. |
| **MOD-05: Cart Management** | Multi-item addition, persistent cart state, quantity modification, product removal, empty cart state. |
| **MOD-06: Checkout & Payment** | Address review, checkout progression, mock credit card validation, order confirmation, invoice PDF link. |
| **MOD-07: Contact Us & Subscription** | Contact form with file upload, newsletter email subscription prompt. |

---

## 6. Features Not to be Tested (Out of Scope)
1. **Real Payment Gateway Integration:** The application uses simulated payment processing; live merchant banking and 3D-Secure redirects are not applicable.
2. **Back-Office / Warehouse Management:** Order fulfillment, inventory ERP integration, supplier dispatch logistics, and physical shipping workflows.
3. **High-Volume Stress / DDoS Testing on Public Servers:** Destructive stress testing against public hosting infrastructure is strictly prohibited as per course guidelines.
4. **Native Mobile OS Apps:** Mobile web responsiveness is tested; native iOS / Android application packages (APK/IPA) do not exist for this platform.

---

## 7. Testing Approach and Strategy
A structured testing pyramid strategy is implemented combining Manual Exploratory Testing, Formal Test Case Execution, and Multi-layered Test Automation:

```
          / \
         / E2E \       <- Playwright UI Automation (POM)
        /-------\
       /   API   \     <- Postman & Playwright API Testing (ReqRes + AE API)
      /-----------\
     / Performance \   <- Apache JMeter Controlled Load Testing
    /---------------\
   / Manual & Explor \ <- Systematic Test Case Execution & Defect Logging
  ---------------------
```

1. **Shift-Left Analysis:** Derive test scenarios and requirements traceability prior to code execution.
2. **Page Object Model (POM):** Maintain dedicated Page Classes separating locators, business actions, and test assertions to maximize reusability and maintainability.
3. **Data-Driven Testing (DDT):** Isolate test parameters (valid credentials, invalid payloads, boundary values) in dedicated JSON/TypeScript fixtures.
4. **Defect Lifecycle Management:** Immediate logging of reproducible anomalies with severity, priority, step-by-step reproduction, and browser logs.

---

## 8. Testing Types
- **Functional Testing:** Verification of business rules, UI actions, form validations, and navigation paths.
- **Negative Testing:** Injection of special characters, SQL-like strings, blank inputs, and malformed emails.
- **Boundary Value Analysis (BVA):** Testing minimum and maximum quantities (e.g. 0, 1, 999), field lengths, and file upload sizes.
- **Cross-Browser Testing:** Execution on Chromium, Firefox, and WebKit rendering engines via Playwright.
- **API Testing:** Schema validation, status code checks, response time evaluation, and CRUD persistence.
- **Performance Testing:** Baseline response latency, throughput, and error rates under controlled concurrency.

---

## 9. Test Environment
| Component | Specification |
| :--- | :--- |
| **Operating System** | Windows 11 / Windows 10 (64-bit) |
| **Browsers** | Google Chrome (Latest), Mozilla Firefox (Latest), Apple Safari / WebKit |
| **Target Application URL** | `https://automationexercise.com/` |
| **Target API URL** | `https://automationexercise.com/api_list` & `https://reqres.in/` |
| **Execution Runtimes** | Node.js v20+ / v24+, Java JRE 17+ (for JMeter), Python 3.12+ |
| **Network Conditions** | Stable broadband connection (minimum 25 Mbps), uncapped HTTP/HTTPS |

---

## 10. Testing Tools
| Purpose | Tool / Library | Version / Details |
| :--- | :--- | :--- |
| **UI Automation** | Playwright (TypeScript) | @playwright/test ^1.49+ |
| **API Testing (Manual/Automated)** | Postman & Newman / Playwright API | Postman v10+, Newman CLI |
| **Performance & Load Testing** | Apache JMeter | JMeter 5.6+ |
| **Test Documentation** | Markdown, GFM Tables, RTM Matrix | Standard Course Templates |
| **Version Control** | Git & GitHub | Git CLI with structured commit log |
| **Reporting** | Playwright HTML Reporter, Newman HTML | Interactive HTML Reports |

---

## 11. Roles and Responsibilities
| Role | Assigned Engineer | Core Responsibilities |
| :--- | :--- | :--- |
| **QA Lead / Architect** | QA Project Lead | Test plan sign-off, framework architecture, test environment provisioning. |
| **Manual QA Engineer** | SQA Engineer | Scenario design, detailed test case authoring, manual execution, defect tracking. |
| **Automation Engineer** | SDET | Page Object Model design, UI automation specs, API automation specs, hybrid workflows. |
| **Performance Engineer** | Performance QA | JMeter test plan configuration, response assertion definition, metrics reporting. |

---

## 12. Entry and Exit Criteria

### 12.1 Entry Criteria
- The target application `https://automationexercise.com/` is operational and reachable with HTTP 200 response.
- ReqRes API service is available and API documentation reviewed.
- Test environments, test data fixtures, and automation toolchains are installed and configured.
- Test plan and test scenarios are documented and approved.

### 12.2 Exit Criteria
- 100% of planned test cases executed across all in-scope modules.
- Minimum 95% pass rate achieved for critical and high-priority test cases.
- All identified defects are documented with reproduction steps, severity, priority, and screenshots.
- Postman API collection executed with all assertion tests passing.
- JMeter performance execution completed and report synthesized.
- Playwright automated regression test suite executed with zero unhandled failures.
- Traceability matrix demonstrates 100% test coverage against requirements.

---

## 13. Risks and Assumptions

### Risks and Mitigation Strategies
| Risk | Probability | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **Public server downtime or network lag** | Medium | High | Implement smart Playwright auto-wait, explicit timeouts, and test retry policies (`retries: 2`). |
| **Google Ads / Popups on Automation Exercise** | High | Medium | Implement locator guards, ad-blocking route interception in Playwright (`route.abort()`), and dismiss handlers. |
| **ReqRes rate-limiting or API key limits** | Low | Medium | Configure controlled concurrency in JMeter and utilize headers / mock environments as recommended. |
| **Dynamic DOM changes in public demo app** | Low | High | Utilize robust locator strategies prioritizing `data-qa`, accessible roles, and label-based selectors over fragile XPath. |

### Assumptions
- The public sandbox services (Automation Exercise & ReqRes) will remain accessible throughout the evaluation cycle.
- Mock payment information provided by Automation Exercise is acceptable for completing the checkout loop.
