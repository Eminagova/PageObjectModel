import { expect, test } from '@playwright/test';
import { DemoqaHomePage } from '../pages/demoqaHomePage';
import { ElementsPage } from '../pages/elementsPage';
import { TextBoxPage } from '../pages/textBoxPage';
import { FormsPage } from '../pages/formsPage';
import { PracticeFormPage } from '../pages/practiceFormPage';
import { BaseClass } from '../utils/baseClass';

BaseClass.register(test);

test("Valiate the Labels in the Text Box Page", async ({page}) => {
const demoqaHomePage = new DemoqaHomePage(page);
const elementsPage = new ElementsPage(page);
const textBoxPage = new TextBoxPage(page);
await demoqaHomePage.clickElements();
await expect(page).toHaveTitle("demosite");
await elementsPage.clickTextBox();
await expect(page.locator(textBoxPage.fullNameLabelLocator)).toHaveText("Full Name");
await expect(page.locator(textBoxPage.emailLabelLocator)).toHaveText("Email");
await expect(page.locator(textBoxPage.currentAddressLabelLocator)).toHaveText("Current Address");
await expect(page.locator(textBoxPage.permanentAddressLabelLocator)).toHaveText("Permanent Address");

});

test("Validate the Page Header on Practice Form Page", async ({page}) => {
    const demoqaHomePage = new DemoqaHomePage(page);
    const formsPage = new FormsPage(page);
    const practiceFormPage = new PracticeFormPage(page);
    await demoqaHomePage.clickForms();
    await formsPage.clickPracticeForm();
    await expect(page.locator(practiceFormPage.practiceFormheaderLocator)).toHaveText("Practice Form");
});

/*
test.beforeEach("beforeEach hook", async ({page}) => {
    await page.goto("https://demoqa.com/");
});

test.afterEach("afterEach hook", async ({page}) => {
    await page.close();
});
*/