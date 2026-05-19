import { expect, test } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import testData from '../data/registerData.json';

for(const data of testData){
test(`Register and Validate new User - ${data.description}`, async ({page}) => {
const registerPage = new RegisterPage(page);
await page.goto("https://demoqa.com/register");
await registerPage.fillFirstName(data.firstName);
await registerPage.fillLastName(data.lastName);
await registerPage.filluserName(data.userName);
await registerPage.fillPassword(data.password);
await registerPage.clickRegisterButton();
//await registerPage.clickBackToLoginButton();
//await expect(page.locator(registerPage.registerCaptchaLocator),).toHaveText("Please verify reCaptcha to register!");
});
}