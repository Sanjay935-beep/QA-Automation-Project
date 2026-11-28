import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly allProductsHeader: Locator;
  readonly searchInput: Locator;
  readonly searchSubmitButton: Locator;
  readonly searchedProductsHeader: Locator;
  readonly productCards: Locator;

  // Single Product Detail Page
  readonly productName: Locator;
  readonly productCategory: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly productCondition: Locator;
  readonly productBrand: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;

  // Added To Cart Modal
  readonly addedModal: Locator;
  readonly continueShoppingButton: Locator;
  readonly viewCartModalLink: Locator;

  constructor(page: Page) {
    super(page);
    this.allProductsHeader = page.locator('.features_items h2:has-text("All Products")');
    this.searchInput = page.locator('#search_product');
    this.searchSubmitButton = page.locator('#submit_search');
    this.searchedProductsHeader = page.locator('.features_items h2:has-text("Searched Products")');
    this.productCards = page.locator('.features_items .col-sm-4');

    // Details page
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p:has-text("Category:")');
    this.productPrice = page.locator('.product-information span span');
    this.productAvailability = page.locator('.product-information p:has-text("Availability:")');
    this.productCondition = page.locator('.product-information p:has-text("Condition:")');
    this.productBrand = page.locator('.product-information p:has-text("Brand:")');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.locator('button.cart');

    // Modal
    this.addedModal = page.locator('#cartModal');
    this.continueShoppingButton = page.locator('#cartModal .btn-success:has-text("Continue Shopping")');
    this.viewCartModalLink = page.locator('#cartModal a[href="/view_cart"]');
  }

  async searchProduct(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchSubmitButton.click();
  }

  async addFirstProductToCart(): Promise<void> {
    const firstProductAddBtn = this.page.locator('.features_items .col-sm-4').first().locator('.add-to-cart').first();
    await firstProductAddBtn.scrollIntoViewIfNeeded();
    await firstProductAddBtn.click();
  }

  async viewFirstProductDetails(): Promise<void> {
    const firstViewProductBtn = this.page.locator('.features_items .choose a').first();
    await firstViewProductBtn.scrollIntoViewIfNeeded();
    await firstViewProductBtn.click();
  }
}
