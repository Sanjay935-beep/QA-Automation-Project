import { Page, Locator } from '@playwright/test';

export class BasePage {
  readonly page: Page;
  readonly navHome: Locator;
  readonly navProducts: Locator;
  readonly navCart: Locator;
  readonly navSignupLogin: Locator;
  readonly navLogout: Locator;
  readonly navDeleteAccount: Locator;
  readonly navContactUs: Locator;
  readonly navLoggedInUser: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navHome = page.locator('header').getByRole('link', { name: ' Home' });
    this.navProducts = page.locator('header').getByRole('link', { name: ' Products' });
    this.navCart = page.locator('header').getByRole('link', { name: ' Cart' });
    this.navSignupLogin = page.locator('header').getByRole('link', { name: ' Signup / Login' });
    this.navLogout = page.locator('header').getByRole('link', { name: ' Logout' });
    this.navDeleteAccount = page.locator('header').getByRole('link', { name: ' Delete Account' });
    this.navContactUs = page.locator('header').getByRole('link', { name: ' Contact us' });
    this.navLoggedInUser = page.locator('header').locator('li:has-text("Logged in as")');
  }

  async blockDisruptiveAds(): Promise<void> {
    await this.page.route('**/*', (route) => {
      const url = route.request().url();
      if (
        url.includes('googleads') ||
        url.includes('doubleclick.net') ||
        url.includes('adservice') ||
        url.includes('googlesyndication')
      ) {
        return route.abort();
      }
      return route.continue();
    });
  }

  async navigate(path: string = '/'): Promise<void> {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async getLoggedInUsername(): Promise<string> {
    return (await this.navLoggedInUser.textContent()) || '';
  }
}
