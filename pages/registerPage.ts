import {Page, Locator} from "@playwright/test";
import testData from '../data/registerData.json';

export class RegisterPage {
    readonly page: Page;
    //readonly firstNameLocator: Locator;
    readonly firstNameLocator: string = "#firstname";
    readonly lastNameLocator: string = "#lastname";
    readonly userNameLocator: string = "#userName";
    readonly passwordLocator: string = "#password";
    readonly registerButtonLocator: string = "#register";
    readonly backToLoginButtonLocator: string = "#gotologin";
    readonly loginButtonLocator: string = "#login";
    readonly registerCaptchaLocator: string = "//p[text()='Please verify reCaptcha to register!']";

    constructor(page: Page) {
        this.page = page;
        //this.firstNameLocator = page.getByPlaceholder("First Name");
    }
    
    async fillFirstName(firstName: string) {
        await this.page.locator(this.firstNameLocator).fill(firstName);
    }
    async fillLastName(lastName: string) {
        await this.page.locator(this.lastNameLocator).fill(lastName);
    }
    async filluserName(userName: string) {
        await this.page.locator(this.userNameLocator).fill(userName);
    }
    async fillPassword(password: string) {
        await this.page.locator(this.passwordLocator).fill(password);
    }
    async clickRegisterButton() {
        await this.page.locator(this.registerButtonLocator).click();
    }
    async clickBackToLoginButton() {
        await this.page.locator(this.backToLoginButtonLocator).click();
    }
}