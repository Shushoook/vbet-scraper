The script will:

Open http://m.vbet.am/en/

Navigate to the Casino page

Open the "New Games" category

Scroll until all games are loaded

Scrape games (title, image, link)

Keep only the last 100 games in the DOM

Save scraped games to games.json

The test also asserts that at least 1 game was found.



You can use those commands to run the test
npx playwright test --headed
npx playwright test tests/scrapeNewGames.spec.ts

Make sure you have Node.js installed (v18+ recommended).
npm install
npx playwright install
