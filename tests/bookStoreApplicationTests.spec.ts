import { expect, test } from '@playwright/test';
import { DemoqaHomePage } from '../pages/demoqaHomePage';
import { BaseClass } from '../utils/baseClass';
import { BookStoreApplicationPage } from '../pages/bookStoreApplication';

BaseClass.register(test);

let demoqaHomePage: DemoqaHomePage;
let bookStoreApplicationPage: BookStoreApplicationPage;

test.beforeEach(async ({ page }) => {
    demoqaHomePage = new DemoqaHomePage(page);
    bookStoreApplicationPage = new BookStoreApplicationPage(page);
    await demoqaHomePage.clickBookStoreApplication();
});

test("Verify the book title which author is Richard E. Silverman", async ({page}) => {
//await demoqaHomePage.clickBookStoreApplication();
const book = await bookStoreApplicationPage.getBookByAuthor("Richard E. Silverman");
await expect(book).toBe("Git Pocket Guide");
});

test("Verify the Author of the book named You Don't Know JS", async ({page}) => {
    //await demoqaHomePage.clickBookStoreApplication();
    const author = await bookStoreApplicationPage.getAuthorByBook("You Don't Know JS");
    await expect(author).toBe("Kyle Simpson");
});

test("Verify that the list of publishers contains O'Reilly Media and No Starch Press", async ({page}) => {
    //await demoqaHomePage.clickBookStoreApplication();
    const publishers = await bookStoreApplicationPage.getPublishers();
    await expect(publishers).toContain("O'Reilly Media");
    await expect(publishers).toContain("No Starch Press");
});