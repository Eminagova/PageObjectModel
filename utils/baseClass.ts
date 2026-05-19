import { test as base } from "@playwright/test";

export class BaseClass {
    static register(test: typeof base): void {
        test.beforeEach(async ({ page }) => {
            await page.goto("https://demoqa.com/");
        });
        test.afterEach(async ({ page }) => {
            await page.close();
        });
    }
}