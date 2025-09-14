import {Page} from '@playwright/test';

export class CasinoPage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async openNewGames() {
        const newGamesLocator = this.page.locator('div[title=\'New\'] p[class=\'horCatItemTitle\']');
        await newGamesLocator.scrollIntoViewIfNeeded();
        await newGamesLocator.click();
    }
}