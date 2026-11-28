import { test, expect } from '@playwright/test';
import { AuthPage } from '../pages/AuthPage';
import { HomePage } from '../pages/HomePage';
import { testUsers, generateRandomEmail } from '../fixtures/testData';

test.describe('Module 1: User Registration & Lifecycle', () => {
  let homePage: HomePage;
  let authPage: AuthPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    authPage = new AuthPage(page);
    await authPage.blockDisruptiveAds();
    await homePage.navigate('/');
  });

  test('TC_REG_001: Register user successfully and delete account', async () => {
    // 1. Navigate to Signup / Login
    await homePage.navSignupLogin.click();
    await expect(authPage.signupHeader).toBeVisible();

    // 2. Start signup with dynamic email
    const uniqueEmail = generateRandomEmail();
    const user = testUsers.validUser;
    await authPage.startSignup(user.name, uniqueEmail);

    // 3. Fill detailed information
    await expect(authPage.enterAccountInfoHeader).toBeVisible();
    await authPage.fillDetailedRegistration({
      password: user.password,
      day: user.day,
      month: user.month,
      year: user.year,
      firstName: user.firstName,
      lastName: user.lastName,
      company: user.company,
      address1: user.address1,
      address2: user.address2,
      country: user.country,
      state: user.state,
      city: user.city,
      zipcode: user.zipcode,
      mobileNumber: user.mobileNumber
    });

    // 4. Verify account created
    await expect(authPage.accountCreatedHeader).toBeVisible();
    await authPage.continueButton.click();

    // 5. Verify user logged in
    await expect(authPage.navLoggedInUser).toBeVisible();
    await expect(authPage.navLoggedInUser).toContainText(user.name);

    // 6. Delete account lifecycle cleanup
    await authPage.navDeleteAccount.click();
    await expect(authPage.accountDeletedHeader).toBeVisible();
    await authPage.continueButton.click();
  });

  test('TC_REG_002: Verify error message when registering with existing email', async ({ request }) => {
    // 1. Pre-register a user via API so the email is guaranteed to exist in the database
    const duplicateEmail = generateRandomEmail();
    await request.post('https://automationexercise.com/api/createAccount', {
      form: {
        name: 'Existing User',
        email: duplicateEmail,
        password: 'Password123!',
        title: 'Mr',
        birth_date: '10',
        birth_month: '5',
        birth_year: '1990',
        firstname: 'Existing',
        lastname: 'Tester',
        company: 'QA Corp',
        address1: '123 Test Street',
        address2: 'Apt 1',
        country: 'United States',
        zipcode: '90001',
        state: 'California',
        city: 'Los Angeles',
        mobile_number: '1234567890'
      }
    });

    // 2. Attempt to sign up with the identical email on the UI
    await homePage.navSignupLogin.click();
    await expect(authPage.signupHeader).toBeVisible();
    await authPage.startSignup('Duplicate User', duplicateEmail);

    // 3. Verify duplicate email error banner
    await expect(authPage.signupErrorMessage).toBeVisible();
    await expect(authPage.signupErrorMessage).toHaveText('Email Address already exist!');
  });
});
