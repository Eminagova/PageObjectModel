import {Page, expect, type Locator} from "@playwright/test";

export class ShoppingCartPage {
    readonly page: Page;
    readonly shoppingCartItemLocator: string = ".cart_item";
    readonly removeButtonLocator: string = "//button[text()='Remove']";
    readonly continueShoppingButtonLocator: string = "//button[text()='Continue Shopping']";
    
    constructor(page: Page) {
        this.page = page;
    }
    async verifyTheProductInCart() {
    await expect(
      this.page.locator(this.shoppingCartItemLocator)
    ).toBeVisible();
  }
    async removeItemFromCart() {
    await this.page.locator(this.removeButtonLocator).click();
    }
    async clickContinueShopping() {
    await this.page.locator(this.continueShoppingButtonLocator).click();
  }
}