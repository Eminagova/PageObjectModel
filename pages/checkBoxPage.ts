import {Page} from "@playwright/test";

export class checkboxPage {
    readonly page: Page;
    readonly headerLocator: string = "//h1";

    constructor(page: Page) {
        this.page = page;
    }
}