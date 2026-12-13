const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const {
  CARD_FONT_FAMILY,
  getCardFontStack,
  CARD_PRESETS,
  CARD_THEMES,
  CARD_COPY,
  parseMatrix,
  polygonPointsToPathD,
  parseJapanMapSvg,
  computeRegionStats,
  computeCardLayout,
  buildShareFilename
} = require("../share-card.js");

function loadBrowserGlobal(filename, globalName) {
  const code = fs.readFileSync(path.join(__dirname, "..", filename), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  return sandbox.window[globalName];
}

test("parseJapanMapSvg extracts all 47 prefectures and inset boundary lines", () => {
  const svg = loadBrowserGlobal("japan-map-svg.js", "JAPAN_MAP_SVG");
  const parsed = parseJapanMapSvg(svg);

  assert.deepEqual(parsed.viewBox, [0, 0, 1000, 1000]);
  assert.equal(parsed.prefectures.length, 47);

  const codes = parsed.prefectures.map((p) => p.code).sort((a, b) => a - b);
  assert.deepEqual(codes, Array.from({ length: 47 }, (_, i) => i + 1));
  assert.equal(parsed.boundaryLines.length, 4);
});

test("polygonPointsToPathD and parseMatrix handle valid and fallback inputs", () => {
  assert.equal(polygonPointsToPathD("10 20 30 40 50 60"), "M10,20 L30,40 L50,60 Z");
  assert.equal(polygonPointsToPathD(""), "");
  assert.deepEqual(parseMatrix("matrix(1, 0, 0, 1, 6, 18)"), [1, 0, 0, 1, 6, 18]);
  assert.deepEqual(parseMatrix("invalid"), [1, 0, 0, 1, 0, 0]);
});

test("computeCardLayout aligns columns and leaves balanced margins", () => {
  const land = computeCardLayout("landscape");
  assert.equal(land.width, 1200);
  assert.equal(land.height, 630);
  assert.equal(land.scale, 2);
  assert.equal(land.header.x, land.pad);
  assert.equal(land.progress.x, land.pad);
  assert.equal(land.regions.x, land.pad);
  assert.ok(land.mapBox.y >= 48);
  assert.ok(land.width - (land.mapBox.x + land.mapBox.size) >= 56);

  const sq = computeCardLayout("square");
  assert.equal(sq.width, 1080);
  assert.equal(sq.height, 1080);
  assert.equal(sq.scale, 2);
});

test("computeRegionStats matches data.js visited prefecture total", () => {
  const angyaData = loadBrowserGlobal("data.js", "ANGYA_DATA");
  const visitedCodes = Object.keys(angyaData.visited).map(Number);
  const stats = computeRegionStats(null, visitedCodes);

  assert.equal(stats.length, 6);
  assert.equal(stats.reduce((acc, r) => acc + r.total, 0), 47);
  assert.equal(stats.reduce((acc, r) => acc + r.done, 0), visitedCodes.length);
});

test("fonts, themes, filenames, and trilingual Geolonia credits are valid", () => {
  assert.equal(CARD_FONT_FAMILY.toLowerCase().includes("geosans"), false);
  assert.equal(getCardFontStack("ja", false).includes("Noto Sans SC"), false);
  assert.equal(getCardFontStack("ja", true).includes("Noto Serif SC"), false);
  assert.ok(CARD_THEMES.dark && CARD_THEMES.light);
  assert.ok(CARD_PRESETS.landscape && CARD_PRESETS.square);

  for (const lang of ["en", "zh", "ja"]) {
    assert.ok(CARD_COPY[lang].creditMap.includes("Geolonia"));
  }

  assert.equal(buildShareFilename(4, 47, "landscape"), "angya-4-47.png");
  assert.equal(buildShareFilename(4, 47, "square"), "angya-4-47-square.png");
});
