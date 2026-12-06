# and-games-studio.github.io

The And Games studio page, at the root of `https://and-games-studio.github.io/`: the list of the studio's games, each linking to its own site in its own repository (`And-Games-Studio/<game>`, such as [Split It!](https://and-games-studio.github.io/splitit/) and [ReVive](https://and-games-studio.github.io/revive/) and [You Are Always Few](https://and-games-studio.github.io/youarealwaysfew/)), and `app-ads.txt`, the ad sellers authorised for all the studio's apps, which Google AdMob reads at the root of the developer website listed on the stores. Neutral on purpose: each game's site has the game's look. The studio's own colour is one yellow (`--accent` in `style.css`); the headings are in Space Grotesk (`fonts/`, OFL), the text in the phone's own font. Plain HTML, CSS and one small script (`site.js`), no build.

## The games, by stage

`index.html` keeps the games on three shelves, by how far along they are:

- **Out now:** a large `<article class="featured">` with the game's store buttons (`<a class="store" href="…">`).
- **Coming soon:** an `<a class="card">` in the "Coming soon" grid while the game is in closed test, with "Closed test" and its platforms (`<ul class="platforms">`), and its icon in "Testing now" in the Playtest box.
- **In development:** an `<a class="card row">` in the "In development" grid, icon only.

Every game carries three attributes, which the filters and the numbers at the top read:

- `data-stage`: `out`, `soon` or `dev`;
- `data-cat`: `action`, `strategy`, `puzzle` or `cozy` (the genre filter);
- `data-plat`: its platforms, among `android ios steam`, separated by spaces (the platform filter).

The numbers at the top ("Out now", "In closed test", "In development") count the games by `data-stage` in `site.js`; the numbers written in the page are for a browser without JavaScript, so set them right too. The wall of icons beside them is decoration: up to ten icons around the studio's mark.

## Adding a game

Copy a card of the shelf it belongs to, with its icon in `images/<game>.png` (256 × 256) and its art from the store's feature graphic in `images/<game>-art.webp` (1024 × 500). A platform the game is not planned for has no chip: a platform on the page is a public promise. When the game moves on (into closed test, out on a store), its card moves to the next shelf, and the numbers at the top change with it. When a game comes out on a store, its card becomes a `featured` article with the store's link, and it leaves "Testing now".

This folder is shared by every session: pull right before you touch `index.html`, and commit only your own card (see `GUIDA-PUBBLICAZIONE.md`, section 2).
