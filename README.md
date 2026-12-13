# japan-angya-map

[![License: MIT](https://img.shields.io/badge/License-MIT-f5a9c7.svg)](./LICENSE)
[![Zero Build](https://img.shields.io/badge/Build-Zero%20Build%20%2F%20No%20npm-9ec5f8.svg)](#quick-start)
[![GitHub Pages Ready](https://img.shields.io/badge/Deploy-GitHub%20Pages-f6c758.svg)](#quick-start)

A lightweight, **zero-build, zero-npm-dependency**, data-driven **47-Prefecture Japan Travel & Nationwide Angya (全国行脚) Map** template. Edit a single file (`data.js`) and deploy straight to GitHub Pages (works out of the box on both root domains and `/<repo>/` subpaths).

![japan-angya-map preview](./assets/preview.png)

- **Live Demo:** [saigyouji.me/travel.html](https://saigyouji.me/travel.html)

## Features

- **Interactive 47-Prefecture SVG Map** — Hover tooltips, gold cleared highlights, and click-to-inspect detail panel.
- **Regional Progress Bars** — Automatic completion counters for all 6 regions (Hokkaido & Tohoku, Kanto, Chubu & Hokuriku, Kansai, Chugoku & Shikoku, Kyushu & Okinawa).
- **Trilingual UI (`EN` / `中文` / `日本語`)** — Built-in language switcher plus `?lang=en|zh|ja` direct URL support.
- **Dark & Light Themes** — Glassmorphism cards with customizable CSS variables in `styles.css`.
- **Path2D PNG Share Card (`share-card.js`)** — Client-side high-DPI (`2×`) PNG card export (`1200×630` landscape & `1080×1080` square) in Dark/Light themes with Web Share API support on mobile, privacy-safe (counts & map outline only), and built-in Geolonia MIT attribution.
- **Photo Lightbox** — Attach optional travel or arcade photos per prefecture.
- **Subpath-Safe Static Files** — Pure HTML, CSS, and vanilla JavaScript using relative `./` paths; works locally or on any static host.

## Quick Start

1. Click **Use this template** (or fork this repository) on GitHub.
2. Edit **`data.js`** to customize `brand` and your `visited` prefectures (JIS X 0401 codes `1`–`47`):

```js
visited: {
  13: {
    date: "Tokyo",
    note: {
      en: "Neon nights and arcade lights.",
      zh: "霓虹夜色与机厅灯光。",
      ja: "ネオンの夜とゲーセンの明かり。"
    },
    photos: [
      // { src: "./photos/tokyo.jpg", caption: "Akihabara" }
    ]
  }
}
```

> **Photo Privacy & Performance Tip:** Before committing photos to a public repository, strip EXIF GPS location metadata, resize/compress images for fast loading, and only include photos you own or have permission to publish.

3. Enable **Settings → Pages → Deploy from branch (`main` / root)** to publish your map.

## Customization

### Theme Colors

Open `styles.css` and edit the CSS custom properties under `[data-theme="dark"]` and `[data-theme="light"]`:

- `--accent` — Primary highlight and active language pill color
- `--gold` — Visited prefecture fill and progress bar accent
- `--bg` / `--surface` — Background and glass card surface
- `--map-unvisited` / `--map-stroke` — Unvisited prefecture fill and border color

### Adding a New Language

1. Add your language code (e.g. `ko`) to `prefectures`, `visited[code].note`, and `i18n` inside `data.js`.
2. Add a matching `<button class="lang-btn" type="button" data-lang="ko">한국어</button>` inside `.lang-switch` in `index.html`.

### Share Card Configuration

Edit `shareCard` in `data.js` to customize the exported PNG footer credit and default aspect ratio:

```js
shareCard: {
  signature: "Your Name",   // Optional prefix before siteHost
  siteHost: "example.com",  // Defaults to current hostname
  defaultSize: "landscape"  // "landscape" (1200x630) or "square" (1080x1080)
}
```

Unit tests for the SVG parser, layout math, and regional counters can be run with Node's built-in test runner (no `npm install` needed):

```bash
node --test test/share-card.test.js
```

### External Fonts

`index.html` optionally loads `Inter` and `Noto Sans SC` from Google Fonts (`fonts.googleapis.com`) with a clean system-font fallback. If you prefer a 100% offline/self-hosted setup with zero external requests, simply remove the three Google Fonts `<link>` lines in `index.html`.

## Browser Support & Known Limitations

- **Supported Browsers:** Modern desktop and mobile versions of Chrome, Edge, Firefox, and Safari.
- **Accessibility:** Keyboard navigation (`tabindex` / arrow keys) and per-prefecture ARIA labels on individual SVG `<g>` regions are not yet implemented. Contributions are welcome.
- **Data Storage:** All visit records are static in `data.js`; visitors cannot save edits back to the repository from the browser.

## Prefecture Codes (JIS X 0401)

<details>
<summary>Show all 47 prefecture codes (1–47, verified against SVG data-code attributes)</summary>

| Code | English | 日本語 | Code | English | 日本語 |
| ---: | :--- | :--- | ---: | :--- | :--- |
| 1 | Hokkaido | 北海道 | 25 | Shiga | 滋賀県 |
| 2 | Aomori | 青森県 | 26 | Kyoto | 京都府 |
| 3 | Iwate | 岩手県 | 27 | Osaka | 大阪府 |
| 4 | Miyagi | 宮城県 | 28 | Hyogo | 兵庫県 |
| 5 | Akita | 秋田県 | 29 | Nara | 奈良県 |
| 6 | Yamagata | 山形県 | 30 | Wakayama | 和歌山県 |
| 7 | Fukushima | 福島県 | 31 | Tottori | 鳥取県 |
| 8 | Ibaraki | 茨城県 | 32 | Shimane | 島根県 |
| 9 | Tochigi | 栃木県 | 33 | Okayama | 岡山県 |
| 10 | Gunma | 群馬県 | 34 | Hiroshima | 広島県 |
| 11 | Saitama | 埼玉県 | 35 | Yamaguchi | 山口県 |
| 12 | Chiba | 千葉県 | 36 | Tokushima | 徳島県 |
| 13 | Tokyo | 東京都 | 37 | Kagawa | 香川県 |
| 14 | Kanagawa | 神奈川県 | 38 | Ehime | 愛媛県 |
| 15 | Niigata | 新潟県 | 39 | Kochi | 高知県 |
| 16 | Toyama | 富山県 | 40 | Fukuoka | 福岡県 |
| 17 | Ishikawa | 石川県 | 41 | Saga | 佐賀県 |
| 18 | Fukui | 福井県 | 42 | Nagasaki | 長崎県 |
| 19 | Yamanashi | 山梨県 | 43 | Kumamoto | 熊本県 |
| 20 | Nagano | 長野県 | 44 | Oita | 大分県 |
| 21 | Gifu | 岐阜県 | 45 | Miyazaki | 宮崎県 |
| 22 | Shizuoka | 静岡県 | 46 | Kagoshima | 鹿児島県 |
| 23 | Aichi | 愛知県 | 47 | Okinawa | 沖縄県 |
| 24 | Mie | 三重県 | | | |

</details>

## Credits & Data Sources

- **Japan 47-Prefecture SVG Map (`japan-map-svg.js`):** Derived from [geolonia/japanese-prefectures](https://github.com/geolonia/japanese-prefectures) by [Geolonia](https://geolonia.com/), licensed under the **MIT License** (see [NOTICE](./NOTICE) for full copyright and license text).

## License

MIT — see [LICENSE](./LICENSE).
