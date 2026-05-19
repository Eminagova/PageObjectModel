import {Page, Expect, type Locator} from "@playwright/test";

export class WebTablePage {
    readonly page: Page;
    readonly searchBoxLocator: string = "input[placeholder='Search...']";
    //readonly columnLocator: string = "table tbody tr td:nth-child(1)";
    readonly columnLocator: Locator;


    constructor(page: Page) {
        this.page = page;
        this.columnLocator = page.locator("table tbody tr td:nth-child(2)");
    }
    async filterByCountry(country: string) {
        await this.page.locator(this.searchBoxLocator).fill(country);
    }
    rowByCountry(country: string): Locator {
        return this.page.getByRole("row", {name: country});
    }
    async getNameForCountry(country: string): Promise<string> {
        return(
            (
                await this.page.locator("//tr[td[contains(text(), '" + country + "')]]/td[2]").textContent()
            )?.trim() ?? ""
        );
    }
    async getAllNames(): Promise<string[]> {
        await this.page.locator("table#dataTable").waitFor({state: "visible"});
        return await this.columnLocator.allTextContents();
    }

}