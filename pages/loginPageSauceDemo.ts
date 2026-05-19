import {Page, Expect, type Locator} from "@playwright/test";

export class LoginPage {
    readonly page: Page;
    readonly userNameLocator: string = "#user-name";
    readonly passwordLocator: string = "#password";
    readonly loginButtonLocator: string = "#login-button";


    constructor(page: Page) {
        this.page = page;
    }
    async fillUserName(userName: string) {
        await this.page.locator(this.userNameLocator).fill(userName);
    }
    async fillPassword(password: string) {
        await this.page.locator(this.passwordLocator).fill(password);
    }
    async clickLoginButton() {
        await this.page.locator(this.loginButtonLocator).click();
    }
    
}
