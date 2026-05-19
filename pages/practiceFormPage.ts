import {Page} from "@playwright/test";

export class PracticeFormPage {
    readonly page: Page;
    readonly practiceFormheaderLocator: string = "//h1[text()='Practice Form']";
    readonly studentFirstNameLocator: string = "#firstName";
    readonly studentLastNameLocator: string = "#lastName";
    readonly studentEmailLocator: string = "#userEmail";
    readonly genderLocator:string = '#gender-radio-1';
    readonly mobileNumberLocator: string = "#userNumber";
    readonly subjectsInputLocator: string = "#subjectsInput";
    readonly hobbiesLocator: string = "#hobbies-checkbox-3";
    readonly studentCurrentAddressLocator: string = "#currentAddress";
    readonly studentStateLocator: string = "#state";
    readonly selectStateLocator: string = "//div[text()='NCR']";
    readonly studentCityLocator: string = "#city";
    readonly selectCityLocator: string = "//div[text()='Delhi']";
    readonly submitButtonLocator: string = "#submit";

    constructor(page: Page) {
        this.page = page;
    }
    async fillStudentFirstName(studentFirstName: string) {
        await this.page.locator(this.studentFirstNameLocator).fill(studentFirstName);
    }
    async fillStudentLastName(studentLastName: string) {
        await this.page.locator(this.studentLastNameLocator).fill(studentLastName);
    }
    async fillStudentEmail(studentEmail: string) {
        await this.page.locator(this.studentEmailLocator).fill(studentEmail);
    }
    async chooseGender() {
        await this.page.locator(this.genderLocator).click();
    }
    async fillStudenMobileNumber(studentMobileNumber: string) {
        await this.page.locator(this.mobileNumberLocator).fill(studentMobileNumber);
    }
    async fillStudentSubject(studentSubject: string) {
        await this.page.locator(this.subjectsInputLocator).fill(studentSubject);
    }
    async chooseHobbies() {
        await this.page.locator(this.hobbiesLocator).check();
    }
    async fillStudentCurrentAddress(studentCurrentAddress: string) {
        await this.page.locator(this.studentCurrentAddressLocator).fill(studentCurrentAddress);
    }
    async clickOnState() {
        await this.page.locator(this.studentStateLocator).click();
    }
    async chooseState() {
        await this.page.locator(this.selectStateLocator).click();
    }
    async clickOnCity() {
        await this.page.locator(this.studentCityLocator).click();
    }
    async chooseCity() {
        await this.page.locator(this.selectCityLocator).click();
    }
    async clickOnSubmitButton() {
        await this.page.locator(this.submitButtonLocator).click();
    }
}