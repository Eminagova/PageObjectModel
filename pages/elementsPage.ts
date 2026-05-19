import {Page} from "@playwright/test";

export class ElementsPage {
    readonly page: Page;
    readonly textBoxLocator: string = "//span[text()='Text Box']";

    constructor(page: Page) {
        this.page = page;
    }

    clickTextBox() {
        this.page.locator(this.textBoxLocator).click();
    }

}