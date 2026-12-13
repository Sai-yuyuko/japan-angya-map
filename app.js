// ============================================================================
// japan-angya-map — Interactive 47-Prefecture Map Logic
// Zero dependencies, trilingual (EN / ZH / JA), Dark & Light themes.
// ============================================================================

(function () {
  const data = window.ANGYA_DATA || {};
  const prefectures = data.prefectures || {};
  const visited = data.visited || {};
  const i18nMap = data.i18n || {};

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  };

  function detectLang() {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param && i18nMap[param]) return param;
    const saved = localStorage.getItem("angya-lang");
    if (saved && i18nMap[saved]) return saved;
    const nav = (navigator.language || "").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("ja")) return "ja";
    return i18nMap[data.defaultLang] ? data.defaultLang : "en";
  }

  let currentLang = detectLang();
  const visitedCodes = Object.keys(visited).map(Number).filter((n) => n >= 1 && n <= 47).sort((a, b) => a - b);
  let selectedCode = visitedCodes.includes(13) ? 13 : (visitedCodes[0] || 13);

  const getLoc = () => i18nMap[currentLang] || i18nMap.en || {};
  const getPrefName = (code) => {
    const p = prefectures[code];
    return p ? (p[currentLang] || p.en) : `#${code}`;
  };

  if (data.brand) setText("brand-text", data.brand);

  // Inject interactive SVG map
  const mapStage = document.getElementById("map-stage");
  if (mapStage && window.JAPAN_MAP_SVG) {
    mapStage.innerHTML = window.JAPAN_MAP_SVG;
  }

  const tooltip = document.getElementById("map-tooltip");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  const REGIONS = [
    { name: { en: "Hokkaido & Tohoku", zh: "北海道・东北", ja: "北海道・東北" }, codes: [1, 2, 3, 4, 5, 6, 7] },
    { name: { en: "Kanto",             zh: "关东",         ja: "関東" },         codes: [8, 9, 10, 11, 12, 13, 14] },
    { name: { en: "Chubu & Hokuriku",  zh: "中部・北陆",   ja: "中部・北陸" },   codes: [15, 16, 17, 18, 19, 20, 21, 22, 23] },
    { name: { en: "Kansai",            zh: "关西",         ja: "関西" },         codes: [24, 25, 26, 27, 28, 29, 30] },
    { name: { en: "Chugoku & Shikoku", zh: "中国・四国",   ja: "中国・四国" },   codes: [31, 32, 33, 34, 35, 36, 37, 38, 39] },
    { name: { en: "Kyushu & Okinawa",  zh: "九州・冲绳",   ja: "九州・沖縄" },   codes: [40, 41, 42, 43, 44, 45, 46, 47] }
  ];

  function renderDetail(code) {
    selectedCode = code;
    const loc = getLoc();
    const record = visited[code];
    const isVisited = Boolean(record);

    setText("detail-name", getPrefName(code));
    const badge = document.getElementById("detail-badge");
    if (badge) {
      badge.textContent = isVisited ? loc.visitedBadge : loc.unvisitedBadge;
      badge.className = `detail-badge ${isVisited ? "detail-badge--visited" : "detail-badge--unvisited"}`;
    }

    setText("detail-date", isVisited && record.date ? `✦ ${record.date}` : "");
    const noteText = isVisited && record.note
      ? (record.note[currentLang] || record.note.en || "")
      : loc.noNoteUnvisited;
    setText("detail-note", noteText);

    const albumEl = document.getElementById("detail-album");
    if (albumEl) {
      albumEl.innerHTML = "";
      if (isVisited && Array.isArray(record.photos) && record.photos.length > 0) {
        const grid = document.createElement("div");
        grid.className = "album-grid";
        record.photos.forEach((photo) => {
          const item = document.createElement("div");
          item.className = "album-thumb";
          const img = document.createElement("img");
          img.src = photo.src;
          img.alt = photo.caption || getPrefName(code);
          img.loading = "lazy";
          item.appendChild(img);
          item.addEventListener("click", () => {
            if (lightbox && lightboxImg) {
              lightboxImg.src = photo.src;
              lightboxImg.alt = img.alt;
              if (lightboxCaption) {
                lightboxCaption.textContent = `${getPrefName(code)}${photo.caption ? " · " + photo.caption : ""}`;
              }
              lightbox.hidden = false;
            }
          });
          grid.appendChild(item);
        });
        albumEl.appendChild(grid);
      }
    }

    document.querySelectorAll(".map-stage .prefecture").forEach((g) => {
      const isSel = Number(g.dataset.code) === selectedCode;
      g.classList.toggle("is-selected", isSel);
      if (isSel && g.parentNode) g.parentNode.appendChild(g);
    });
    document.querySelectorAll(".pref-chip").forEach((chip) => {
      chip.classList.toggle("is-selected", Number(chip.dataset.code) === selectedCode);
    });
  }

  function renderRegions() {
    const list = document.getElementById("regions-list");
    if (!list) return;
    list.innerHTML = "";
    REGIONS.forEach((reg) => {
      const done = reg.codes.filter((c) => Boolean(visited[c])).length;
      const total = reg.codes.length;
      const pct = (done / total) * 100;
      const row = document.createElement("div");
      row.className = "region-row";

      const top = document.createElement("div");
      top.className = "region-row-top";
      const nameSpan = document.createElement("span");
      nameSpan.textContent = reg.name[currentLang] || reg.name.en;
      const countSpan = document.createElement("span");
      countSpan.className = `region-count${done > 0 ? " is-lit" : ""}`;
      countSpan.textContent = `${done} / ${total}`;
      top.append(nameSpan, countSpan);

      const bar = document.createElement("div");
      bar.className = "region-bar";
      const fill = document.createElement("div");
      fill.className = "region-bar-fill";
      fill.style.width = `${pct}%`;
      bar.appendChild(fill);

      row.append(top, bar);
      list.appendChild(row);
    });
  }

  function renderChips() {
    const row = document.getElementById("chips-row");
    if (!row) return;
    row.innerHTML = "";
    visitedCodes.forEach((code) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pref-chip";
      btn.dataset.code = String(code);
      btn.textContent = getPrefName(code);
      if (code === selectedCode) btn.classList.add("is-selected");
      btn.addEventListener("click", () => renderDetail(code));
      row.appendChild(btn);
    });
  }

  function renderPage() {
    const loc = getLoc();
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : currentLang;
    document.title = loc.siteTitle || "Japan Angya Map";
    setText("angya-eyebrow", loc.eyebrow);
    setText("angya-title", loc.title);
    setText("angya-subtitle", loc.subtitle);
    setText("legend-visited", loc.legendVisited);
    setText("legend-selected", loc.legendSelected);
    setText("legend-unvisited", loc.legendUnvisited);
    setText("regions-title", loc.regionsTitle);
    setText("chips-title", loc.visitedListTitle);
    setText("share-card-open", loc.shareBtn || "Share Card");
    setText("share-modal-title", loc.shareModalTitle || "Share Card");
    setText("share-theme-dark", loc.shareDark || "Dark");
    setText("share-theme-light", loc.shareLight || "Light");
    setText("share-download-btn", loc.shareDownload || "Download PNG");
    setText("share-native-btn", loc.shareNative || "Share");

    const count = visitedCodes.length;
    const pct = ((count / 47) * 100).toFixed(1);
    setText("visited-count", String(count));
    setText("angya-percent", `${pct}% · ${loc.progressLabel}`);
    const bar = document.getElementById("angya-bar-fill");
    if (bar) bar.style.width = `${pct}%`;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });

    renderRegions();
    renderChips();
    renderDetail(selectedCode);
  }

  // Bind SVG prefecture hover & click events
  document.querySelectorAll(".map-stage .prefecture").forEach((g) => {
    const code = Number(g.dataset.code);
    if (visited[code]) g.classList.add("is-visited");

    g.addEventListener("click", () => renderDetail(code));

    g.addEventListener("pointerenter", () => {
      if (!tooltip) return;
      const loc = getLoc();
      tooltip.textContent = "";
      tooltip.appendChild(document.createTextNode(getPrefName(code)));
      if (visited[code]) {
        const badge = document.createElement("span");
        badge.className = "map-tooltip-badge";
        badge.textContent = `★ ${loc.visitedBadge}`;
        tooltip.appendChild(badge);
      }
      tooltip.classList.add("is-visible");
    });

    g.addEventListener("pointermove", (e) => {
      if (!tooltip) return;
      tooltip.style.left = `${e.clientX}px`;
      tooltip.style.top = `${e.clientY}px`;
    });

    g.addEventListener("pointerleave", () => {
      if (tooltip) tooltip.classList.remove("is-visible");
    });
  });

  // Language switcher
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (!next || !i18nMap[next] || next === currentLang) return;
      currentLang = next;
      localStorage.setItem("angya-lang", currentLang);
      renderPage();
    });
  });

  // Theme toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("angya-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("angya-theme", next);
    });
  }

  // Lightbox controls
  function closeLightbox() { if (lightbox) lightbox.hidden = true; }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  // Share Card Modal (Path2D Canvas PNG export & Web Share)
  const shareApi = window.AngyaShareCard;
  const shareCfg = data.shareCard || {};
  const shareOpenBtn = document.getElementById("share-card-open");
  const shareModal = document.getElementById("share-modal");
  const shareCloseBtn = document.getElementById("share-modal-close");
  const shareCanvas = document.getElementById("share-card-canvas");
  const shareDownloadBtn = document.getElementById("share-download-btn");
  const shareNativeBtn = document.getElementById("share-native-btn");
  let shareSize = shareCfg.defaultSize === "square" ? "square" : "landscape";
  let shareTheme = "dark";
  let shareParsedMap = null;
  let shareLastFocused = null;

  function canUseFileShare() {
    if (typeof File === "undefined" || !navigator || typeof navigator.canShare !== "function") return false;
    try {
      const dummy = new File([new Uint8Array([0])], "angya.png", { type: "image/png" });
      return navigator.canShare({ files: [dummy] });
    } catch {
      return false;
    }
  }

  async function renderSharePreview() {
    if (!shareApi || !shareCanvas) return;
    if (!shareParsedMap && window.JAPAN_MAP_SVG) {
      shareParsedMap = shareApi.parseJapanMapSvg(window.JAPAN_MAP_SVG);
    }
    shareCanvas.classList.toggle("is-square", shareSize === "square");
    const host = shareCfg.siteHost || (window.location && window.location.host) || "japan-angya-map";
    await shareApi.renderShareCardToCanvas(shareCanvas, {
      parsedMap: shareParsedMap,
      svgString: window.JAPAN_MAP_SVG,
      visitedCodes,
      regions: REGIONS,
      theme: shareTheme,
      lang: currentLang,
      size: shareSize,
      signature: shareCfg.signature || "",
      siteHost: host
    });
  }

  function syncShareToggleButtons() {
    document.querySelectorAll("[data-size]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.size === shareSize);
    });
    document.querySelectorAll("[data-card-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.cardTheme === shareTheme);
    });
  }

  function openShareModal() {
    if (!shareModal || !shareApi) return;
    shareLastFocused = document.activeElement;
    shareTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    syncShareToggleButtons();
    if (shareNativeBtn) shareNativeBtn.hidden = !canUseFileShare();
    shareModal.hidden = false;
    renderSharePreview();
    requestAnimationFrame(() => shareCloseBtn && shareCloseBtn.focus());
  }

  function closeShareModal() {
    if (!shareModal || shareModal.hidden) return;
    shareModal.hidden = true;
    if (shareLastFocused && document.contains(shareLastFocused) && typeof shareLastFocused.focus === "function") {
      shareLastFocused.focus();
    }
  }

  if (shareOpenBtn) shareOpenBtn.addEventListener("click", openShareModal);
  if (shareCloseBtn) shareCloseBtn.addEventListener("click", closeShareModal);
  if (shareModal) {
    shareModal.addEventListener("click", (e) => {
      if (e.target === shareModal) closeShareModal();
    });
  }

  document.querySelectorAll("[data-size]").forEach((btn) => {
    btn.addEventListener("click", () => {
      shareSize = btn.dataset.size === "square" ? "square" : "landscape";
      syncShareToggleButtons();
      renderSharePreview();
    });
  });

  document.querySelectorAll("[data-card-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      shareTheme = btn.dataset.cardTheme === "light" ? "light" : "dark";
      syncShareToggleButtons();
      renderSharePreview();
    });
  });

  if (shareDownloadBtn && shareApi && shareCanvas) {
    shareDownloadBtn.addEventListener("click", async () => {
      await renderSharePreview();
      const blob = await shareApi.canvasToPngBlob(shareCanvas);
      const filename = shareApi.buildShareFilename(visitedCodes.length, 47, shareSize);
      shareApi.downloadPngBlob(blob, filename);
    });
  }

  if (shareNativeBtn && shareApi && shareCanvas) {
    shareNativeBtn.addEventListener("click", async () => {
      await renderSharePreview();
      const blob = await shareApi.canvasToPngBlob(shareCanvas);
      const filename = shareApi.buildShareFilename(visitedCodes.length, 47, shareSize);
      await shareApi.shareOrDownloadPng(blob, filename, {
        title: getLoc().title || "Japan Angya Map",
        text: `${visitedCodes.length} / 47`
      });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeShareModal();
    }
  });

  renderPage();
})();
