import { test, expect } from "@playwright/test";

test("Test 1", async ({page}) => {
    await page.getByText("Elements").click();
    await expect(page).toHaveTitle("demosite");

});

test("Test 2", async ({page}) => {
    await page.getByText("Forms").click();
    await page.locator("//span[text()='Practice Form']").click();
    const formHeader = page.locator("//h1[text()='Practice Form']");
    await expect(formHeader).toHaveText('Practice Form');
});


test.beforeEach("beforeEach hook", async ({page}) => {
    await page.goto("https://demoqa.com/");
});

test.afterEach("afterEach hook", async ({page}) => {
    await page.close();
});

//test.beforeAll("beforeAll hook", async () => {
    //console.log("This runs before all tests");
//});

//test.afterAll("afterAll hook", async () => {
    //console.log("This runs after all tests");
//});

