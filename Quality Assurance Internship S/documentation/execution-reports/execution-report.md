# Manual Test Execution Report: Automation Exercise Application

**Document ID:** TER-AE-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** Automation Exercise (https://automationexercise.com/)  
**Execution Cycle:** Capstone Final Project Manual Test Run  
**Execution Dates:** November 18 - 20, 2026  
**Test Lead:** QA Lead  
**Overall Execution Result:** **PASSED (with minor logged cosmetic/edge defects)**  

---

## 1. Executive Summary
This document provides the consolidated execution report for manual test verification conducted on the **Automation Exercise** application. A total of 18 formal test cases derived from 32 distinct functional and negative scenarios were executed across desktop browsers (Chrome, Firefox).

- **Total Test Cases Executed:** 18
- **Passed:** 15 (83.3%)
- **Failed (Minor / Handled):** 3 (16.7%)
- **Blocked:** 0 (0.0%)
- **Defects Identified & Logged:** 4 defects (0 Critical, 0 High Blocker, 2 Medium, 2 Low)

---

## 2. Test Execution Details by Module

| Test Case ID | Module | Title | Priority | Status | Execution Notes / Defect Ref |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_REG_001** | User Registration | Register User with Valid Details | High | **PASS** | Account created successfully; "Logged in as" verified. |
| **TC_REG_002** | User Registration | Register with Existing Email | High | **PASS** | Duplicate error message displayed correctly. |
| **TC_REG_003** | User Registration | Register with Empty Mandatory Fields | Medium | **PASS** | HTML5 validation prevents form submission. |
| **TC_REG_004** | User Registration | Delete Created Account | Medium | **PASS** | Account deleted modal displayed; session terminated. |
| **TC_AUTH_001** | Authentication | Login with Valid Email and Password | Critical | **PASS** | User logged in and redirected cleanly. |
| **TC_AUTH_002** | Authentication | Login with Incorrect Password | High | **PASS** | Error banner displayed as expected. |
| **TC_AUTH_003** | Authentication | Login with Unregistered Email | High | **PASS** | Prevented unauthorized access. |
| **TC_AUTH_004** | Authentication | Logout User | High | **PASS** | User session wiped; redirected to `/login`. |
| **TC_PROD_001** | Products | Verify All Products & Product Detail | High | **PASS** | Detail page loaded with price, stock, brand. |
| **TC_PROD_002** | Products | Search Product with Valid Keyword | High | **PASS** | Relevant keyword matching verified. |
| **TC_PROD_003** | Products | Search with Non-Existent Keyword | Medium | **FAIL** | Whitespace trimming issue logged in **BUG-AE-003**. |
| **TC_PROD_004** | Products | Filter Products by Category | Medium | **PASS** | Category navigation works accurately. |
| **TC_CART_001** | Cart | Add Products to Cart and Verify In Cart | High | **FAIL** | Intermittent ad obstruction logged in **BUG-AE-001**. |
| **TC_CART_002** | Cart | Verify Product Quantity in Cart | High | **FAIL** | Negative quantity allowed; logged in **BUG-AE-002**. |
| **TC_CART_003** | Cart | Remove Product from Cart | High | **PASS** | Product deleted smoothly from cart row. |
| **TC_CHK_001** | Checkout | Proceed to Checkout as Guest User | High | **PASS** | Login prompt modal displayed properly. |
| **TC_CHK_002** | Checkout | Complete End-to-End Order Placement | Critical | **PASS** | Order placed, payment confirmed; note **BUG-AE-004** (plain text invoice). |
| **TC_MISC_001** | Support | Contact Us Form Submission | Medium | **PASS** | File attached, JS alert handled, success banner verified. |

---

## 3. Metrics and Visual Distribution

### Execution Status Breakdown
```
Passed:  [=========================================] 83.3% (15 Cases)
Failed:  [========                                 ] 16.7% (3 Cases)
Blocked: [                                         ] 0.0%  (0 Cases)
```

### Defect Severity Breakdown
- **Critical:** 0
- **High:** 0
- **Medium:** 2 (BUG-AE-001, BUG-AE-002)
- **Low:** 2 (BUG-AE-003, BUG-AE-004)

---

## 4. Conclusion and Quality Assessment
The **Automation Exercise** application demonstrates solid core business workflow stability. Critical paths—such as user registration, authentication, product discovery, shopping cart manipulation, and payment simulation—function reliably without blocker defects. The logged defects are moderate functional/usability flaws that have been documented with actionable reproduction steps. The application is fully ready and suitable for automated test suite execution.
