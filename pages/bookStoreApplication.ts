import { Page, Locator } from "@playwright/test";

export class BookStoreApplicationPage {
  readonly page: Page;
  readonly rowsLocator: string = "tbody tr";

  constructor(page: Page) {
    this.page = page;
  }

  async getBookByAuthor(author: string) {
    const row = this.page.locator(this.rowsLocator, {
      hasText: author,
    });

    return await row.locator("td:nth-child(2)").textContent();
  }

  async getAuthorByBook(book: string) {
    const row = this.page.locator(this.rowsLocator, {
      hasText: book,
    });

    return await row.locator("td:nth-child(3)").textContent();
  }

  async getPublishers() { 
    await this.page.locator('tbody').waitFor({state: "visible"});
    return await this.page.locator('tr td:nth-child(4)').allTextContents();
  }
}