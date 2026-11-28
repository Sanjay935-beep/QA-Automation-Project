import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly carouselSlider: Locator;
  readonly subscriptionHeader: Locator;
  readonly subscriptionEmailInput: Locator;
  readonly subscriptionSubmitButton: Locator;
  readonly subscriptionSuccessAlert: Locator;

  constructor(page: Page) {
    super(page);
    this.carouselSlider = page.locator('#slider-carousel');
    this.subscriptionHeader = page.locator('footer').getByRole('heading', { name: 'Subscription' });
    this.subscriptionEmailInput = page.locator('#susbscribe_email');
    this.subscriptionSubmitButton = page.locator('#subscribe');
    this.subscriptionSuccessAlert = page.locator('#success-subscribe');
  }

  async isCarouselVisible(): Promise<boolean> {
    return await this.carouselSlider.isVisible();
  }

  async subscribeNewsletter(email: string): Promise<void> {
    await this.subscriptionEmailInput.scrollIntoViewIfNeeded();
    await this.subscriptionEmailInput.fill(email);
    await this.subscriptionSubmitButton.click();
  }
}
