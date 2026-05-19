import { expect, test } from '@playwright/test';
import { QaAutomationLabsHomePage } from '../pages/qaAutomationLabsHomePage';
import { checkboxPage } from '../pages/checkBoxPage';

test("Test 1", async ({page}) => {
const qaAutomationLabsHomePage = new QaAutomationLabsHomePage(page);
await page.goto("https://testing.qaautomationlabs.com/");
await expect(page.locator(qaAutomationLabsHomePage.checkBoxLocator),).toHaveText("CheckBox");
await qaAutomationLabsHomePage.clickCheckBox();
await expect(page.locator("//h1")).toHaveText("Checkbox Demo");
});