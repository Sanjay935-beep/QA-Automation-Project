# Requirement Traceability Matrix (RTM)

**Document ID:** RTM-AE-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** Automation Exercise (https://automationexercise.com/)  
**Created By:** QA Engineering Team  
**Review Status:** Approved  

---

## 1. Traceability Purpose
The Requirement Traceability Matrix (RTM) establishes bi-directional mapping between business requirements, test scenarios, test cases, and execution status. This guarantees 100% requirements coverage without gaps.

---

## 2. Requirement Traceability Matrix Table

| Req ID | Requirement Description | Test Scenario ID | Test Case ID | Test Type | Automation Status | Test Result |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **REQ-REG-01** | User shall be able to register a new account with complete profile and address data. | TS_REG_01, TS_REG_06 | TC_REG_001 | Positive / Functional | Automated (UI) | PASS |
| **REQ-REG-02** | System must prevent duplicate user registration using existing email address. | TS_REG_02 | TC_REG_002 | Negative / Validation | Automated (UI) | PASS |
| **REQ-REG-03** | System must enforce mandatory field validations on user registration forms. | TS_REG_03, TS_REG_04 | TC_REG_003 | Negative / Validation | Manual / Automated | PASS |
| **REQ-REG-04** | User shall be able to permanently delete their account. | TS_REG_07 | TC_REG_004 | Positive / Lifecycle | Automated (UI) | PASS |
| **REQ-AUTH-01** | User shall be able to authenticate with valid registered credentials. | TS_AUTH_01 | TC_AUTH_001 | Positive / Functional | Automated (UI) | PASS |
| **REQ-AUTH-02** | System must display appropriate error message when entering invalid login credentials. | TS_AUTH_02, TS_AUTH_03 | TC_AUTH_002, TC_AUTH_003 | Negative / Security | Automated (UI) | PASS |
| **REQ-AUTH-03** | User shall be able to securely log out and terminate the active session. | TS_AUTH_05 | TC_AUTH_004 | Positive / Security | Automated (UI) | PASS |
| **REQ-CAT-01** | System shall display catalog of all products with image, title, price, and actions. | TS_PROD_01 | TC_PROD_001 | Positive / Functional | Automated (UI) | PASS |
| **REQ-CAT-02** | User shall be able to view detailed product information (availability, condition, brand). | TS_PROD_02 | TC_PROD_001 | Positive / Functional | Automated (UI) | PASS |
| **REQ-CAT-03** | User shall be able to search products using keyword queries with accurate filtered results. | TS_PROD_03, TS_PROD_04 | TC_PROD_002 | Positive / Functional | Automated (UI) | PASS |
| **REQ-CAT-04** | System shall gracefully handle empty search results for non-matching queries. | TS_PROD_05 | TC_PROD_003 | Negative / Edge | Automated (UI) | PASS |
| **REQ-CAT-05** | User shall be able to filter products by category and subcategory hierarchy. | TS_PROD_06 | TC_PROD_004 | Positive / Functional | Manual | PASS |
| **REQ-CRT-01** | User shall be able to add single or multiple products to the shopping cart. | TS_CART_01, TS_CART_02 | TC_CART_001 | Positive / Functional | Automated (UI) | PASS |
| **REQ-CRT-02** | User shall be able to configure product quantities prior to adding to cart. | TS_CART_03 | TC_CART_002 | Positive / Boundary | Automated (UI) | PASS |
| **REQ-CRT-03** | User shall be able to delete items from the shopping cart. | TS_CART_05 | TC_CART_003 | Positive / Functional | Automated (UI) | PASS |
| **REQ-CHK-01** | Guest users must be prompted to authenticate before proceeding to checkout. | TS_CHK_01 | TC_CHK_001 | Positive / Workflow | Automated (UI) | PASS |
| **REQ-CHK-02** | Logged-in user shall review delivery/billing addresses and itemized totals at checkout. | TS_CHK_02, TS_CHK_03 | TC_CHK_002 | Positive / Financial | Automated (UI) | PASS |
| **REQ-CHK-03** | User shall be able to complete simulated payment and receive order confirmation. | TS_CHK_04, TS_CHK_05, TS_CHK_06 | TC_CHK_002 | Positive / E2E | Automated (UI) | PASS |
| **REQ-CHK-04** | User shall be provided an option to download the generated purchase invoice. | TS_CHK_07 | TC_CHK_002 | Positive / Document | Automated (UI) | PASS |
| **REQ-SUP-01** | User shall be able to submit support inquiries via Contact Us form with file attachments. | TS_MISC_01, TS_MISC_02 | TC_MISC_001 | Positive / Functional | Automated (UI) | PASS |
| **REQ-SUP-02** | User shall be able to subscribe to newsletter updates from the website footer. | TS_MISC_03 | TC_MISC_002 | Positive / Marketing | Automated (UI) | PASS |

---

## 3. Coverage Analysis
- **Total Business Requirements:** 21
- **Requirements Covered by Test Cases:** 21 (100.0%)
- **Automated Test Coverage:** 19 / 21 (90.5%)
- **Manual Verification Coverage:** 21 / 21 (100.0%)
- **Coverage Status:** **100% Complete**
