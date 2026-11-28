# Formal Defect / Bug Reports: Automation Exercise Application

**Document ID:** BR-AE-2026-V1.0  
**Project Name:** Software QA & Test Automation Final Project  
**Target Application:** Automation Exercise (https://automationexercise.com/)  
**Environment:** Chrome 131.0.6778.86 (Official Build) (64-bit), Windows 11  
**Created By:** QA Engineering Team  
**Review Status:** Baselined  

---

## Defect Summary Overview
| Bug ID | Title | Module | Severity | Priority | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-AE-001** | Overlay Ad / iframe obstructs 'Add to Cart' button click intermittently | UI / Ads | Medium | High | Open |
| **BUG-AE-002** | Cart item quantity accepts negative numerical values via direct input editing | Cart Management | Medium | Medium | Open |
| **BUG-AE-003** | Product search returns empty results when search keyword contains leading/trailing whitespace | Product Search | Low | Medium | Open |
| **BUG-AE-004** | Invoice download file served with plain text extension instead of structured PDF | Checkout / Invoice | Low | Low | Open |

---

## Detailed Bug Reports

### BUG-AE-001: Overlay Ad / iframe obstructs 'Add to Cart' button click intermittently
- **Defect ID:** BUG-AE-001
- **Associated Test Case:** TC_CART_001
- **Module:** UI / Ads Integration
- **Severity:** Medium (Functional impairment on interaction)
- **Priority:** High
- **Environment:** Windows 11, Google Chrome Latest, 1920x1080 resolution
- **Preconditions:** User navigated to `https://automationexercise.com/products`.
- **Steps to Reproduce:**
  1. Navigate to `/products` page.
  2. Scroll down to product card #2 or #3.
  3. Hover over the product card to display the hover overlay.
  4. Attempt to click 'Add to cart'.
- **Expected Result:** The button click registers cleanly; the modal dialog `"Added! Your product has been added to cart."` is triggered.
- **Actual Result:** A third-party Google syndication advertisement iframe intercepts the mouse click pointer events, requiring user to click an ad close icon or trigger an external viewport scroll before the button can be clicked.
- **Root Cause Analysis:** Google AdSense overlays lack proper `pointer-events: none` containment and dynamic z-index hierarchy against the primary shopping container.
- **Evidence / Workaround:** Automation framework resolves this by routing/blocking `*doubleclick.net*` and `*googleads*` script requests during automated execution.

---

### BUG-AE-002: Cart item quantity accepts negative numerical values via direct input editing
- **Defect ID:** BUG-AE-002
- **Associated Test Case:** TC_CART_002
- **Module:** Shopping Cart / Product Detail
- **Severity:** Medium
- **Priority:** Medium
- **Environment:** Windows 11, Google Chrome & Firefox
- **Preconditions:** User on product details page `https://automationexercise.com/product_details/1`.
- **Steps to Reproduce:**
  1. Open `/product_details/1`.
  2. Focus on `#quantity` input field.
  3. Manually delete the value and type `-3` or `0`.
  4. Click 'Add to cart' button.
  5. Click 'View Cart'.
- **Expected Result:** The input should have HTML5 attribute `min="1"` with client-side and server-side validation rejecting non-positive integer values and defaulting to `1`.
- **Actual Result:** The system accepts `-3` into the input, adding an invalid line item or causing distorted line-total calculations in the shopping cart table.
- **Recommended Fix:** Implement HTML5 `min="1"` on `<input type="number" name="quantity">` and enforce positive integer validation on JavaScript submit handler.

---

### BUG-AE-003: Product search returns empty results when search keyword contains leading/trailing whitespace
- **Defect ID:** BUG-AE-003
- **Associated Test Case:** TC_PROD_002
- **Module:** Product Search
- **Severity:** Low
- **Priority:** Medium
- **Environment:** Windows 11, All Browsers
- **Preconditions:** User on `/products` page.
- **Steps to Reproduce:**
  1. Navigate to `/products`.
  2. In the search box, enter `"  dress  "` (with two leading and two trailing spaces).
  3. Click the search button.
- **Expected Result:** The search query should be automatically trimmed (`keyword.trim()`) to `"dress"`, returning all dress products.
- **Actual Result:** The query searches for literal exact string with spaces, returning 0 search results.
- **Recommended Fix:** Sanitize and trim the query parameter string before executing database or catalog search filter.

---

### BUG-AE-004: Invoice download file served with plain text extension instead of structured PDF
- **Defect ID:** BUG-AE-004
- **Associated Test Case:** TC_CHK_002
- **Module:** Checkout & Order Processing
- **Severity:** Low
- **Priority:** Low
- **Environment:** Windows 11, Chrome / Edge
- **Preconditions:** Completed checkout flow and reached `/payment_done`.
- **Steps to Reproduce:**
  1. Reach payment confirmation page after submitting valid mock card details.
  2. Click the 'Download Invoice' button.
  3. Inspect the downloaded file in the browser downloads tray.
- **Expected Result:** A standard `.pdf` document with proper MIME type `application/pdf` is delivered.
- **Actual Result:** The downloaded file is a plaintext file formatted with order details (`invoice.txt`) rather than a compiled PDF document.
- **Recommended Fix:** Implement a server-side PDF generator library (e.g. PDFKit, Puppeteer PDF) to output a formatted `.pdf` receipt.
