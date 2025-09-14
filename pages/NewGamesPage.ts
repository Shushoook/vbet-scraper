import {Page} from '@playwright/test';

export class NewGamesPage {
    readonly page: Page;
    readonly gameSelector = 'article, li, div img';

    constructor(page: Page) {
        this.page = page;
    }

    async scrollUntilAllGamesLoaded(maxRetries = 5) {
        let prevCount = 0;
        let retries = 0;

        while (retries < maxRetries) {
            const locator = this.page.locator(this.gameSelector);
            const newCount = await locator.count();

            if (newCount > prevCount) {
                prevCount = newCount;
                retries = 0;
            } else {
                retries++;
            }

            if (prevCount > 0) {
                const lastElement = locator.nth(prevCount - 1);
                await lastElement.scrollIntoViewIfNeeded();

                await this.page.waitForResponse(
                    (resp) => resp.url().includes('/games') && resp.status() === 200,
                    {timeout: 2000}
                ).catch(() => {
                });
            }
        }

        return prevCount;
    }

    async getGames() {
        return this.page.evaluate((sel) =>
                Array.from(document.querySelectorAll(sel)).map((el) => ({
                    title:
                        el.querySelector('img')?.alt ||
                        el.querySelector('.title')?.textContent?.trim() ||
                        el.textContent?.trim()?.slice(0, 50),
                    img: el.querySelector('img')?.src,
                    link: el.querySelector('a')?.href,
                }))
            , this.gameSelector);
    }

    async keepLast100() {
        return this.page.evaluate((sel) => {
            const nodes = Array.from(document.querySelectorAll(sel));
            const parent = nodes[0]?.parentElement;
            if (!parent) return 0;
            while (parent.children.length > 100) parent.removeChild(parent.firstElementChild!);
            return parent.children.length;
        }, this.gameSelector);
    }
}
