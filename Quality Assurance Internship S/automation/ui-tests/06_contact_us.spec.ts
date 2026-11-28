import { test, expect } from '@playwright/test';
import { ContactUsPage } from '../pages/ContactUsPage';
import { HomePage } from '../pages/HomePage';
import { contactFormData, generateRandomEmail } from '../fixtures/testData';
import * as path from 'path';
import * as fs from 'fs';

test.describe('Module 6: Contact Us & Marketing Features', () => {
  let contactPage: ContactUsPage;
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    contactPage = new ContactUsPage(page);
    homePage = new HomePage(page);
    await contactPage.blockDisruptiveAds();
  });

  test('TC_MISC_001: Submit Contact Us form with file upload and dialog confirmation', async () => {
    await contactPage.navigate('/contact_us');
    await expect(contactPage.getInTouchHeader).toBeVisible();

    // Create a temporary sample file for upload
    const dummyFilePath = path.join(__dirname, 'temp_upload.txt');
    fs.writeFileSync(dummyFilePath, 'Sample QA test file for file upload assertion.');

    await contactPage.fileUploadInput.setInputFiles(dummyFilePath);

    await contactPage.submitContactForm({
      name: contactFormData.name,
      email: contactFormData.email,
      subject: contactFormData.subject,
      message: contactFormData.message
    });

    // Verify success banner
    await expect(contactPage.successAlert).toBeVisible();
    await expect(contactPage.successAlert).toContainText('Success! Your details have been submitted successfully.');

    // Cleanup local temp file
    if (fs.existsSync(dummyFilePath)) {
      fs.unlinkSync(dummyFilePath);
    }
  });

  test('TC_MISC_002: Verify Newsletter Subscription in Footer', async () => {
    await homePage.navigate('/');
    await expect(homePage.subscriptionHeader).toBeVisible();

    const randomSubEmail = generateRandomEmail();
    await homePage.subscribeNewsletter(randomSubEmail);

    await expect(homePage.subscriptionSuccessAlert).toBeVisible();
    await expect(homePage.subscriptionSuccessAlert).toContainText('You have been successfully subscribed!');
  });
});
