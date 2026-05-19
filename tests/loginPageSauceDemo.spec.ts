import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/loginPageSauceDemo';
import { InventoryPage } from '../pages/inventorySauceDemo';
import testData from '../data/loginSauceDemoData.json';

for(const data of testData){
test("Login Test for Sauce Demo", async ({page}) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await page.goto("https://www.saucedemo.com/");
    await loginPage.fillUserName(data.userName);
    await loginPage.fillPassword(data.password);
    await loginPage.clickLoginButton();
    await inventoryPage.validateAndPrintFirstProduct();
});
}

for(const data of testData){
test("Validate the prices", async ({page}) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await page.goto("https://www.saucedemo.com/");
    await loginPage.fillUserName(data.userName);
    await loginPage.fillPassword(data.password);
    await loginPage.clickLoginButton();
    await inventoryPage.getFirstProductPrice();
    await inventoryPage.getFourthProductPrice();
    const firstProductPrice = await inventoryPage.getFirstProductPrice();
    const fourthProductPrice = await inventoryPage.getFourthProductPrice();
    await expect(firstProductPrice).not.toEqual(fourthProductPrice);
});
}