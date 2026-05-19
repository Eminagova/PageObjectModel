import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/loginPageSauceDemo';
import { InventoryPage } from '../pages/inventorySauceDemo';
import { ShoppingCartPage } from '../pages/shoppingCartSauceDemo';
import testData from '../data/loginSauceDemoData.json';

for(const data of testData){
test("Verify Add to cart button functionality", async ({page}) => {
    const loginPage = new LoginPage(page);  
    const inventoryPage = new InventoryPage(page);
    const shoppingCartPage = new ShoppingCartPage(page);
    await page.goto("https://www.saucedemo.com/");
    await loginPage.fillUserName(data.userName);
    await loginPage.fillPassword(data.password);
    await loginPage.clickLoginButton();
    await inventoryPage.addTheFirstItemToTheCart();
    await inventoryPage.clickOnShoppingCart();
    await shoppingCartPage.verifyTheProductInCart();
    await shoppingCartPage.removeItemFromCart();
    await shoppingCartPage.clickContinueShopping();
    await inventoryPage.verifyAddToCartButtonAvailable();
});
}