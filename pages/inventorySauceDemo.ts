import {Page, expect, type Locator} from "@playwright/test";

export class InventoryPage {
    readonly page: Page;
    readonly productNameLocator: string = "//div[text()='Sauce Labs Backpack']";
    readonly productPriceLocator: string = ".inventory_item_price";
    readonly addToCartButtonLocator: string = "//button[text()='Add to cart']";
    readonly shoppingCartLocator: string = ".shopping_cart_link";

    constructor(page: Page) {
        this.page = page;
    }
    async getFirstProductName(): Promise<string> {
    const productName = await this.page.locator(this.productNameLocator).textContent();
    return productName?.trim() || '';
  }
    async validateAndPrintFirstProduct() {
    const productName = await this.getFirstProductName();
    console.log("First Product Name:", productName);
  }
  async getFirstProductPrice() {
    return await this.page.locator(this.productPriceLocator).first().textContent();
  }
  async getFourthProductPrice() {
    return await this.page.locator(this.productPriceLocator).nth(3).textContent();
  }
  async addTheFirstItemToTheCart() {
    await this.page.locator(this.addToCartButtonLocator).first().click();
  }
  async clickOnShoppingCart() {
    await this.page.locator(this.shoppingCartLocator).click();
  }
  async verifyAddToCartButtonAvailable() {
    await expect(
      this.page.locator(this.addToCartButtonLocator).first()
    ).toBeEnabled();
  }
}