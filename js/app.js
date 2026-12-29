/**
 * 台灣汽車歷代改款、動力規格與歷史通病資料庫 - 主程式
 * 專注呈現：歷代改款代數、動力規格來源、當初新車資訊、二手車常見問題與歷史通病
 */

const BRAND_LOGOS = {
  Toyota: `<svg viewBox="0 0 36 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="18" cy="12" rx="15" ry="10"/><ellipse cx="18" cy="12" rx="4.5" ry="9.5"/><ellipse cx="18" cy="8.5" rx="11" ry="4"/></svg>`,
  Honda: `<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="24" height="20" rx="4"/><path d="M8.5 6v12M19.5 6v12M8.5 12h11"/></svg>`,
  Ford: `<svg viewBox="0 0 38 20" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="19" cy="10" rx="17" ry="8"/><text x="19" y="13.5" text-anchor="middle" font-size="8.5" font-style="italic" font-weight="700" fill="currentColor" stroke="none">Ford</text></svg>`,
  Mazda: `<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="14" cy="12" rx="12" ry="9.5"/><path d="M4.5 9.5L14 14.5l9.5-5"/></svg>`,
  Nissan: `<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="14" cy="12" r="9.5"/><rect x="2" y="9" width="24" height="6" rx="1.5" fill="white"/></svg>`,
  Volkswagen: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13" cy="13" r="10.5"/><path d="M6.5 6.5L11 16l2-4.5L15 16l4.5-9.5M8.5 5l4.5 7 4.5-7"/></svg>`,
  Subaru: `<svg viewBox="0 0 32 22" fill="none" stroke="currentColor" stroke-width="1.7"><ellipse cx="16" cy="11" rx="14" ry="9"/><path d="M9 11l2.5-2.5L14 11l-2.5 2.5zM18 7l1.5-1.5L21 7l-1.5 1.5zM21 12l1.5-1.5L24 12l-1.5 1.5z" fill="currentColor" stroke="none"/></svg>`,
  Hyundai: `<svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="17" cy="11" rx="14.5" ry="9"/><path d="M11 16l3.5-10M19.5 16L23 6M12.5 11.5l9-1"/></svg>`,
  Lexus: `<svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="16" cy="12" rx="13.5" ry="9.5"/><path d="M13 6.5L10 15.5h11"/></svg>`,
  "Mercedes-Benz": `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13" cy="13" r="10.5"/><path d="M13 2.5V13m0 0l-8.8 5.2M13 13l8.8 5.2"/></svg>`,
  BMW: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13" cy="13" r="10.5"/><circle cx="13" cy="13" r="6.5"/><path d="M13 6.5v13M6.5 13h13"/></svg>`,
  Suzuki: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16.5 3.5L6.5 10l9 4-6 4.5 10 4 0-5.5-8.5-3.5 5.5-4z"/></svg>`,
  Mitsubishi: `<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 3L17.5 9.5L14 15L10.5 9.5Z"/><path d="M14 15L21.5 15L24.5 21L17 21Z"/><path d="M14 15L6.5 15L3.5 21L11 21Z"/></svg>`,
  Kia: `<svg viewBox="0 0 36 20" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="18" cy="10" rx="16" ry="8"/><path d="M9 13V7m0 3l3.5-3M9 10l3.5 3M17 7v6M21.5 13L24 7l2.5 6"/></svg>`,
  Skoda: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13" cy="13" r="10.5"/><path d="M7 14c3-5 8-5 12-1-4 0-7 2-9 5z"/></svg>`,
  Volvo: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="14" r="8"/><path d="M17.5 8.5L22 4m0 0h-4.5M22 4v4.5"/></svg>`,
  Luxgen: `<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M8 5v14h11"/><path d="M13 5c3 4 4 8 2 14"/></svg>`,
  MG: `<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.7"><polygon points="8,3 20,3 25,8 25,16 20,21 8,21 3,16 3,8"/><text x="14" y="15" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" stroke="none">MG</text></svg>`,
  Tesla: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 7c5-2 11-2 16 0M13 8v13M8 10h10"/></svg>`,
  Audi: `<svg viewBox="0 0 40 20" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="10" r="5.5"/><circle cx="16.5" cy="10" r="5.5"/><circle cx="24" cy="10" r="5.5"/><circle cx="31.5" cy="10" r="5.5"/></svg>`,
  Porsche: `<svg viewBox="0 0 24 26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4h16v10c0 5-8 9-8 9s-8-4-8-9V4z"/><path d="M4 10h16M12 4v18"/></svg>`,
  MINI: `<svg viewBox="0 0 36 22" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 8h9M24 8h9M4 12h7M25 12h7"/><circle cx="18" cy="11" r="6"/></svg>`,
  Peugeot: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 20l3-11 4-4 5 4-2 5-5 1 2 5z"/></svg>`,
  Infiniti: `<svg viewBox="0 0 32 22" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="16" cy="11" rx="13" ry="8"/><path d="M11 18L16 8l5 10"/></svg>`,
  "Land Rover": `<svg viewBox="0 0 34 20" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="17" cy="10" rx="15" ry="7.5"/><text x="17" y="12.5" text-anchor="middle" font-size="6.5" font-weight="700" fill="currentColor" stroke="none">LR</text></svg>`,
  SsangYong: `<svg viewBox="0 0 32 22" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="16" cy="11" rx="13" ry="8"/><path d="M10 11c2-4 10-4 12 0-2 4-10 4-12 0z"/></svg>`,
  CMC: `<svg viewBox="0 0 30 22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="24" height="14" rx="3"/><text x="15" y="14" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" stroke="none">CMC</text></svg>`,
  Citroen: `<svg viewBox="0 0 26 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M6 12l7-6 7 6M6 18l7-6 7 6"/></svg>`,
  Daihatsu: `<svg viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6h9a6 6 0 0 1 0 12H6V6z"/></svg>`,
  Opel: `<svg viewBox="0 0 30 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="15" cy="12" r="8"/><path d="M4 12h13l-3 3h12"/></svg>`,
  Renault: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="13,3 22,13 13,23 4,13"/><polygon points="13,7 18,13 13,19 8,13"/></svg>`,
  Fiat: `<svg viewBox="0 0 32 22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="26" height="14" rx="4"/><text x="16" y="14" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" stroke="none">FIAT</text></svg>`,
  "Alfa Romeo": `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13" cy="13" r="10"/><path d="M13 3v20M3 13h10"/></svg>`,
  Saab: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="13" cy="13" r="10"/><text x="13" y="15.5" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor" stroke="none">SAAB</text></svg>`,
  Jaguar: `<svg viewBox="0 0 34 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 14c6-5 16-6 26-2-6 1-11 2-15 5"/></svg>`,
  Smart: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 7a6 6 0 1 0 0 12"/><polygon points="18,10 23,13 18,16"/></svg>`,
  Jeep: `<svg viewBox="0 0 34 20" fill="none" stroke="currentColor" stroke-width="1.8"><text x="17" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" stroke="none">Jeep</text></svg>`,
  Maserati: `<svg viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M13 4v18M7 9v5c0 2 6 3 6 3s6-1 6-3V9"/></svg>`,
};

const BRAND_ZH_MAP = {
  "Aston Martin": "奧斯頓·馬丁",
  "Audi": "奧迪",
  "Bentley": "賓利",
  "BMW": "寶馬",
  "Citroen": "雪鐵龍",
  "Citroën": "雪鐵龍",
  "Daihatsu": "大發",
  "Ferrari": "法拉利",
  "Fiat": "飛雅特",
  "Ford": "福特",
  "Honda": "本田",
  "Hyundai": "現代",
  "Infiniti": "極致",
  "Jaguar": "捷豹",
  "Jeep": "吉普",
  "Kia": "起亞",
  "Lamborghini": "藍寶堅尼",
  "Land Rover": "荒原路華",
  "Lexus": "凌志",
  "Luxgen": "納智捷",
  "Maserati": "瑪莎拉蒂",
  "Mazda": "馬自達",
  "McLaren": "麥拉倫",
  "Mercedes-Benz": "賓士",
  "MG": "名爵",
  "MINI": "迷你",
  "Mini": "迷你",
  "Mitsubishi": "三菱",
  "Nissan": "日產",
  "Opel": "歐寶",
  "Peugeot": "寶獅",
  "Porsche": "保時捷",
  "Proton": "寶騰",
  "Renault": "雷諾",
  "Saab": "紳寶",
  "Skoda": "斯柯達",
  "Škoda": "斯柯達",
  "Smart": "司馬特",
  "SsangYong": "雙龍",
  "Subaru": "速霸陸",
  "Suzuki": "鈴木",
  "Tesla": "特斯拉",
  "Toyota": "豐田",
  "Volkswagen": "福斯",
  "Volvo": "富豪",
};

