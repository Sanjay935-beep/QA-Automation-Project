import { test, expect } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
import { HomePage } from '../pages/HomePage';
import { testUsers, generateRandomEmail } from '../fixtures/testData';

test.describe('Module 2: Authentication & Authorization', () => {
  let homePage: HomePage;
  let authPage: AuthPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    authPage = new AuthPage(page);
    await authPage.blockDisruptiveAds();
    await homePage.navigate('/');
    await homePage.navSignupLogin.click();
    await expect(authPage.loginHeader).toBeVisible();
  });

  test('TC_AUTH_001 & TC_AUTH_004: Valid login and subsequent logout', async () => {
    // Setup a verified active user first or use registered credentials
    const uniqueEmail = generateRandomEmail();
    const user = testUsers.validUser;

    await authPage.startSignup(user.name, uniqueEmail);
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
    await authPage.navLogout.click();

    // Now test valid login
    await expect(authPage.loginHeader).toBeVisible();
    await authPage.login(uniqueEmail, user.password);

    // Verify logged in
    await expect(authPage.navLoggedInUser).toBeVisible();
    await expect(authPage.navLoggedInUser).toContainText(user.name);

    // Test Logout
    await authPage.navLogout.click();
    await expect(authPage.loginHeader).toBeVisible();
  });

  test('TC_AUTH_002: Display error message on incorrect password', async () => {
    await authPage.login(testUsers.existingUser.email, 'CompletelyWrongPass123!');
    await expect(authPage.loginErrorMessage).toBeVisible();
    await expect(authPage.loginErrorMessage).toContainText('Your email or password is incorrect!');
  });

  test('TC_AUTH_003: Display error message on non-existent user login', async () => {
    await authPage.login(testUsers.invalidUser.email, testUsers.invalidUser.password);
    await expect(authPage.loginErrorMessage).toBeVisible();
    await expect(authPage.loginErrorMessage).toContainText('Your email or password is incorrect!');
  });
});
