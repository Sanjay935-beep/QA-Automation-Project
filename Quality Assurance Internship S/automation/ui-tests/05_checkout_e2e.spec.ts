import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { testUsers, paymentData, generateRandomEmail } from '../fixtures/testData';

test.describe('Module 5: Checkout & Order Placement (E2E)', () => {
  let homePage: HomePage;
  let authPage: AuthPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    authPage = new AuthPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await homePage.blockDisruptiveAds();
  });

  test('TC_CHK_001: Guest user checkout prompts register/login modal', async () => {
    await productsPage.navigate('/products');
    await productsPage.addFirstProductToCart();
    await expect(productsPage.addedModal).toBeVisible();
    await productsPage.viewCartModalLink.click();

    await expect(cartPage.cartTable).toBeVisible();
    await cartPage.proceedToCheckout();
    await expect(cartPage.checkoutModal).toBeVisible();
    await expect(cartPage.modalRegisterLoginLink).toBeVisible();
  });

  test('TC_CHK_002: Complete End-to-End Order Placement and Payment Confirmation', async () => {
    // 1. Register new user session
    await homePage.navigate('/');
    await homePage.navSignupLogin.click();
    const user = testUsers.validUser;
    const dynamicEmail = generateRandomEmail();

    await authPage.startSignup(user.name, dynamicEmail);
    await authPage.fillDetailedRegistration({
      password: user.password,
      firstName: user.firstName,
      lastName: user.lastName,
      address1: user.address1,
      country: user.country,
      state: user.state,
      city: user.city,
      zipcode: user.zipcode,
      mobileNumber: user.mobileNumber
    });
    await authPage.continueButton.click();
    await expect(authPage.navLoggedInUser).toBeVisible();

    // 2. Add product to cart
    await productsPage.navigate('/products');
    await productsPage.addFirstProductToCart();
    await productsPage.viewCartModalLink.click();

    // 3. Proceed to checkout
    await cartPage.proceedToCheckout();

    // 4. Verify Address & Order summary
    await expect(checkoutPage.deliveryAddress).toBeVisible();
    await expect(checkoutPage.deliveryAddress).toContainText(user.address1);

    // 5. Enter comment and proceed to Payment
    await checkoutPage.enterCommentAndPlaceOrder('Automated Playwright regression test order.');

    // 6. Fill mock payment details
    await expect(checkoutPage.payAndConfirmButton).toBeVisible();
    await checkoutPage.fillPaymentDetailsAndPay(paymentData);

    // 7. Verify Order Confirmation and Invoice button
    await expect(checkoutPage.orderPlacedHeader).toBeVisible();
    await expect(checkoutPage.orderConfirmedMessage).toBeVisible();
    await expect(checkoutPage.downloadInvoiceButton).toBeVisible();

    // 8. Cleanup account
    await checkoutPage.navDeleteAccount.click();
    await expect(authPage.accountDeletedHeader).toBeVisible();
  });
});