const ARCHIVE_SOURCES = [
  {
    name: "台灣原廠年式型錄與車主手冊",
    type: "新車上市與動力規格基準",
    credibility: "高（確認歷代改款年份、當初新車 MSRP 定價、引擎代號與安全編成）",
    description: "記錄各車系在台導入之大/小改款年分、原廠建議售價、動力排氣量與軸距尺碼。",
  },
  {
    name: "8891 新車規格庫與世代對照",
    type: "第三方車型百科資料庫",
    credibility: "高（涵蓋歷代變速箱型號、底盤懸吊與原廠配備差異）",
    description: "對照台灣市場各世代與不同版本（自然進氣 / 渦輪 / 油電 / 手排）的機械配置。",
  },
  {
    name: "產地與底盤平台技術檔案",
    type: "製造工廠與共用平台溯源",
    credibility: "高（區分國產代工與原裝進口廠區及共用底盤血緣）",
    description: "標註國瑞、福特六和、台灣本田等國產廠與日本/德國/歐洲原裝進口來源及共用平台。",
  },
  {
    name: "台灣保養廠實務與車系社團通病彙整",
    type: "長期妥善率與歷史通病紀錄",
    credibility: "中高（彙整高里程實際故障案例、好發里程與檢修重點）",
    description: "歸納變速箱閥體、冷卻水路、底盤橡膠與環保線組等歷代常見問題及看車檢查項目。",
  },
];

const state = {
  db: null,
  brands: [],
  selectedBrand: null,
  selectedCarId: null,
  selectedYear: null,
  selectedTrimIdx: 0,
  entryMode: "manual", // 'manual' | 'finder' | 'overview'
  lastEntryMode: "manual",
  inAnalysis: false,
  activePage: "overview", // 'overview' | 'specs' | 'newcar' | 'issues'
};

function escHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getBrandLogoSvg(brand, large = false) {
  const svg =
    BRAND_LOGOS[brand] ||
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/></svg>`;
  return `<span class="${large ? "brand-icon-lg" : "brand-icon"}">${svg}</span>`;
}

function formatBrandLabel(brand) {
  const clean = String(brand || "").trim();
  const zh = BRAND_ZH_MAP[clean];
  return zh ? `${clean} ${zh}` : clean;
}

async function initApp() {
  try {
    const resp = await fetch("data/cars_db.json");
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    state.db = await resp.json();
  } catch (err) {
    document.getElementById("mainContainer").innerHTML = `
      <div class="card">
        <h2 style="color:#991B1B;">無法載入資料庫 (data/cars_db.json)</h2>
        <p style="margin-top:8px;color:#57534E;">請確認網站靜態資源完整或透過本地伺服器開啟。</p>
      </div>
    `;
    return;
  }

  state.brands = [...new Set(state.db.cars.map((c) => c.brand))].sort((a, b) =>
    a.localeCompare(b, "en", { sensitivity: "base" })
  );
  document.getElementById("headerMetaChip").textContent =
    `${state.brands.length} 品牌 ・ ${state.db.meta.total_models} 車系 ・ ${state.db.meta.total_generations} 世代`;

  renderBrandControls();
  renderCatalogOverviewTable();
  bindEvents();

  const defaultCar = state.db.cars.find((c) => c.id === "ford-focus") || state.db.cars[0];
  selectBrand(defaultCar.brand, defaultCar.id);
  renderSmartFinder();
}

function bindEvents() {
  const dropdown = document.getElementById("brandDropdown");
  const dropdownBtn = document.getElementById("brandDropdownBtn");

  dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdown.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("open");
    }
  });

  document.getElementById("selectModel").addEventListener("change", (e) => {
    selectCar(e.target.value);
  });

  document.getElementById("selectYear").addEventListener("change", (e) => {
    state.selectedYear = parseInt(e.target.value, 10);
    state.selectedTrimIdx = 0;
    populateTrimSelect();
    renderAllCarViews();
  });

  document.getElementById("selectTrim").addEventListener("change", (e) => {
    state.selectedTrimIdx = parseInt(e.target.value, 10) || 0;
    renderAllCarViews();
  });

  document.getElementById("quickSearch").addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) return;
    const match = state.db.cars.find(
      (c) =>
        c.brand.toLowerCase().includes(q) ||
        c.model.toLowerCase().includes(q) ||
        c.model_zh.toLowerCase().includes(q)
    );
    if (match) {
      selectBrand(match.brand, match.id);
    }
  });

  document.querySelectorAll(".page-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchPage(btn.dataset.page);
    });
  });

  document.querySelectorAll(".entry-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchEntryMode(btn.dataset.entry);
    });
  });

  document.getElementById("btnEnterAnalysis").addEventListener("click", () => {
    enterAnalysisScreen("manual");
  });

  document.getElementById("btnBackToEntry").addEventListener("click", () => {
    backToEntryScreen();
  });

  document.getElementById("analysisSelectYear").addEventListener("change", (e) => {
    state.selectedYear = parseInt(e.target.value, 10);
    document.getElementById("selectYear").value = String(state.selectedYear);
    state.selectedTrimIdx = 0;
    populateTrimSelect();
    renderAllCarViews();
  });

  document.getElementById("analysisSelectTrim").addEventListener("change", (e) => {
    state.selectedTrimIdx = parseInt(e.target.value, 10) || 0;
    document.getElementById("selectTrim").value = String(state.selectedTrimIdx);
    renderAllCarViews();
  });

  [
    "finderGoal",
    "finderBody",
    "finderOrigin",
    "finderMaxCc",
    "finderTransmission",
    "finderPowertrain",
    "finderSort",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", renderSmartFinder);
  });

  document.getElementById("finderPowertrain")?.addEventListener("change", (e) => {
    const maxCcEl = document.getElementById("finderMaxCc");
    if (!maxCcEl) return;
    if (e.target.value === "ev") {
      maxCcEl.value = maxCcEl.options[0]?.value ?? "9999";
      maxCcEl.disabled = true;
    } else {
      maxCcEl.disabled = false;
    }
  });

  ["finderHpMin", "finderHpMax", "finderYearMin", "finderYearMax"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", renderSmartFinder);
      el.addEventListener("change", renderSmartFinder);
    }
  });

  document.getElementById("overviewSearchInput")?.addEventListener("input", renderCatalogOverviewTable);
  document.getElementById("overviewRiskFilter")?.addEventListener("change", renderCatalogOverviewTable);
}

function switchEntryMode(mode) {
  state.entryMode = mode;
  document.querySelectorAll(".entry-mode-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.entry === mode);
  });
  document.querySelectorAll(".entry-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `entry-${mode}`);
  });
  if (mode === "finder") {
    renderSmartFinder();
  } else if (mode === "overview") {
    renderCatalogOverviewTable();
  }
}

function enterAnalysisScreen(sourceMode = "manual") {
  state.lastEntryMode = sourceMode;
  state.inAnalysis = true;
  document.getElementById("entryScreen").classList.add("hidden");
  document.getElementById("analysisScreen").classList.remove("hidden");
  syncAnalysisQuickSelectors();
  renderAllCarViews();
  switchPage("overview");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function backToEntryScreen() {
  state.inAnalysis = false;
  document.getElementById("analysisScreen").classList.add("hidden");
  document.getElementById("entryScreen").classList.remove("hidden");
  switchEntryMode(state.lastEntryMode || "manual");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function syncAnalysisQuickSelectors() {
  const mainYear = document.getElementById("selectYear");
  const mainTrim = document.getElementById("selectTrim");
  const anaYear = document.getElementById("analysisSelectYear");
  const anaTrim = document.getElementById("analysisSelectTrim");
  if (mainYear && anaYear) {
    anaYear.innerHTML = mainYear.innerHTML;
    anaYear.value = String(state.selectedYear);
  }
  if (mainTrim && anaTrim) {
    anaTrim.innerHTML = mainTrim.innerHTML;
    anaTrim.value = String(state.selectedTrimIdx);
  }
}

function switchPage(pageKey) {
  state.activePage = pageKey;
  document.querySelectorAll(".page-tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.page === pageKey);
  });
  document.querySelectorAll(".page-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `page-${pageKey}`);
  });
}

function renderBrandControls() {
  const menu = document.getElementById("brandDropdownMenu");
  menu.innerHTML = state.brands
    .map(
      (b) => `
      <button type="button" class="custom-dropdown-item" data-brand="${escHtml(b)}" onclick="pickBrandFromMenu('${escHtml(b)}')">
        ${getBrandLogoSvg(b)}
        <span>${escHtml(formatBrandLabel(b))}</span>
      </button>
    `
    )
    .join("");
}

function pickBrandFromMenu(brand) {
  document.getElementById("brandDropdown").classList.remove("open");
  selectBrand(brand);
}

function selectBrand(brand, preferredCarId = null) {
  state.selectedBrand = brand;
  document.getElementById("brandDropdownLabel").innerHTML = `${getBrandLogoSvg(brand)}<span>${escHtml(brand)}</span>`;
  document.querySelectorAll(".custom-dropdown-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.brand === brand);
  });

  const brandCars = state.db.cars.filter((c) => c.brand === brand);
  const selModel = document.getElementById("selectModel");
  selModel.innerHTML = brandCars
    .map((c) => `<option value="${escHtml(c.id)}">${escHtml(c.model)} (${escHtml(c.category)})</option>`)
    .join("");

  const targetCarId =
    preferredCarId && brandCars.some((c) => c.id === preferredCarId) ? preferredCarId : brandCars[0].id;

  selectCar(targetCarId);
}

function selectCar(carId) {
  state.selectedCarId = carId;
  document.getElementById("selectModel").value = carId;
  state.selectedTrimIdx = 0;

  const car = getCurrentCar();
  const selYear = document.getElementById("selectYear");
  selYear.innerHTML = [...car.timeline]
    .reverse()
    .map((pt) => {
      const majorTxt = pt.is_major_change ? " ★大改款" : "";
      return `<option value="${pt.year}">${pt.year} 年式 (${escHtml(pt.gen_name)})${majorTxt}</option>`;
    })
    .join("");

  const defaultPt = car.timeline[Math.max(0, car.timeline.length - 3)];
  state.selectedYear = defaultPt.year;
  selYear.value = String(state.selectedYear);

  populateTrimSelect();
  renderAllCarViews();
}

function populateTrimSelect() {
  const gen = getSelectedGen();
  const selTrim = document.getElementById("selectTrim");
  const badge = document.getElementById("trimCountBadge");
  const hint = document.getElementById("trimHint");

  if (!gen || !gen.trims || !gen.trims.length) return;
  if (state.selectedTrimIdx >= gen.trims.length) {
    state.selectedTrimIdx = 0;
  }

  selTrim.innerHTML = gen.trims
    .map((t, idx) => `<option value="${idx}">${escHtml(t.trim_name)}</option>`)
    .join("");
  selTrim.value = String(state.selectedTrimIdx);

  if (gen.trims.length > 1) {
    badge.textContent = `${gen.trims.length} 種規格`;
    badge.style.display = "inline-block";
    hint.innerHTML = `<span>⚠</span><span>此世代有 <strong>${gen.trims.length}</strong> 種不同動力／編成規格（例如自然進氣、渦輪、油電或變速箱差異），請確認版本以比對正確的動力來源、新車售價與稅金資訊！</span>`;
    hint.classList.add("visible");
  } else {
    badge.style.display = "none";
    hint.classList.remove("visible");
  }
}

function getCurrentCar() {
  return state.db.cars.find((c) => c.id === state.selectedCarId);
}

function getSelectedPoint() {
  const car = getCurrentCar();
  return car.timeline.find((pt) => pt.year === state.selectedYear) || car.timeline[0];
}

function getSelectedGen() {
  const car = getCurrentCar();
  const pt = getSelectedPoint();
  return car.generations.find((g) => g.gen_id === pt.gen_id) || car.generations[0];
}

function getSelectedTrim() {
  const gen = getSelectedGen();
  return gen.trims[state.selectedTrimIdx] || gen.trims[0];
}

function getEffectiveMsrpWan(pt, gen, trim) {
  if (trim && Number.isFinite(Number(trim.msrp_wan)) && Number(trim.msrp_wan) > 0) {
    return Number(trim.msrp_wan);
  }
  return Number(pt?.msrp || 0);
}

function triggerAnim(elId) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.classList.remove("anim-enter");
  void el.offsetWidth;
  el.classList.add("anim-enter");
}

function renderAllCarViews() {
  if (!state.inAnalysis) return;
  syncAnalysisQuickSelectors();
  renderOverviewPage();
  renderSpecsPage();
  renderNewCarPage();
  renderIssuesPage();

  ["kpiGrid", "genEvolutionTimeline", "quickSpecsGrid", "newCarHighlightGrid", "currentIssuesStack"].forEach(triggerAnim);
}

function getRiskMeta(level) {
  if (level === "high") {
    return {
      badgeClass: "tag-risk-high",
      badgeText: "⚠ 含高風險歷史通病",
      shortText: "高風險通病",
      color: "var(--red)",
    };
  }
  if (level === "medium") {
    return {
      badgeClass: "tag-risk-med",
      badgeText: "● 需留意特定通病",
      shortText: "中風險留意",
      color: "var(--orange)",
    };
  }
  return {
    badgeClass: "tag-risk-low",
    badgeText: "✓ 機械體質穩健",
    shortText: "低風險穩健",
    color: "var(--green)",
  };
}

function renderOverviewPage() {
  const car = getCurrentCar();
  const pt = getSelectedPoint();
  const gen = getSelectedGen();
  const trim = getSelectedTrim();
  const genIndex = Math.max(0, car.generations.findIndex((g) => g.gen_id === gen.gen_id));
  const riskMeta = getRiskMeta(pt.alert_level);
  const effMsrp = getEffectiveMsrpWan(pt, gen, trim);
  const yrSpan = gen.years.length ? `${gen.years[0]}–${gen.years[gen.years.length - 1]}` : `${pt.year}`;

  document.getElementById("heroTitle").innerHTML = `
    ${getBrandLogoSvg(car.brand, true)}
    <span>${escHtml(car.brand)} ${escHtml(car.model)} ・ ${pt.year} 年式</span>
    <span class="tag-blue">${escHtml(gen.gen_name)}</span>
    <span class="tag-blue" style="background:var(--sage-soft);border-color:#C8DDD0;color:var(--blue-primary);">${escHtml(trim.trim_name)}</span>
  `;
  document.getElementById("heroSub").textContent = car.summary;

  const genCountBadge = `<span class="tag-blue">第 ${genIndex + 1} / ${car.generations.length} 世代</span>`;
  const majorBadge = pt.is_major_change ? `<span class="tag-major">★ 大改款年份</span>` : "";
  document.getElementById("heroBadges").innerHTML = `${genCountBadge}${majorBadge}<span class="${riskMeta.badgeClass}">${riskMeta.badgeText}</span>`;

  const ccDisplay = Number(trim.displacement_cc) === 0 ? "純電無排氣量" : `${Number(trim.displacement_cc).toLocaleString()} cc`;
  const hpShort = String(trim.horsepower || "").split("/")[0].trim();

  document.getElementById("kpiGrid").innerHTML = `
    <div class="kpi-box primary">
      <div class="kpi-label">歷代改款代數與世代跨度</div>
      <div class="kpi-value" style="color:var(--blue-dark);">第 ${genIndex + 1} 代 / 共 ${car.generations.length} 代</div>
      <div class="kpi-sub">${yrSpan} ・ ${gen.is_major_change ? "大改款世代" : "小改款世代"} (${gen.major_change_year})</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">動力規格與產地來源</div>
      <div class="kpi-value" style="font-size:1.18rem;color:var(--text-main);">${escHtml(ccDisplay)} ・ ${escHtml(hpShort)}</div>
      <div class="kpi-sub">${escHtml(trim.engine_code)} ｜ ${escHtml(gen.origin)}</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">當初新車資訊 (MSRP / 稅金)</div>
      <div class="kpi-value" style="color:var(--blue-primary);">${effMsrp.toFixed(1)} 萬元</div>
      <div class="kpi-sub">${pt.year} 年式新車定價 ｜ 年稅 ${Number(trim.annual_tax_ntd || 0).toLocaleString()} 元</div>
    </div>
    <div class="kpi-box">
      <div class="kpi-label">二手歷史通病風險</div>
      <div class="kpi-value" style="font-size:1.25rem;color:${riskMeta.color};">${riskMeta.shortText}</div>
      <div class="kpi-sub">本世代收錄 ${(gen.common_issues || []).length} 項常見問題與檢修重點</div>
    </div>
  `;

  renderPhotoStrip();
  renderEvolutionTimeline();
}

function renderPhotoStrip() {
  const car = getCurrentCar();
  const currentGen = getSelectedGen();
  const stripEl = document.getElementById("photoStrip");

  stripEl.innerHTML = car.generations
    .map((g, idx) => {
      const yr = `${g.years[0]}–${g.years[g.years.length - 1]}`;
      const active = g.gen_id === currentGen.gen_id ? "active" : "";
      const changeTag = g.is_major_change ? "大改款" : "小改款";
      return `
        <div class="gen-photo-card ${active}" onclick="jumpToGen('${escHtml(g.gen_id)}')">
          <div class="gen-photo-wrap">
            <span class="gen-photo-badge">第 ${idx + 1} 代 · ${changeTag}</span>
            <img id="img-${escHtml(g.gen_id)}" class="gen-photo-thumb" alt="${escHtml(car.brand)} ${escHtml(car.model)} ${escHtml(g.gen_name)}" />
          </div>
          <div class="gen-photo-body">
            <div class="gen-photo-name">${escHtml(g.gen_name)}</div>
            <div class="gen-photo-years">${yr} ｜ ${escHtml(g.origin)}</div>
            <div class="gen-photo-credit" id="credit-${escHtml(g.gen_id)}">載入圖片中...</div>
          </div>
        </div>
      `;
    })
    .join("");

  car.generations.forEach((g) => loadGenPhoto(g));
}

function loadGenPhoto(gen) {
  const imgEl = document.getElementById(`img-${gen.gen_id}`);
  const creditEl = document.getElementById(`credit-${gen.gen_id}`);
  if (!imgEl || !creditEl) return;

  const localUrl = `assets/cars/${gen.gen_id}.jpg`;
  imgEl.onload = () => {
    if (!imgEl.src.endsWith("placeholder.svg")) {
      creditEl.textContent = "實車 / 原廠世代圖鑑";
    }
  };
  imgEl.onerror = () => {
    imgEl.onerror = null;
    imgEl.src = "assets/cars/placeholder.svg";
    creditEl.textContent = `待補世代圖片 (${gen.gen_id}.jpg)`;
  };
  imgEl.src = localUrl;
}

function renderEvolutionTimeline() {
  const car = getCurrentCar();
  const currentGen = getSelectedGen();
  const container = document.getElementById("genEvolutionTimeline");

  container.innerHTML = car.generations
    .map((g, idx) => {
      const yr = `${g.years[0]}–${g.years[g.years.length - 1]}`;
      const isActive = g.gen_id === currentGen.gen_id;
      const riskMeta = getRiskMeta(g.depreciation_alert?.level);
      const changeBadge = g.is_major_change
        ? `<span class="tag-major">★ ${g.major_change_year} 大改款</span>`
        : `<span class="tag-blue">● ${g.major_change_year} 小改款</span>`;

      const msrps = (g.trims || []).map((t) => Number(t.msrp_wan)).filter((n) => Number.isFinite(n) && n > 0);
      const msrpLabel = msrps.length
        ? msrps.length === 1 || Math.min(...msrps) === Math.max(...msrps)
          ? `當年新車 ${msrps[0].toFixed(1)} 萬`
          : `當年新車 ${Math.min(...msrps).toFixed(1)}–${Math.max(...msrps).toFixed(1)} 萬`
        : "";

      return `
        <div class="evo-card ${isActive ? "active" : ""}" onclick="jumpToGen('${escHtml(g.gen_id)}')">
          <div class="evo-card-top">
            <div class="evo-title-group">
              <span class="evo-gen-index">第 ${idx + 1} 代</span>
              <span class="evo-gen-name">${escHtml(g.gen_name)}</span>
              ${changeBadge}
              <span class="${riskMeta.badgeClass}">${riskMeta.shortText}</span>
            </div>
            <span class="evo-year-span">${yr}${msrpLabel ? ` ・ ${msrpLabel}` : ""}</span>
          </div>
          <div class="evo-meta-row">
            <span class="evo-meta-chip"><strong>產地來源：</strong>${escHtml(g.origin)}</span>
            <span class="evo-meta-chip"><strong>底盤平台：</strong>${escHtml(g.platform)}</span>
            <span class="evo-meta-chip"><strong>收錄通病：</strong>${(g.common_issues || []).length} 項</span>
          </div>
          <div class="evo-note">${escHtml(g.major_change_note)}</div>
          <div class="evo-trims-row">
            ${(g.trims || [])
              .map(
                (t) =>
                  `<span class="evo-trim-chip">${escHtml(t.trim_name)}（${escHtml(t.engine_code)} · ${escHtml(t.transmission)}）</span>`
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderSpecsPage() {
  const car = getCurrentCar();
  const gen = getSelectedGen();
  const trim = getSelectedTrim();
  const powerType = getTrimPowertrainType(car, trim);
  const powerLabel = powerType === "ev" ? "純電動力 (BEV)" : powerType === "hybrid" ? "油電混合 / 輕油電" : "純內燃機燃油";

  document.getElementById("specsTrimPills").innerHTML = gen.trims
    .map(
      (t, i) =>
        `<button type="button" class="mode-pill ${i === state.selectedTrimIdx ? "active" : ""}" onclick="switchTrim(${i})">${escHtml(t.trim_name)}</button>`
    )
    .join("");

  const quickItems = [
    ["引擎代號 / 形式", trim.engine_code],
    ["排氣量 / 最大馬力", `${Number(trim.displacement_cc) === 0 ? "純電 (0 cc)" : trim.displacement_cc + " cc"} ・ ${trim.horsepower}`],
    ["最大扭力", trim.torque],
    ["變速箱架構", trim.transmission],
    ["底盤平台來源", gen.platform],
    ["生產產地與導入來源", gen.origin],
  ];

  document.getElementById("quickSpecsGrid").innerHTML = quickItems
    .map(
      ([k, v]) => `
      <div class="qspec-item">
        <div class="qspec-k">${escHtml(k)}</div>
        <div class="qspec-v">${escHtml(v)}</div>
      </div>
    `
    )
    .join("");

  const fullRows = [
    ["動力編成版本", trim.trim_name],
    ["動力能源型態", powerLabel],
    ["引擎代號 / 結構", trim.engine_code],
    ["排氣量", Number(trim.displacement_cc) === 0 ? "0 cc（純電驅動）" : `${Number(trim.displacement_cc).toLocaleString()} cc`],
    ["最大馬力", trim.horsepower],
    ["最大扭力", trim.torque],
    ["變速箱系統", trim.transmission],
    ["驅動方式", trim.drivetrain],
    ["前後懸吊架構", trim.suspension],
    ["底盤平台來源", gen.platform],
    ["生產產地 / 導入來源", gen.origin],
    ["台灣法定牌燃稅", `${Number(trim.annual_tax_ntd || 0).toLocaleString()} 元 / 年`],
  ];

  document.getElementById("specsFullGrid").innerHTML = fullRows
    .map(
      ([k, v]) => `
      <div class="spec-cell">
        <div class="spec-cell-k">${escHtml(k)}</div>
        <div class="spec-cell-v">${escHtml(v)}</div>
      </div>
    `
    )
    .join("");

  const tableRows = car.generations
    .map((g, idx) => {
      const yr = `${g.years[0]}–${g.years[g.years.length - 1]}`;
      const isSelGen = g.gen_id === gen.gen_id;
      return (g.trims || [])
        .map((t, tIdx) => {
          const activeRow = isSelGen && tIdx === state.selectedTrimIdx ? "row-selected" : "";
          return `
            <tr class="${activeRow} trim-row-clickable" onclick="jumpToGenAndTrim('${escHtml(g.gen_id)}', ${tIdx})">
              <td><strong>第 ${idx + 1} 代</strong> ${escHtml(g.gen_name)}<br><small style="color:var(--text-muted);">${yr}</small></td>
              <td>${escHtml(g.origin)}</td>
              <td>${escHtml(g.platform)}</td>
              <td><strong>${escHtml(t.trim_name)}</strong></td>
              <td>${escHtml(t.engine_code)}</td>
              <td>${escHtml(t.transmission)}</td>
              <td>${escHtml(t.horsepower)}<br><small style="color:var(--text-muted);">${escHtml(t.torque)}</small></td>
            </tr>
          `;
        })
        .join("");
    })
    .join("");

  document.getElementById("powertrainHistoryWrap").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>世代 / 年份</th>
          <th>產地來源</th>
          <th>底盤平台</th>
          <th>動力版本</th>
          <th>引擎代號 / 形式</th>
          <th>變速箱</th>
          <th>馬力 / 扭力</th>
        </tr>
      </thead>
      <tbody>${tableRows}</tbody>
    </table>
  `;
}

function renderNewCarPage() {
  const car = getCurrentCar();
  const pt = getSelectedPoint();
  const gen = getSelectedGen();
  const trim = getSelectedTrim();
  const effMsrp = getEffectiveMsrpWan(pt, gen, trim);
  const yrSpan = gen.years.length ? `${gen.years[0]}–${gen.years[gen.years.length - 1]}` : `${pt.year}`;

  const msrps = (gen.trims || []).map((t) => Number(t.msrp_wan)).filter((n) => Number.isFinite(n) && n > 0);
  const msrpRangeText =
    msrps.length > 1 && Math.min(...msrps) !== Math.max(...msrps)
      ? `同世代新車價帶 ${Math.min(...msrps).toFixed(1)} ~ ${Math.max(...msrps).toFixed(1)} 萬`
      : `此世代共 ${(gen.trims || []).length} 種動力編成`;

  document.getElementById("newCarHighlightGrid").innerHTML = `
    <div class="newcar-stat-card primary">
      <div class="newcar-stat-k">當初新車官方定價 (MSRP)</div>
      <div class="newcar-stat-v" style="color:var(--blue-dark);">${effMsrp.toFixed(1)} 萬元</div>
      <div class="newcar-stat-sub">${pt.year} 年式・${escHtml(trim.trim_name)}（${msrpRangeText}）</div>
    </div>
    <div class="newcar-stat-card">
      <div class="newcar-stat-k">販售世代與出廠區間</div>
      <div class="newcar-stat-v">${yrSpan}</div>
      <div class="newcar-stat-sub">${escHtml(gen.gen_name)} ・ ${escHtml(gen.origin)}</div>
    </div>
    <div class="newcar-stat-card">
      <div class="newcar-stat-k">原廠公布平均油耗 / 能耗</div>
      <div class="newcar-stat-v">${escHtml(trim.fuel_economy)}</div>
      <div class="newcar-stat-sub">年牌照稅 + 燃料費 ${Number(trim.annual_tax_ntd || 0).toLocaleString()} 元</div>
    </div>
    <div class="newcar-stat-card">
      <div class="newcar-stat-k">車身尺碼與軸距</div>
      <div class="newcar-stat-v" style="font-size:0.96rem;line-height:1.4;">${escHtml(trim.dimensions)}</div>
      <div class="newcar-stat-sub">出廠安全：${escHtml(trim.safety)}</div>
    </div>
  `;

  document.getElementById("newCarTrimsTitle").textContent = `${gen.gen_name} 當年新車編成規格一覽`;

  document.getElementById("newCarTrimsTableWrap").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>編成版本</th>
          <th>當初新車定價</th>
          <th>引擎 / 排氣量</th>
          <th>動力輸出</th>
          <th>變速箱</th>
          <th>官方油耗</th>
          <th>出廠安全配備</th>
          <th>年度稅金</th>
        </tr>
      </thead>
      <tbody>
        ${(gen.trims || [])
          .map((t, idx) => {
            const active = idx === state.selectedTrimIdx ? "row-selected" : "";
            const msrpTxt = Number.isFinite(Number(t.msrp_wan)) ? `${Number(t.msrp_wan).toFixed(1)} 萬` : "依年式規格";
            const ccTxt = Number(t.displacement_cc) === 0 ? "純電" : `${t.displacement_cc} cc`;
            return `
              <tr class="${active} trim-row-clickable" onclick="switchTrim(${idx})">
                <td><strong>${escHtml(t.trim_name)}</strong></td>
                <td style="color:var(--blue-dark);font-weight:700;">${msrpTxt}</td>
                <td>${escHtml(t.engine_code)}<br><small style="color:var(--text-muted);">${ccTxt}</small></td>
                <td>${escHtml(t.horsepower)}<br><small style="color:var(--text-muted);">${escHtml(t.torque)}</small></td>
                <td>${escHtml(t.transmission)}</td>
                <td>${escHtml(t.fuel_economy)}</td>
                <td style="white-space:normal;min-width:150px;">${escHtml(t.safety)}</td>
                <td>${Number(t.annual_tax_ntd || 0).toLocaleString()} 元</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;

  const genMap = new Map(car.generations.map((g) => [g.gen_id, g]));
  document.getElementById("newCarTimelineWrap").innerHTML = `
    <table>
      <thead>
        <tr>
          <th>出廠年份</th>
          <th>所屬世代</th>
          <th>改款節點</th>
          <th>當初新車基準價</th>
          <th>底盤平台</th>
          <th>產地來源</th>
        </tr>
      </thead>
      <tbody>
        ${car.timeline
          .map((row) => {
            const rowGen = genMap.get(row.gen_id) || {};
            const isSel = row.year === state.selectedYear;
            const nodeLabel = row.is_major_change
              ? '<span class="tag-major">★ 大改款首年</span>'
              : row.year === rowGen.major_change_year
              ? '<span class="tag-blue">● 小改款年式</span>'
              : "年式沿用";
            return `
              <tr class="${isSel ? "row-selected" : ""} trim-row-clickable" onclick="jumpToYear(${row.year})">
                <td><strong>${row.year}</strong></td>
                <td>${escHtml(row.gen_name)}</td>
                <td>${nodeLabel}</td>
                <td style="color:var(--blue-dark);font-weight:700;">${Number(row.msrp).toFixed(1)} 萬</td>
                <td>${escHtml(rowGen.platform || "")}</td>
                <td>${escHtml(rowGen.origin || "")}</td>
              </tr>
            `;
          })
          .join("")}
      </tbody>
    </table>
  `;
}

function renderIssuesPage() {
  const car = getCurrentCar();
  const pt = getSelectedPoint();
  const gen = getSelectedGen();
  const trim = getSelectedTrim();
  const alert = gen.depreciation_alert || {};
  const riskMeta = getRiskMeta(alert.level);

  const ytDesc = document.getElementById("detailYoutubeDesc");
  if (ytDesc) {
    ytDesc.textContent = `延伸觀看 ${car.brand} ${car.model}（${gen.gen_name}）實車世代拆解與常見通病解析影片`;
  }

  const banner = document.getElementById("currentIssueBanner");
  banner.className = `issue-summary-banner ${alert.level || "low"}`;
  banner.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
      <span class="${riskMeta.badgeClass}">${riskMeta.badgeText}</span>
      <strong>${escHtml(gen.gen_name)} 常見問題與體質總評：${escHtml(alert.title || "")}</strong>
    </div>
    <div style="color:var(--text-sub);">${escHtml(alert.reason || "")}</div>
  `;

  document.getElementById("currentIssuesStack").innerHTML = (gen.common_issues || [])
    .map((iss) => renderIssueRowHtml(iss))
    .join("");

  document.getElementById("allGensIssuesList").innerHTML = car.generations
    .map((g, idx) => {
      const yr = `${g.years[0]}–${g.years[g.years.length - 1]}`;
      const isCur = g.gen_id === gen.gen_id;
      const gRisk = getRiskMeta(g.depreciation_alert?.level);
      return `
        <div class="gen-issue-group ${isCur ? "active" : ""}">
          <div class="gen-issue-head">
            <div class="evo-title-group">
              <span class="evo-gen-index">第 ${idx + 1} 代</span>
              <strong>${escHtml(g.gen_name)} (${yr})</strong>
              <span class="${gRisk.badgeClass}">${gRisk.shortText}</span>
            </div>
            ${
              isCur
                ? `<span class="tag-major">目前檢視世代</span>`
                : `<button type="button" class="mode-pill" onclick="jumpToGen('${escHtml(g.gen_id)}')">切換至此世代</button>`
            }
          </div>
          <div class="issues-stack">
            ${(g.common_issues || []).map((iss) => renderIssueRowHtml(iss)).join("")}
          </div>
        </div>
      `;
    })
    .join("");

  renderAgeChecklist(car, pt, gen, trim);

  document.getElementById("sourcesGrid").innerHTML = ARCHIVE_SOURCES.map(
    (s) => `
      <div class="gen-card" style="cursor:default;">
        <strong style="color:var(--blue-dark);">${escHtml(s.name)}</strong>
        <div style="font-size:0.78rem;color:var(--green);margin:3px 0 6px;">${escHtml(s.type)} ・ ${escHtml(s.credibility)}</div>
        <div style="font-size:0.82rem;color:var(--text-sub);">${escHtml(s.description)}</div>
      </div>
    `
  ).join("");
}

function renderIssueRowHtml(iss) {
  const cls = iss.severity === "高風險" ? "high" : iss.severity === "中風險" ? "med" : "low";
  return `
    <div class="issue-row ${cls}">
      <div class="issue-row-top">
        <span>${escHtml(iss.part)}</span>
        <span class="tag-blue">${escHtml(iss.severity)} ・ 好發 ${escHtml(iss.mileage_range)}</span>
      </div>
      <div class="issue-row-meta">
        <div><strong>典型症狀：</strong>${escHtml(iss.symptom)}</div>
        <div><strong>修繕項目與常見處理：</strong><span style="color:var(--orange);font-weight:700;">${escHtml(iss.repair_cost_ntd)}</span></div>
        <div><strong>看車避坑建議：</strong><span style="color:var(--green);font-weight:700;">${escHtml(iss.advice)}</span></div>
      </div>
    </div>
  `;
}

function renderAgeChecklist(car, pt, gen, trim) {
  const age = Math.max(1, 2026 - Number(pt.year));
  const powerType = getTrimPowertrainType(car, trim);
  const trans = String(trim.transmission || "");
  document.getElementById("ageChecklistTitle").textContent =
    `依車齡 (${pt.year} 年式・約 ${age} 年車) 與動力結構：二手看車必檢項目`;

  const checks = [];
  checks.push({
    tag: "交車基礎檢查",
    title: "全車油水、濾芯與保養週期核對",
    desc: "確認原廠／保養廠工單紀錄，重點檢查機油乳化狀況、變速箱油更換週期、煞車油含水量與冷卻副水箱液位。",
  });

  if (age >= 4) {
    checks.push({
      tag: `車齡 ${age} 年以上`,
      title: "輪胎年份、煞車來令與電瓶健康度",
      desc: "核對四輪製造週期 (DOT) 是否超過 4 年硬化龜裂，確認煞車碟盤吃溝深度與發電機/電瓶冷啟動電壓。",
    });
  }

  if (age >= 7) {
    checks.push({
      tag: `車齡 ${age} 年以上`,
      title: "底盤橡膠鐵套、避震器與引擎腳",
      desc: "頂高檢查三角架鐵套裂紋、避震器桶身滲油、李仔串異音與怠速引擎腳震動，這類橡膠老化極影響行路質感。",
    });
  }

  if (age >= 10) {
    checks.push({
      tag: `車齡 ${age} 年以上高齡車`,
      title: "冷卻水管路、節溫器座與環保線組",
      desc: "塑膠水管接頭、副水箱與水箱散熱鰭片隨年份脆化，冷車試駕後觀察是否有滲水跡象與冷氣壓縮機異音。",
    });
  }

  if (/雙離合|DCT|DSG|PDK|PowerShift/i.test(trans)) {
    checks.push({
      tag: "雙離合變速箱重點",
      title: "冷車換檔頓挫、離合器磨耗與閥體診斷",
      desc: "低速蠕行與 1-2-3 檔切換測試有無抖動、打滑或跳檔延遲，並以診斷電腦讀取離合器行程與閥體蓄壓數據。",
    });
  } else if (/CVT/i.test(trans)) {
    checks.push({
      tag: "CVT 無段變速重點",
      title: "加速異音、電磁閥鎖定與油溫散熱",
      desc: "大腳加速時聽有無鋼帶高頻嘯叫聲、起步有無頓挫，並確認前車主是否有依里程落實 CVT 專用油更換。",
    });
  }

  if (/渦輪|Turbo|TSI|EcoBoost|T-GDi/i.test(`${trim.engine_code} ${trim.trim_name}`)) {
    checks.push({
      tag: "渦輪增壓引擎重點",
      title: "渦輪管路滲油、高壓油泵與進氣積碳",
      desc: "檢查渦輪進氣管與中冷器接頭油氣、冷啟動轉速穩定度，直噴車款另留意高壓油泵與進氣門積碳清積狀況。",
    });
  }

  if (powerType === "hybrid") {
    checks.push({
      tag: "油電混合動力重點",
      title: "高壓大電池健康度 (SOH) 與冷卻風扇",
      desc: "讀取各電池模組壓差與壽命狀態，檢查後座/行李廂大電池進氣濾網是否積塵阻塞，確認煞車蓄壓泵有無異常頻繁作響。",
    });
  } else if (powerType === "ev") {
    checks.push({
      tag: "純電動車 EV 重點",
      title: "動力電池 SOH 衰減、電池護板與熱泵閥體",
      desc: "確認原廠電池保固里程與剩餘健康度 (SOH)、底盤電池下護板有無托底撞擊傷痕，並測試快慢充孔鎖定與熱管理運作。",
    });
  }

  document.getElementById("ageInspectionGrid").innerHTML = checks
    .map(
      (c) => `
      <div class="checklist-card">
        <span class="checklist-card-tag">${escHtml(c.tag)}</span>
        <div class="checklist-card-title">${escHtml(c.title)}</div>
        <div class="checklist-card-desc">${escHtml(c.desc)}</div>
      </div>
    `
    )
    .join("");
}

function switchTrim(idx) {
  state.selectedTrimIdx = idx;
  const selTrim = document.getElementById("selectTrim");
  if (selTrim) selTrim.value = String(idx);
  renderAllCarViews();
}

function jumpToGen(genId) {
  const car = getCurrentCar();
  const gen = car.generations.find((g) => g.gen_id === genId);
  if (gen && gen.years.length) {
    state.selectedYear = gen.years[0];
    document.getElementById("selectYear").value = String(state.selectedYear);
    state.selectedTrimIdx = 0;
    populateTrimSelect();
    renderAllCarViews();
  }
}

function jumpToGenAndTrim(genId, trimIdx) {
  const car = getCurrentCar();
  const gen = car.generations.find((g) => g.gen_id === genId);
  if (gen && gen.years.length) {
    state.selectedYear = gen.years[0];
    document.getElementById("selectYear").value = String(state.selectedYear);
    state.selectedTrimIdx = trimIdx;
    populateTrimSelect();
    renderAllCarViews();
  }
}

function jumpToYear(year) {
  state.selectedYear = Number(year);
  document.getElementById("selectYear").value = String(state.selectedYear);
  state.selectedTrimIdx = 0;
  populateTrimSelect();
  renderAllCarViews();
}

function classifyOriginGroup(originStr) {
  const s = String(originStr || "");
  if (/台灣國產/.test(s)) return "tw";
  if (/日本/.test(s)) return "jp";
  if (/德國|英國|捷克|法國|義大利|瑞典|匈牙利|歐洲|荷蘭|比利時|葡萄牙|西班牙|斯洛伐克|波蘭/.test(s)) {
    return "eu";
  }
  return "other";
}

function shortenOrigin(originStr) {
  const s = String(originStr || "");
  if (/台灣國產/.test(s)) return "台灣國產";
  if (/日本/.test(s)) return "日本進口";
  if (/德國/.test(s)) return "德國進口";
  if (/捷克/.test(s)) return "捷克進口";
  if (/英國/.test(s)) return "英國進口";
  if (/法國/.test(s)) return "法國進口";
  if (/瑞典/.test(s)) return "瑞典進口";
  if (/韓國/.test(s)) return "韓國進口";
  if (/美國/.test(s)) return "美國進口";
  if (/泰國/.test(s)) return "泰國進口";
  return s.split("（")[0].slice(0, 10) || "原廠規格";
}

function renderCatalogOverviewTable() {
  if (!state.db) return;
  const q = (document.getElementById("overviewSearchInput")?.value || "").trim().toLowerCase();
  const riskFilter = document.getElementById("overviewRiskFilter")?.value || "all";

  const rows = state.db.cars
    .map((c) => {
      const latestGen = c.generations[c.generations.length - 1];
      const latestTrim = (latestGen.trims || [])[0] || {};
      const hasHigh = c.generations.some((g) => g.depreciation_alert?.level === "high");
      const hasMed = c.generations.some((g) => g.depreciation_alert?.level === "medium");
      const maxRisk = hasHigh ? "high" : hasMed ? "medium" : "low";
      const totalIssues = c.generations.reduce((acc, g) => acc + (g.common_issues || []).length, 0);

      const allMsrps = c.generations
        .flatMap((g) => (g.trims || []).map((t) => Number(t.msrp_wan)))
        .filter((n) => Number.isFinite(n) && n > 0);
      const msrpRange = allMsrps.length
        ? Math.min(...allMsrps) === Math.max(...allMsrps)
          ? `${Math.min(...allMsrps).toFixed(1)} 萬`
          : `${Math.min(...allMsrps).toFixed(1)} ~ ${Math.max(...allMsrps).toFixed(1)} 萬`
        : "依年式規格";

      const origins = [...new Set(c.generations.map((g) => shortenOrigin(g.origin)))].join(" / ");
      const searchText = [
        c.brand,
        BRAND_ZH_MAP[c.brand] || "",
        c.model,
        c.model_zh,
        c.category,
        ...c.generations.map((g) => `${g.gen_name} ${g.origin} ${g.platform}`),
        ...c.generations.flatMap((g) => (g.trims || []).map((t) => `${t.engine_code} ${t.transmission}`)),
      ]
        .join(" ")
        .toLowerCase();

      return {
        id: c.id,
        brand: c.brand,
        model: c.model,
        category: c.category,
        genCount: c.generations.length,
        latestGenName: latestGen.gen_name,
        latestYears: latestGen.years.length ? `${latestGen.years[0]}–${latestGen.years[latestGen.years.length - 1]}` : "",
        origins,
        powerSummary: `${latestTrim.engine_code || ""} · ${latestTrim.transmission || ""}`,
        msrpRange,
        maxRisk,
        totalIssues,
        searchText,
      };
    })
    .filter((r) => {
      if (q && !r.searchText.includes(q)) return false;
      if (riskFilter === "low" && r.maxRisk !== "low") return false;
      if (riskFilter === "medium" && r.maxRisk !== "medium") return false;
      if (riskFilter === "high" && r.maxRisk !== "high") return false;
      return true;
    })
    .sort((a, b) => a.brand.localeCompare(b.brand, "en", { sensitivity: "base" }) || a.model.localeCompare(b.model, "en"));

  document.getElementById("catalogTableBody").innerHTML = rows.length
    ? rows
        .map((r) => {
          const riskBadge =
            r.maxRisk === "high"
              ? `<span class="tag-risk-high">含高風險通病 (${r.totalIssues}項)</span>`
              : r.maxRisk === "medium"
              ? `<span class="tag-risk-med">需留意通病 (${r.totalIssues}項)</span>`
              : `<span class="tag-risk-low">低風險穩健 (${r.totalIssues}項)</span>`;
          return `
            <tr>
              <td><strong>${escHtml(r.brand)} ${escHtml(r.model)}</strong></td>
              <td>${escHtml(r.category)}</td>
              <td><strong>${r.genCount} 個世代</strong><br><small style="color:var(--text-muted);">最新：${escHtml(r.latestGenName)} (${r.latestYears})</small></td>
              <td>${escHtml(r.origins)}<br><small style="color:var(--text-muted);">${escHtml(r.powerSummary)}</small></td>
              <td style="color:var(--blue-dark);font-weight:700;">${escHtml(r.msrpRange)}</td>
              <td>${riskBadge}</td>
              <td><button type="button" class="mode-pill" onclick="pickFromOverview('${escHtml(r.brand)}','${escHtml(r.id)}')">查看圖鑑</button></td>
            </tr>
          `;
        })
        .join("")
    : `<tr><td colspan="7" style="text-align:center;color:var(--text-sub);padding:20px;">沒有符合條件的車款，請調整關鍵字或風險篩選條件。</td></tr>`;
}

function pickFromOverview(brand, carId) {
  selectBrand(brand, carId);
  enterAnalysisScreen("overview");
}

function parseMaxHp(hpStr) {
  const str = String(hpStr || "");
  const hpMatches = [...str.matchAll(/(\d+(?:\.\d+)?)\s*(?:ps|hp|匹)/gi)];
  if (hpMatches.length) {
    return Math.max(...hpMatches.map((m) => parseFloat(m[1])));
  }
  const nums = str.match(/(\d+(?:\.\d+)?)/g);
  if (!nums) return 0;
  return Math.max(...nums.map((n) => parseFloat(n)));
}

function matchBodyCategory(category, filterVal) {
  if (filterVal === "all") return true;
  if (filterVal === "小車") return /小車|掀背|小型|迷你/.test(category) && !/休旅|SUV|越野/.test(category);
  if (filterVal === "房車") return /房車|轎跑/.test(category) && !/休旅/.test(category);
  if (filterVal === "休旅") return /休旅|跑旅|轎旅|SUV|MPV|CUV|越野/.test(category);
  if (filterVal === "跑車旅行") return /敞篷|跑車|旅行車|獵跑/.test(category);
  if (filterVal === "皮卡商用") return /皮卡|Pickup|商用|商旅|露營/.test(category);
  return true;
}

function getTrimTransmissionType(trim) {
  const rawTrans = String(trim.transmission || "").trim();
  const isManual = /(?:^|\b|\d)MT\b|手排|manual/i.test(rawTrans) && !/AMT|自手排/i.test(rawTrans);
  return isManual ? "manual" : "auto";
}

function getTrimPowertrainType(car, trim) {
  const cc = Number(trim.displacement_cc ?? -1);
  const signature = `${car.category || ""} ${trim.engine_code || ""} ${trim.trim_name || ""}`;
  if (/\b(BEV|EV)\b|純電|電動車|電動馬達|Single-Speed|單速/i.test(signature) || (cc === 0 && !/hybrid|油電/i.test(signature))) {
    return "ev";
  }
  if (/hybrid|油電|PHEV|HEV|MHEV|e:HEV|THS|48V|輕油電/i.test(signature)) {
    return "hybrid";
  }
  return "ice";
}

function renderSmartFinder() {
  if (!state.db) return;
  const goal = document.getElementById("finderGoal").value;
  const body = document.getElementById("finderBody").value;
  const originFilter = document.getElementById("finderOrigin")?.value || "all";
  const maxCc = parseInt(document.getElementById("finderMaxCc").value, 10) || 9999;
  const transFilter = document.getElementById("finderTransmission")?.value || "all";
  const powerFilter = document.getElementById("finderPowertrain")?.value || "all";

  const minHp = parseFloat(document.getElementById("finderHpMin").value);
  const maxHp = parseFloat(document.getElementById("finderHpMax").value);
  const hMin = Number.isFinite(minHp) ? minHp : 0;
  const hMax = Number.isFinite(maxHp) ? maxHp : Infinity;

  const minYear = parseInt(document.getElementById("finderYearMin").value, 10);
  const maxYear = parseInt(document.getElementById("finderYearMax").value, 10);
  const yMin = Number.isFinite(minYear) ? minYear : 2000;
  const yMax = Number.isFinite(maxYear) ? maxYear : 2026;

  const riskScore = { low: 0, medium: 1, high: 2 };
  const matches = [];

  state.db.cars.forEach((car) => {
    if (!matchBodyCategory(car.category, body)) return;

    car.generations.forEach((gen) => {
      if (originFilter !== "all" && classifyOriginGroup(gen.origin) !== originFilter) return;
      const lvl = gen.depreciation_alert?.level || "low";
      if (goal === "no-high-risk" && lvl === "high") return;
      if (goal === "low-risk" && lvl !== "low") return;

      (gen.trims || []).forEach((trim, trimIdx) => {
        const trimTransType = getTrimTransmissionType(trim);
        const trimPowerType = getTrimPowertrainType(car, trim);
        if (transFilter !== "all" && trimTransType !== transFilter) return;
        if (powerFilter !== "all" && trimPowerType !== powerFilter) return;

        const hp = parseMaxHp(trim.horsepower);
        const parsedCc = parseInt(trim.displacement_cc, 10);
        const cc = Number.isFinite(parsedCc) ? parsedCc : 1800;
        if (hp < hMin || hp > hMax) return;
        if (trimPowerType !== "ev" && cc > maxCc) return;
        if (goal === "easy-own" && (cc > 1800 || lvl === "high")) return;

        if (goal === "handling") {
          const isHandling =
            /多連桿|雙A臂|運動|Sport|GTI|ST|後驅|FR|手排|敞篷|跑車|渦輪/.test(
              `${car.category} ${trim.trim_name} ${trim.suspension} ${trim.transmission} ${trim.drivetrain}`
            );
          if (!isHandling) return;
        }
        if (goal === "comfort") {
          const isComfort =
            /房車|休旅|SUV|MPV|CVT|自排|油電|Hybrid|e:HEV/.test(
              `${car.category} ${trim.trim_name} ${trim.transmission}`
            ) && !/純手排|跑車/.test(`${car.category} ${trim.transmission}`);
          if (!isComfort) return;
        }

        const validPts = (gen.year_points || []).filter((pt) => pt.year >= yMin && pt.year <= yMax);
        if (validPts.length) {
          const bestPt = validPts[validPts.length - 1];
          const msrp = getEffectiveMsrpWan(bestPt, gen, trim);
          matches.push({
            car,
            gen,
            trim,
            trimIdx,
            year: bestPt.year,
            msrp,
            riskRank: riskScore[lvl] ?? 1,
            riskLevel: lvl,
            hp,
            cc,
          });
        }
      });
    });
  });

  const sortMode = document.getElementById("finderSort")?.value || "default";
  matches.sort((a, b) => {
    switch (sortMode) {
      case "year-desc":
        return b.year - a.year || a.riskRank - b.riskRank;
      case "year-asc":
        return a.year - b.year || a.riskRank - b.riskRank;
      case "msrp-asc":
        return a.msrp - b.msrp || b.year - a.year;
      case "msrp-desc":
        return b.msrp - a.msrp || b.year - a.year;
      case "hp-desc":
        return b.hp - a.hp || b.year - a.year;
      case "hp-asc":
        return a.hp - b.hp || b.year - a.year;
      case "cc-asc":
        return a.cc - b.cc || b.year - a.year;
      case "cc-desc":
        return b.cc - a.cc || b.year - a.year;
      default:
        return b.year - a.year || a.riskRank - b.riskRank;
    }
  });

  document.getElementById("finderResultCount").textContent =
    `共找到 ${matches.length} 筆符合條件的世代與動力版本組合（點擊任一卡片進入歷代與通病圖鑑）`;

  const grid = document.getElementById("finderResultsGrid");
  if (!matches.length) {
    grid.innerHTML = `<div style="color:var(--text-sub);font-size:0.88rem;padding:14px 0;">目前條件較嚴格，建議稍微放寬產地、馬力或年份範圍。</div>`;
    return;
  }

  grid.innerHTML = matches
    .slice(0, 60)
    .map((m) => {
      const riskPill =
        m.riskLevel === "low"
          ? `<span class="finder-verified-pill">低風險體質</span>`
          : m.riskLevel === "medium"
          ? `<span class="finder-verified-pill" style="background:#FFFBEB;border-color:#FDE68A;color:#B45309;">需留意通病</span>`
          : `<span class="finder-verified-pill" style="background:#FEF2F2;border-color:#FECACA;color:#991B1B;">含高風險通病</span>`;
      const powerText = m.cc === 0 ? `${m.hp} ps · 純電` : `${m.hp} ps · ${m.cc} cc`;
      const yrSpan = m.gen.years.length ? `${m.gen.years[0]}–${m.gen.years[m.gen.years.length - 1]}` : `${m.year}`;
      return `
      <button type="button" class="finder-card" onclick="pickFromFinder('${escHtml(m.car.brand)}','${escHtml(m.car.id)}',${m.year},${m.trimIdx})">
        <div class="finder-card-photo">
          ${riskPill}
          <img src="assets/cars/${escHtml(m.gen.gen_id)}.jpg" alt="${escHtml(m.car.brand)} ${escHtml(m.car.model)}" loading="lazy" onerror="this.onerror=null;this.src='assets/cars/placeholder.svg';" />
        </div>
        <div class="finder-card-top">
          <div>
            <div class="finder-card-title">${escHtml(m.car.brand)} ${escHtml(m.car.model)} · ${escHtml(m.trim.trim_name)}</div>
            <div class="finder-card-trim-pill">${escHtml(m.gen.gen_name)}</div>
          </div>
          <div class="finder-card-price" title="當初新車官方定價">新車 ${m.msrp.toFixed(1)} 萬</div>
        </div>
        <div class="finder-card-metrics">
          <div class="finder-metric-item">
            <span class="finder-metric-label">世代年份</span>
            <span>${yrSpan}</span>
          </div>
          <div class="finder-metric-item">
            <span class="finder-metric-label">產地來源</span>
            <span>${escHtml(shortenOrigin(m.gen.origin))}</span>
          </div>
          <div class="finder-metric-item">
            <span class="finder-metric-label">動力規格</span>
            <span>${escHtml(powerText)}</span>
          </div>
        </div>
      </button>
    `;
    })
    .join("");
}

function pickFromFinder(brand, carId, year, trimIdx) {
  selectBrand(brand, carId);
  state.selectedYear = year;
  document.getElementById("selectYear").value = String(year);
  populateTrimSelect();
  state.selectedTrimIdx = trimIdx;
  document.getElementById("selectTrim").value = String(trimIdx);
  enterAnalysisScreen("finder");
}

document.addEventListener("DOMContentLoaded", initApp);
