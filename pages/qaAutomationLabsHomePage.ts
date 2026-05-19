import {Page, type Locator} from "@playwright/test";

export class QaAutomationLabsHomePage {
    readonly page: Page;
    readonly checkBoxLocator: string = "//div/a[@href='checkbox.php']";
    readonly radioButtonLocator: string = "//div/a[@href='radio-button.php']";
    readonly dropDownLocator: string = "//div/a[@href='dropdown.php']";
    readonly webTableLocator: string= "//div/a[@href='web-table.php']";
    //readonly webTableLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        //this.webTableLocator = page.getByRole("link", {name: "Web Table"});
    }

    async clickCheckBox() {
        await this.page.locator(this.checkBoxLocator).click();
    }
    async clickRadioButton() {
        await this.page.locator(this.radioButtonLocator).click();
    }
    async clickDropDown() {
        await this.page.locator(this.dropDownLocator).click();
    }
    async clickWebTable() {
        await this.page.locator(this.webTableLocator).click();
    }
}