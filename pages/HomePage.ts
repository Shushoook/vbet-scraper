import {Page} from '@playwright/test';

export class HomePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('http://m.vbet.am/en/', {waitUntil: 'networkidle'});
    }

    async openCasino() {
        const casinoLocator = this.page.locator('a[aria-label="Casino"] img.product-banner-img-bc');
        await casinoLocator.scrollIntoViewIfNeeded();
        await casinoLocator.click();
    }
}
