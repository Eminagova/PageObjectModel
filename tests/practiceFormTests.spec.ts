import { expect, test } from '@playwright/test';
import { DemoqaHomePage } from '../pages/demoqaHomePage';
import { FormsPage } from '../pages/formsPage';
import { PracticeFormPage } from '../pages/practiceFormPage';
import { BaseClass } from '../utils/baseClass';
import testData from '../data/practiceFormData.json';

BaseClass.register(test);

for(const data of testData){
test("Fill and Validate the Labels in the Text Box Page", async ({page}) => {
const demoqaHomePage = new DemoqaHomePage(page);
const practiceFormPage = new PracticeFormPage(page);
const formsPage = new FormsPage(page);
await demoqaHomePage.clickForms();
await formsPage.clickPracticeForm();
await practiceFormPage.fillStudentFirstName(data.studentFirstName);
await practiceFormPage.fillStudentLastName(data.studentLastName);
await practiceFormPage.fillStudentEmail(data.studentEmail);
await practiceFormPage.chooseGender();
await practiceFormPage.fillStudenMobileNumber(data.studentMobileNumber);
await practiceFormPage.fillStudentSubject(data.studentSubject);
await page.locator(".subjects-auto-complete__option ").first().click();
await practiceFormPage.chooseHobbies();
await practiceFormPage.fillStudentCurrentAddress(data.studentCurrentAddress);
await practiceFormPage.clickOnState();
await practiceFormPage.chooseState();
await practiceFormPage.clickOnCity();
await practiceFormPage.chooseCity();
await practiceFormPage.clickOnSubmitButton();
const submittingForm = page.locator(".modal-content");
await expect(submittingForm).toBeVisible();
await expect(submittingForm).toContainText(`${data.studentFirstName} ${data.studentLastName}`);
await expect(submittingForm).toContainText(`${data.studentEmail}`);
await expect(submittingForm).toContainText(`${data.studentGender}`);
await expect(submittingForm).toContainText(`${data.studentMobileNumber}`);
await expect(submittingForm).toContainText(`${data.studentSubject}`);
await expect(submittingForm).toContainText(`${data.studentHobbies}`);
await expect(submittingForm).toContainText(`${data.studentCurrentAddress}`);
await expect(submittingForm).toContainText(`${data.studentState}`);
await expect(submittingForm).toContainText(`${data.studentCity}`);
});
}
