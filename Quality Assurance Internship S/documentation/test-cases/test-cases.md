# Comprehensive Test Cases: Automation Exercise Application

**Document ID:** TC-AE-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** Automation Exercise (https://automationexercise.com/)  
**Created By:** QA Engineering Team  
**Review Status:** Approved  

---

## 1. Test Case Structure Standard
Each test case contains:
- **Test Case ID:** Unique identifier (`TC_MOD_XXX`)
- **Scenario Reference:** Link to Test Scenario (`TS_MOD_XX`)
- **Module:** System component under test
- **Test Title:** Brief description of the test objective
- **Priority:** Critical / High / Medium / Low
- **Preconditions:** Initial conditions required prior to execution
- **Test Data:** Specific inputs used for test execution
- **Test Steps:** Step-by-step user execution instructions
- **Expected Result:** Expected observable outcome and UI state

---

## 2. Test Cases Specification

### Module 1: User Registration (REG)

#### TC_REG_001: Register User with Valid Details
- **Scenario Ref:** `TS_REG_01`, `TS_REG_06`
- **Module:** User Registration
- **Priority:** High
- **Preconditions:** Browser open, user navigated to `https://automationexercise.com/`, user is logged out.
- **Test Data:**
  - Name: `QA Tester`
  - Email: `qa_tester_<timestamp>@example.com`
  - Password: `Password123!`
  - Date of Birth: `15 / January / 1995`
  - First Name: `John`, Last Name: `Doe`
  - Company: `TechCorp`, Address: `123 Automation Way`, Country: `United States`, State: `California`, City: `San Jose`, Zipcode: `95101`, Mobile: `1234567890`
- **Test Steps:**
  1. Navigate to home page and verify home page is visible successfully.
  2. Click on 'Signup / Login' button in the navigation header.
  3. Verify 'New User Signup!' header is visible.
  4. Enter Name and dynamic valid Email address in signup inputs.
  5. Click 'Signup' button.
  6. Verify 'ENTER ACCOUNT INFORMATION' header is visible.
  7. Fill Title, Password, Date of Birth.
  8. Check 'Sign up for our newsletter!' and 'Receive special offers from our partners!'.
  9. Fill Address information: First name, Last name, Company, Address, Country, State, City, Zipcode, Mobile Number.
  10. Click 'Create Account' button.
  11. Verify that 'ACCOUNT CREATED!' is visible on screen.
  12. Click 'Continue' button and verify 'Logged in as QA Tester' is displayed in header.
- **Expected Result:** Account is created successfully; user session is initiated showing 'Logged in as [User]'.

---

#### TC_REG_002: Register User with Existing (Duplicate) Email
- **Scenario Ref:** `TS_REG_02`
- **Module:** User Registration
- **Priority:** High
- **Preconditions:** An account with email `existing_user@example.com` already exists in the system.
- **Test Data:** Name: `Existing User`, Email: `existing_user@example.com`
- **Test Steps:**
  1. Navigate to `https://automationexercise.com/`.
  2. Click on 'Signup / Login' button.
  3. Enter Name and existing Email address in the 'New User Signup!' section.
  4. Click 'Signup' button.
- **Expected Result:** System prevents registration and displays error message: `"Email Address already exist!"`.

---

#### TC_REG_003: Register with Empty Mandatory Fields
- **Scenario Ref:** `TS_REG_03`
- **Module:** User Registration
- **Priority:** Medium
- **Preconditions:** User on Signup / Login page.
- **Test Data:** Name: `""` (Empty), Email: `""` (Empty)
- **Test Steps:**
  1. Navigate to 'Signup / Login' page.
  2. Leave Name and Email fields blank.
  3. Click 'Signup' button.
- **Expected Result:** Browser displays HTML5 required validation popup: "Please fill out this field". Form is not submitted.

---

#### TC_REG_004: Delete Created Account
- **Scenario Ref:** `TS_REG_07`
- **Module:** Account Management
- **Priority:** Medium
- **Preconditions:** User is logged in to the application.
- **Test Data:** Active logged-in user session.
- **Test Steps:**
  1. Verify 'Logged in as [Username]' is displayed in header.
  2. Click on 'Delete Account' button in top navigation bar.
  3. Verify 'ACCOUNT DELETED!' header is visible.
  4. Click 'Continue' button.
- **Expected Result:** User account is permanently removed; user is redirected to the home page as a guest.

---

### Module 2: Authentication (AUTH)

#### TC_AUTH_001: Login with Valid Email and Password
- **Scenario Ref:** `TS_AUTH_01`
- **Module:** Authentication
- **Priority:** Critical
- **Preconditions:** Pre-registered user account exists (`validuser@testqa.com` / `ValidPass123!`).
- **Test Data:** Email: `validuser@testqa.com`, Password: `ValidPass123!`
- **Test Steps:**
  1. Navigate to `https://automationexercise.com/`.
  2. Click 'Signup / Login' button.
  3. Verify 'Login to your account' is visible.
  4. Enter valid email address and correct password.
  5. Click 'Login' button.
- **Expected Result:** User is logged in successfully; header displays 'Logged in as [Username]'.

---

#### TC_AUTH_002: Login with Incorrect Password
- **Scenario Ref:** `TS_AUTH_02`
- **Module:** Authentication
- **Priority:** High
- **Preconditions:** Account exists for `validuser@testqa.com`.
- **Test Data:** Email: `validuser@testqa.com`, Password: `WrongPassword999!`
- **Test Steps:**
  1. Navigate to 'Signup / Login' page.
  2. Enter valid registered email and incorrect password.
  3. Click 'Login' button.
- **Expected Result:** Login fails; error message `"Your email or password is incorrect!"` is clearly displayed.

---

#### TC_AUTH_003: Login with Unregistered Email
- **Scenario Ref:** `TS_AUTH_03`
- **Module:** Authentication
- **Priority:** High
- **Preconditions:** Email `nonexistent_user_99@notfound.com` does not exist in the database.
- **Test Data:** Email: `nonexistent_user_99@notfound.com`, Password: `AnyPassword123`
- **Test Steps:**
  1. Navigate to 'Signup / Login' page.
  2. Enter unregistered email and dummy password.
  3. Click 'Login' button.
- **Expected Result:** Login fails; system displays `"Your email or password is incorrect!"`.

---

#### TC_AUTH_004: Logout User
- **Scenario Ref:** `TS_AUTH_05`
- **Module:** Authentication
- **Priority:** High
- **Preconditions:** User is currently logged in.
- **Test Data:** N/A
- **Test Steps:**
  1. From any authenticated page, click on 'Logout' button in top navigation.
  2. Verify user is redirected to `/login` URL.
  3. Verify 'Login to your account' form is visible.
- **Expected Result:** Session is cleared; user is returned to the Login page.

---

### Module 3: Products & Search (PROD)

#### TC_PROD_001: Verify All Products and Product Detail Page
- **Scenario Ref:** `TS_PROD_01`, `TS_PROD_02`
- **Module:** Product Catalog
- **Priority:** High
- **Preconditions:** Application home page loaded.
- **Test Data:** N/A
- **Test Steps:**
  1. Click on 'Products' button in navigation menu.
  2. Verify user is navigated to 'ALL PRODUCTS' page (`/products`).
  3. Verify product list is visible with items showing images, names, prices, and 'Add to cart' buttons.
  4. Click on 'View Product' of the first product (e.g. 'Blue Top').
  5. Verify user lands on product detail page (`/product_details/1`).
  6. Verify product details are visible: Product Name, Category, Price, Availability ('In Stock'), Condition ('New'), Brand.
- **Expected Result:** Product details page accurately reflects product information and stock metadata.

---

#### TC_PROD_002: Search Product with Valid Keyword
- **Scenario Ref:** `TS_PROD_03`, `TS_PROD_04`
- **Module:** Product Search
- **Priority:** High
- **Preconditions:** User on Products page.
- **Test Data:** Search query: `"Dress"`
- **Test Steps:**
  1. Navigate to `/products`.
  2. Enter keyword `"Dress"` into search input box.
  3. Click the magnifying glass search button.
  4. Verify 'SEARCHED PRODUCTS' title is visible.
  5. Verify all returned products contain the word "Dress" in their title.
- **Expected Result:** Search query filters catalog and displays all matching products.

---

#### TC_PROD_003: Search Product with Non-Existent Keyword
- **Scenario Ref:** `TS_PROD_05`
- **Module:** Product Search
- **Priority:** Medium
- **Preconditions:** User on Products page.
- **Test Data:** Search query: `"ZXQ987654321"`
- **Test Steps:**
  1. Navigate to `/products`.
  2. Enter `"ZXQ987654321"` into search bar and submit.
  3. Verify results area.
- **Expected Result:** No matching products are returned; empty catalog state or no product cards displayed without crashing.

---

#### TC_PROD_004: Filter Products by Category and Subcategory
- **Scenario Ref:** `TS_PROD_06`
- **Module:** Category Filter
- **Priority:** Medium
- **Preconditions:** User on Products page.
- **Test Data:** Category: `Women` -> Subcategory: `Dress`
- **Test Steps:**
  1. Locate left sidebar 'CATEGORY'.
  2. Click on 'WOMEN' accordion.
  3. Click on 'DRESS' subcategory link.
  4. Verify page title confirms 'WOMEN - DRESS PRODUCTS'.
  5. Verify listed products belong to Women's Dress category.
- **Expected Result:** Catalog filters to show exclusively Women's Dress items.

---

### Module 4: Cart Management (CART)

#### TC_CART_001: Add Products to Cart and Verify In Cart
- **Scenario Ref:** `TS_CART_01`, `TS_CART_02`
- **Module:** Shopping Cart
- **Priority:** High
- **Preconditions:** User on Products page.
- **Test Data:** Item 1: 'Blue Top', Item 2: 'Men Tshirt'
- **Test Steps:**
  1. Hover over first product and click 'Add to cart'.
  2. Verify modal pops up with 'Added!' confirmation.
  3. Click 'Continue Shopping'.
  4. Hover over second product and click 'Add to cart'.
  5. Click 'View Cart' link in modal.
  6. Verify both products are displayed in Cart table with Name, Price, Quantity (1), and Total Price.
- **Expected Result:** Both items are successfully added to the cart with correct individual and total prices.

#### TC_CART_002: Verify Product Quantity in Cart
- **Scenario Ref:** `TS_CART_03`
- **Module:** Shopping Cart
- **Priority:** High
- **Preconditions:** User on Product detail page for any product.
- **Test Data:** Quantity: `4`
- **Test Steps:**
  1. Open detail page of product ID 1.
  2. Locate quantity input element `#quantity`.
  3. Clear existing value `1` and type `4`.
  4. Click 'Add to cart' button.
  5. Click 'View Cart' in modal.
  6. Inspect quantity column for the item in Cart.
- **Expected Result:** Cart displays exact quantity of `4`, and total equals unit price multiplied by 4.

#### TC_CART_003: Remove Product from Cart
- **Scenario Ref:** `TS_CART_05`, `TS_CART_06`
- **Module:** Shopping Cart
- **Priority:** High
- **Preconditions:** Cart contains at least 1 item.
- **Test Data:** N/A
- **Test Steps:**
  1. Navigate to `/view_cart`.
  2. Locate the target item row.
  3. Click the 'X' (cart_quantity_delete) button.
  4. Observe the cart table.
- **Expected Result:** Item is removed from the table dynamically without page reload. If last item, 'Cart is empty!' is displayed.

---

### Module 5: Checkout & Order Placement (CHK)

#### TC_CHK_001: Proceed to Checkout as Guest User
- **Scenario Ref:** `TS_CHK_01`
- **Module:** Checkout
- **Priority:** High
- **Preconditions:** User is not logged in; has at least 1 item in cart.
- **Test Data:** N/A
- **Test Steps:**
  1. Navigate to Cart page.
  2. Click 'Proceed To Checkout' button.
  3. Verify 'Checkout' modal appears with text "Register / Login account to proceed on checkout.".
  4. Click 'Register / Login' link in modal.
- **Expected Result:** User is prompted to authenticate and redirected to `/login`.

#### TC_CHK_002: Complete End-to-End Order Placement
- **Scenario Ref:** `TS_CHK_02`, `TS_CHK_03`, `TS_CHK_04`, `TS_CHK_05`, `TS_CHK_06`, `TS_CHK_07`
- **Module:** Checkout & Payment
- **Priority:** Critical
- **Preconditions:** User is logged in with valid account; cart contains items.
- **Test Data:**
  - Order Comment: `Please deliver between 9 AM and 5 PM.`
  - Name on Card: `John Doe`
  - Card Number: `4111111111111234`
  - CVC: `311`
  - Expiry Month: `08`, Expiry Year: `2028`
- **Test Steps:**
  1. Navigate to Cart page and click 'Proceed To Checkout'.
  2. Verify 'Address Details' (Delivery & Billing) match registered profile.
  3. Verify 'Review Your Order' lists correct items and calculated total amount.
  4. Enter comment in description textarea.
  5. Click 'Place Order' button.
  6. Verify user is on Payment page (`/payment`).
  7. Fill Name on Card, Card Number, CVC, Expiration Month, and Year.
  8. Click 'Pay and Confirm Order' button.
  9. Verify success page displays message 'ORDER PLACED!' and 'Congratulations! Your order has been confirmed!'.
  10. Verify 'Download Invoice' button is present and clickable.
- **Expected Result:** Order is successfully submitted and confirmed with receipt/invoice accessible.

---

### Module 6: Additional Features (MISC)

#### TC_MISC_001: Contact Us Form Submission
- **Scenario Ref:** `TS_MISC_01`, `TS_MISC_02`
- **Module:** Contact Us
- **Priority:** Medium
- **Preconditions:** Home page loaded.
- **Test Data:** Name: `QA Lead`, Email: `qalead@test.com`, Subject: `General Query`, Message: `Testing the support system.`, File: sample text file.
- **Test Steps:**
  1. Click on 'Contact us' button in header.
  2. Verify 'GET IN TOUCH' header is visible.
  3. Enter Name, Email, Subject, and Message.
  4. Upload sample file.
  5. Click 'Submit' button.
  6. Accept JavaScript confirmation dialog ('Press OK to proceed').
  7. Verify success banner: `"Success! Your details have been submitted successfully."` is displayed.
- **Expected Result:** Contact form submits successfully and confirmation alert is handled.

#### TC_MISC_002: Verify Subscription in Footer
- **Scenario Ref:** `TS_MISC_03`
- **Module:** Subscription
- **Priority:** Low
- **Preconditions:** Any page loaded (e.g. Home).
- **Test Data:** Email: `subscriber@test.com`
- **Test Steps:**
  1. Scroll down to footer.
  2. Verify text 'SUBSCRIPTION'.
  3. Enter email address in subscription input.
  4. Click arrow submit button.
  5. Verify alert 'You have been successfully subscribed!' is visible.
- **Expected Result:** Newsletter subscription successfully registers.
