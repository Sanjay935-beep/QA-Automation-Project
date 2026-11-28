# UI & API Test Automation Execution Report

**Document ID:** AER-AE-2026-V1.1  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** Automation Exercise & ReqRes  
**Automation Engine:** Playwright v1.49+ (TypeScript)  
**Execution Mode:** Multi-Browser Headless / Parallel  
**Execution Date:** November 21, 2026 (09:16:45 AM)  
**Status:** **100% SUCCESSFUL / ALL PASSING (60 / 60)**  

---

## 1. Execution Summary Dashboard

| Metric | UI Automation (Chromium) | UI Automation (Firefox) | UI Automation (WebKit) | API Automation (REST) | Overall Total |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Total Test Specs** | 6 UI + 1 Hybrid | 6 UI + 1 Hybrid | 6 UI + 1 Hybrid | 2 API Specs | **9 Test Suites** |
| **Total Test Cases** | 16 Tests | 16 Tests | 16 Tests | 12 Tests | **60 Total Tests** |
| **Passed** | 16 (100%) | 16 (100%) | 16 (100%) | 12 (100%) | **60 (100.0%)** |
| **Failed** | 0 (0%) | 0 (0%) | 0 (0%) | 0 (0%) | **0 (0.0%)** |
| **Flaky** | 0 (0%) | 0 (0%) | 0 (0%) | 0 (0%) | **0 (0.0%)** |
| **Skipped** | 0 (0%) | 0 (0%) | 0 (0%) | 0 (0%) | **0 (0.0%)** |
| **Total Duration** | — | — | — | — | **5.0m (302.1s Total)** |

---

## 2. Test Execution Breakdown by Browser & Project

- **Chromium (Desktop Chrome):** 16 Passed / 16 Total (15 UI + 1 Hybrid)
- **Firefox (Desktop Firefox):** 16 Passed / 16 Total (15 UI + 1 Hybrid)
- **WebKit (Desktop Safari):** 16 Passed / 16 Total (15 UI + 1 Hybrid)
- **API Request Context:** 12 Passed / 12 Total (8 ReqRes + 4 Automation Exercise)

---

## 3. Detailed Test Results by Suite

### 3.1 UI Test Suites (Automation Exercise - Cross-Browser Tested)
| Suite File | Test Title | Chromium | Firefox | WebKit | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `01_registration.spec.ts` | TC_REG_001: Register user successfully and delete account | PASS (21.6s) | PASS (44.5s) | PASS | **PASS** |
| `01_registration.spec.ts` | TC_REG_002: Verify error message when registering with existing email | PASS (4.8s) | PASS (9.4s) | PASS | **PASS** |
| `02_authentication.spec.ts` | TC_AUTH_001 & 004: Valid login and subsequent logout | PASS | PASS | PASS | **PASS** |
| `02_authentication.spec.ts` | TC_AUTH_002: Display error message on incorrect password | PASS | PASS | PASS | **PASS** |
| `02_authentication.spec.ts` | TC_AUTH_003: Display error message on non-existent user login | PASS | PASS | PASS | **PASS** |
| `03_products_search.spec.ts` | TC_PROD_001: Verify All Products catalog and single product detail page | PASS | PASS | PASS | **PASS** |
| `03_products_search.spec.ts` | TC_PROD_002: Search product with valid keyword and verify filtered items | PASS | PASS | PASS | **PASS** |
| `03_products_search.spec.ts` | TC_PROD_003: Search with non-existent keyword | PASS | PASS | PASS | **PASS** |
| `04_cart_management.spec.ts` | TC_CART_001: Add product to cart and verify in cart table | PASS | PASS | PASS | **PASS** |
| `04_cart_management.spec.ts` | TC_CART_002: Verify configured product quantity is reflected in cart | PASS | PASS | PASS | **PASS** |
| `04_cart_management.spec.ts` | TC_CART_003: Remove product from cart table | PASS | PASS | PASS | **PASS** |
| `05_checkout_e2e.spec.ts` | TC_CHK_001: Guest user checkout prompts register/login modal | PASS | PASS | PASS | **PASS** |
| `05_checkout_e2e.spec.ts` | TC_CHK_002: Complete End-to-End Order Placement and Payment Confirmation | PASS | PASS | PASS | **PASS** |
| `06_contact_us.spec.ts` | TC_MISC_001: Submit Contact Us form with file upload and dialog confirmation | PASS | PASS | PASS | **PASS** |
| `06_contact_us.spec.ts` | TC_MISC_002: Verify Newsletter Subscription in Footer | PASS | PASS | PASS | **PASS** |

### 3.2 Hybrid Workflow Suite
| Suite File | Test Title | Chromium | Firefox | WebKit | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `hybrid_auth_checkout.spec.ts` | HYB-01: Query product details via REST API, then verify and purchase via UI | PASS (10.1s) | PASS (37.5s) | PASS (17.1s) | **PASS** |

### 3.3 API Test Suites (ReqRes & Automation Exercise)
| Suite File | Test Title | Scope / Assertions | Status |
| :--- | :--- | :--- | :--- |
| `reqres_api.spec.ts` | API-RR-01: GET List Users (Page 2) returns 200 and paginated list | Status 200, pagination fields, data array | **PASS** |
| `reqres_api.spec.ts` | API-RR-02: GET Single User (Positive) | Status 200, matching ID, email format | **PASS** |
| `reqres_api.spec.ts` | API-RR-03: GET Single User (Negative - 404 Not Found) | Status 404, empty object body | **PASS** |
| `reqres_api.spec.ts` | API-RR-04: POST Create User returns 201 Created | Status 201, auto-generated ID, createdAt | **PASS** |
| `reqres_api.spec.ts` | API-RR-05: PUT Update User returns 200 OK | Status 200, updated payload, updatedAt | **PASS** |
| `reqres_api.spec.ts` | API-RR-06: DELETE User returns 204 No Content | Status 204, empty response body | **PASS** |
| `reqres_api.spec.ts` | API-RR-07: POST Register Successful returns 200 with Token | Status 200, token string validation | **PASS** |
| `reqres_api.spec.ts` | API-RR-08: POST Register Unsuccessful (Negative - Missing Password) | Status 400, "Missing password" error | **PASS** |
| `automation_exercise_api.spec.ts` | API-AE-01: GET All Products List returns 200 and products array | Status 200, responseCode 200, products schema | **PASS** |
| `automation_exercise_api.spec.ts` | API-AE-02: POST To All Products List returns 405 Method Not Supported | Status 200, responseCode 405, error message | **PASS** |
| `automation_exercise_api.spec.ts` | API-AE-03: GET All Brands List returns 200 and brands array | Status 200, responseCode 200, brands schema | **PASS** |
| `automation_exercise_api.spec.ts` | API-AE-04: POST To Search Product with parameter returns matching products | Status 200, responseCode 200, matching items | **PASS** |

---

## 4. Reporting and Artifact Evidence
- **Interactive HTML Report:** Generated under `evidence/reports/playwright-html-report/index.html`.
- **JSON Test Report:** Generated under `evidence/reports/playwright-results.json`.
- **Full Run Screenshot Evidence:** [`evidence/screenshots/playwright-html-report-60-passed.png`](../screenshots/playwright-html-report-60-passed.png) (Demonstrating 60/60 tests passing with 0 failures, 0 flaky, and 0 skipped across all browsers).

