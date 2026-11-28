# Comprehensive Test Scenarios: Automation Exercise Application

**Document ID:** TS-AE-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** Automation Exercise (https://automationexercise.com/)  
**Created By:** QA Engineering Team  
**Review Status:** Approved  

---

## 1. Overview
This document outlines the end-to-end test scenarios developed for the **Automation Exercise** application. It encompasses functional, validation, boundary condition, positive, and negative paths across all in-scope modules to ensure comprehensive test coverage.

---

## 2. Test Scenarios Matrix

### Module 1: User Registration & Account Management (REG)
| Scenario ID | Module | Scenario Description | Scenario Type | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_REG_01** | User Registration | Verify user is able to successfully register an account with valid and mandatory details. | Positive / Functional | High |
| **TS_REG_02** | User Registration | Verify user cannot register using an already registered email address (Duplicate Email Validation). | Negative / Validation | High |
| **TS_REG_03** | User Registration | Verify validation error messages when submitting empty name or empty email in initial signup form. | Negative / Validation | Medium |
| **TS_REG_04** | User Registration | Verify input validation on mandatory fields in detailed registration page (Password, First Name, Last Name, Address, State, City, Zipcode, Mobile Number). | Negative / Validation | High |
| **TS_REG_05** | User Registration | Verify newsletter and special offer checkboxes persist their selected state during registration. | Functional | Low |
| **TS_REG_06** | User Registration | Verify account creation completion page displays "ACCOUNT CREATED!" message and navigates to logged-in dashboard. | Positive / Functional | High |
| **TS_REG_07** | Account Deletion | Verify user can successfully delete their newly created account and system displays "ACCOUNT DELETED!". | Positive / Functional | Medium |

---

### Module 2: Authentication & Authorization (AUTH)
| Scenario ID | Module | Scenario Description | Scenario Type | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_AUTH_01** | Authentication | Verify user can successfully log in with valid registered email and correct password. | Positive / Functional | Critical |
| **TS_AUTH_02** | Authentication | Verify system displays "Your email or password is incorrect!" when logging in with incorrect password. | Negative / Security | High |
| **TS_AUTH_03** | Authentication | Verify system prevents login when providing an unregistered email address. | Negative / Security | High |
| **TS_AUTH_04** | Authentication | Verify client-side HTML5 validation when email field is blank or improperly formatted (e.g. missing `@` or domain). | Negative / Validation | Medium |
| **TS_AUTH_05** | Authentication | Verify user can successfully log out from the application and is redirected back to the login page. | Positive / Functional | High |
| **TS_AUTH_06** | Session Management | Verify session persistence when navigating across different pages (Home, Products, Cart) after successful login. | Positive / Functional | Medium |

---

### Module 3: Product Catalog & Search (PROD)
| Scenario ID | Module | Scenario Description | Scenario Type | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_PROD_01** | Product Catalog | Verify all products page loads properly with title "ALL PRODUCTS" and product list is visible. | Positive / Functional | High |
| **TS_PROD_02** | Product Details | Verify clicking "View Product" opens product details page with complete metadata (Name, Category, Price, Availability, Condition, Brand). | Positive / Functional | High |
| **TS_PROD_03** | Product Search | Verify search functionality returns relevant product cards matching valid keywords (e.g., "Dress", "Tshirt"). | Positive / Functional | High |
| **TS_PROD_04** | Product Search | Verify search results header displays "SEARCHED PRODUCTS" and all listed items match search term. | Positive / Functional | Medium |
| **TS_PROD_05** | Product Search | Verify application behavior when searching with non-existent or random alphanumeric keywords (e.g., "XYZ9999"). | Negative / Edge | Medium |
| **TS_PROD_06** | Product Category Filter | Verify clicking category ("Women" -> "Dress", "Men" -> "Tshirts") filters catalog appropriately. | Positive / Functional | Medium |
| **TS_PROD_07** | Product Brand Filter | Verify clicking brand links ("Polo", "H&M", "Madame") filters product catalog to display only specified brand items. | Positive / Functional | Medium |

---

### Module 4: Shopping Cart Management (CART)
| Scenario ID | Module | Scenario Description | Scenario Type | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_CART_01** | Shopping Cart | Verify user can add a product to cart from Home/Products page and confirmation modal "Added!" is displayed. | Positive / Functional | High |
| **TS_CART_02** | Shopping Cart | Verify user can add multiple different products to the cart and all appear in the Cart table. | Positive / Functional | High |
| **TS_CART_03** | Shopping Cart | Verify product quantity can be increased on product detail page (e.g., set quantity to 4) and cart reflects exact quantity. | Boundary / Functional | High |
| **TS_CART_04** | Shopping Cart | Verify boundary condition when setting quantity to 0 or negative numbers in product detail input. | Boundary / Negative | Medium |
| **TS_CART_05** | Shopping Cart | Verify user can delete an item from the cart table by clicking the "X" remove button. | Positive / Functional | High |
| **TS_CART_06** | Shopping Cart | Verify empty cart state shows appropriate message or empty table when all items are removed. | Positive / Functional | Low |
| **TS_CART_07** | Cart Persistence | Verify products added to cart as guest remain in the cart after subsequent user login. | Positive / Hybrid | High |

---

### Module 5: Checkout & Payment (CHK)
| Scenario ID | Module | Scenario Description | Scenario Type | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_CHK_01** | Checkout | Verify guest user clicking "Proceed to Checkout" is prompted to Register / Login before proceeding. | Positive / Security | High |
| **TS_CHK_02** | Checkout | Verify logged-in user can proceed to checkout and review delivery address vs billing address details accurately. | Positive / Functional | Critical |
| **TS_CHK_03** | Checkout | Verify itemized order summary, line-item totals, and final calculated price on Checkout page. | Positive / Financial | Critical |
| **TS_CHK_04** | Order Placement | Verify user can enter order comments/notes and click "Place Order" to navigate to Payment page. | Positive / Functional | High |
| **TS_CHK_05** | Payment Gateway | Verify user can enter valid mock payment details (Name on Card, Card Number, CVC, Expiry Month, Expiry Year) and confirm order. | Positive / Functional | Critical |
| **TS_CHK_06** | Order Confirmation | Verify order success page displays "ORDER PLACED!" and confirmation message "Congratulations! Your order has been confirmed!". | Positive / Functional | High |
| **TS_CHK_07** | Invoice Download | Verify user can click "Download Invoice" and invoice text/pdf file is downloaded successfully. | Positive / Functional | Medium |
| **TS_CHK_08** | Payment Gateway | Verify payment form validation when mandatory payment fields (e.g., Card Number or CVC) are omitted. | Negative / Validation | High |

---

### Module 6: Additional Features (Contact Us & Subscription) (MISC)
| Scenario ID | Module | Scenario Description | Scenario Type | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_MISC_01** | Contact Us | Verify user can submit Contact Us form with Name, Email, Subject, Message, and file attachment. | Positive / Functional | Medium |
| **TS_MISC_02** | Contact Us | Verify alert confirmation ("Press OK to proceed") handles user acceptance properly and displays "Success! Your details have been submitted successfully.". | Positive / Functional | Medium |
| **TS_MISC_03** | Subscription | Verify entering valid email in footer subscription field displays "You have been successfully subscribed!". | Positive / Functional | Low |
| **TS_MISC_04** | Subscription | Verify entering invalid or blank email in footer subscription triggers HTML5 validation error. | Negative / Validation | Low |

---

## 3. Scenario Coverage Summary
- **Total Modules Covered:** 6
- **Total Test Scenarios:** 32
- **Positive Scenarios:** 21 (65.6%)
- **Negative / Validation Scenarios:** 9 (28.1%)
- **Boundary / Edge Scenarios:** 2 (6.3%)
