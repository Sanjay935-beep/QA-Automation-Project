import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  // Address & Review
  readonly addressDetailsSection: Locator;
  readonly deliveryAddress: Locator;
  readonly billingAddress: Locator;
  readonly orderItems: Locator;
  readonly commentTextarea: Locator;
  readonly placeOrderButton: Locator;

  // Payment Form
  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payAndConfirmButton: Locator;

  // Order Confirmation
  readonly orderPlacedHeader: Locator;
  readonly orderConfirmedMessage: Locator;
  readonly downloadInvoiceButton: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);

    // Checkout
    this.addressDetailsSection = page.locator('#address_delivery');
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.orderItems = page.locator('#cart_info');
    this.commentTextarea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.locator('a[href="/payment"]');

    // Payment
    this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('input[data-qa="card-number"]');
    this.cvcInput = page.locator('input[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
    this.payAndConfirmButton = page.locator('button[data-qa="pay-button"]');

    // Confirmation
    this.orderPlacedHeader = page.locator('h2[data-qa="order-placed"]');
    this.orderConfirmedMessage = page.locator('p:has-text("Congratulations! Your order has been confirmed!")');
    this.downloadInvoiceButton = page.locator('a.check_out:has-text("Download Invoice")');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async enterCommentAndPlaceOrder(comment: string): Promise<void> {
    await this.commentTextarea.fill(comment);
    await this.placeOrderButton.click();
  }

  async fillPaymentDetailsAndPay(payment: {
    nameOnCard: string;
    cardNumber: string;
    cvc: string;
    expiryMonth: string;
    expiryYear: string;
  }): Promise<void> {
    await this.nameOnCardInput.fill(payment.nameOnCard);
    await this.cardNumberInput.fill(payment.cardNumber);
    await this.cvcInput.fill(payment.cvc);
    await this.expiryMonthInput.fill(payment.expiryMonth);
    await this.expiryYearInput.fill(payment.expiryYear);
    await this.payAndConfirmButton.click();
  }
}
