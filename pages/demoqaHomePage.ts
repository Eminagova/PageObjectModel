import {Page} from "@playwright/test";

export class DemoqaHomePage {
    readonly page: Page;
    readonly elementsLocator: string = "//h5[text()='Elements']";
    readonly formsLocator: string = "//h5[text()='Forms']";
    readonly bookStoreApplicationLocator: string = "//h5[text()='Book Store Application']";

    constructor(page: Page) {
        this.page = page;
    }
    
    clickElements() {
        this.page.locator(this.elementsLocator).click();
    }

    clickForms() {
        this.page.locator(this.formsLocator).click();
    }
    clickBookStoreApplication() {
        this.page.locator(this.bookStoreApplicationLocator).click();
    }
}