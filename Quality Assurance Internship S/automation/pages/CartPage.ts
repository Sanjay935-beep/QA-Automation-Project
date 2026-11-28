import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartTable: Locator;
  readonly cartItems: Locator;
  readonly proceedToCheckoutButton: Locator;
  readonly checkoutModal: Locator;
  readonly modalRegisterLoginLink: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.cartTable = page.locator('#cart_info_table');
    this.cartItems = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutButton = page.locator('.btn:has-text("Proceed To Checkout")');
    this.checkoutModal = page.locator('#checkoutModal');
    this.modalRegisterLoginLink = page.locator('#checkoutModal a[href="/login"]');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  async getItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  async removeFirstItem(): Promise<void> {
    const firstDeleteBtn = this.page.locator('.cart_quantity_delete').first();
    await firstDeleteBtn.click();
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}
