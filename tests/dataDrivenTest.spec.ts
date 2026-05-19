import { expect, test } from '@playwright/test';
import testData from '../data/textBoxData.json';


for(const data of testData){
    test(`Textbox input data driven test - ${data.description}`, async({page}) => {
        await page.goto("https://demoqa.com/text-box");
        await page.locator("#userName").fill(data.fullName);
        await page.locator("#userEmail").fill(data.userEmail);
        await page.locator("#currentAddress").fill(data.currentAddress);
        await page.locator("#permanentAddress").fill(data.permanentAddress);
        await page.getByRole("button", {name: "Submit", exact:true}).click();

        await expect(page.getByRole('paragraph').nth(0)).toHaveText(`Name:${data.fullName}`)
        await expect(page.getByRole('paragraph').nth(1)).toHaveText(`Email:${data.userEmail}`)
        await expect(page.getByRole('paragraph').nth(2)).toHaveText(`Current Address :${data.currentAddress}`)
        await expect(page.getByRole('paragraph').nth(3)).toHaveText(`Permananet Address :${data.permanentAddress}`)
    });
}