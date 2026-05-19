import { expect, test } from '@playwright/test';
import { QaAutomationLabsHomePage } from '../pages/qaAutomationLabsHomePage';
import { WebTablePage } from '../pages/webTablePage';
import testData from '../data/webTables.json';

for(const data of testData){
test("Validate Country", async ({page}) => {
const qaAutomationLabsHomePage = new QaAutomationLabsHomePage(page);
const webTablePage = new WebTablePage(page);
await page.goto("https://testing.qaautomationlabs.com/");
await qaAutomationLabsHomePage.clickWebTable();
await webTablePage.filterByCountry(data.country);
const name = await webTablePage.getNameForCountry(data.country);
console.log(`Filtered country: ${data.country}`);
console.log(`Matching name: ${name}`);
expect(name).toBe("Rahul Sharma");
});
}

test("Get all Names from the Table", async ({page}) => {
const qaAutomationLabsHomePage = new QaAutomationLabsHomePage(page);
const webTablePage = new WebTablePage(page);
await page.goto("https://testing.qaautomationlabs.com/");
await qaAutomationLabsHomePage.clickWebTable();
const names = await webTablePage.getAllNames();
console.log(names.length);
console.log(`All names in the table: `);
for (const name of names) {
    console.log(name);
  }
});
