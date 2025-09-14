import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CasinoPage } from '../pages/CasinoPage';
import { NewGamesPage } from '../pages/NewGamesPage';
import fs from 'fs';

test('scrape new games with POM', async ({ page }) => {
    const home = new HomePage(page);
    const casino = new CasinoPage(page);
    const newGames = new NewGamesPage(page);

    await home.goto();
    await home.openCasino();
    await casino.openNewGames();

    const total = await newGames.scrollUntilAllGamesLoaded();
    console.log(`Found ${total} games`);

    const games = await newGames.getGames();
    console.log('Scraped:', games.length);

    const kept = await newGames.keepLast100();
    console.log(`Kept last ${kept} games in DOM`);

    fs.writeFileSync('games.json', JSON.stringify(games, null, 2));
    expect(games.length).toBeGreaterThan(0);
});
