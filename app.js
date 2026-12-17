/* ═══ مِئناس — النسخة المصححة ═══ */
const dhikrData = {
  morning: [
    { id: "m1", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { id: "m2", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1 },
    { id: "m3", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
    { id: "m4", text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.", count: 3 },
    { id: "m5", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1 },
    { id: "m6", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3 }
  ],
  evening: [
    { id: "e1", text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { id: "e2", text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 },
    { id: "e3", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
    { id: "e4", text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4 },
    { id: "e5", text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7 }
  ],
  sleep: [
    { id: "s1", text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1 },
    { id: "s2", text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3 },
    { id: "s3", text: "سُبْحَانَ اللَّهِ (٣٣)، وَالْحَمْدُ لِلَّهِ (٣٣)، وَاللَّهُ أَكْبَرُ (٣٤).", count: 1 }
  ],
  general: [
    { id: "g1", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ.", count: 3 },
    { id: "g2", text: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ.", count: 10 },
    { id: "g3", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", count: 10 },
    { id: "g4", text: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ.", count: 3 }
  ]
};

const moodData = {
  anxious: { title: "عند القلق والتوتر", verse: "﴿ الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُم بِذِكْرِ اللَّهِ ۗ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾", dua: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ." },
  sad: { title: "عند الضيق والحزن", verse: "﴿ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا ﴾", dua: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ." },
  grateful: { title: "في لحظات الامتنان", verse: "﴿ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ﴾", dua: "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ." }
};

const phrases = ["سُبْحَانَ اللَّهِ", "الْحَمْدُ لِلَّهِ", "اللَّهُ أَكْبَرُ", "أَسْتَغْفِرُ اللَّهَ", "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"];
let count = Number(localStorage.getItem("minaas-count") || 0), phraseIndex = 0, currentKind = "morning";
let favorites = JSON.parse(localStorage.getItem("minaas-favs") || "[]");
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

/* ── إصلاح التوست (الرسائل ما كانت تطلع) ── */
function showToast(msg) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast"; t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}
function buzz(v) { try { navigator.vibrate && navigator.vibrate(v); } catch (e) {} }

function setView(name) {
  $$(".view").forEach(v => v.classList.toggle("active", v.id === name));
  $$("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "instant" });
  if (name === "favorites") renderFavorites();
  if (name === "quran") bootQuran();
}
$$("[data-view]").forEach(b => b.addEventListener("click", () => setView(b.dataset.view)));

function renderDhikr() {
  const list = $("#dhikrList"); if (!list) return;
  list.innerHTML = (dhikrData[currentKind] || []).map(d => `
    <article class="dhikr-card">
      <div class="dhikr-text">${d.text}</div>
      <div class="dhikr-meta">
        <span>التكرار: ${d.count} ${d.count === 1 ? "مرة" : "مرات"}</span>
        <div class="dhikr-actions">
          <button class="small-action ${favorites.includes(d.id) ? "saved" : ""}" data-fav="${d.id}">${favorites.includes(d.id) ? "♥ محفوظ" : "♡ حفظ"}</button>
          <button class="small-action" data-copy="${d.id}">نسخ</button>
        </div>
      </div>
    </article>`).join("");
  bindCardActions();
}
function allDhikr() { return Object.values(dhikrData).flat(); }
function bindCardActions() {
  $$("[data-fav]").forEach(b => b.onclick = () => {
    const id = b.dataset.fav;
    favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    localStorage.setItem("minaas-favs", JSON.stringify(favorites));
    renderDhikr();
    showToast(favorites.includes(id) ? "أُضيف إلى محفوظاتك ♥" : "أُزيل من محفوظاتك");
  });
  $$("[data-copy]").forEach(b => b.onclick = async () => {
    const d = allDhikr().find(x => x.id === b.dataset.copy);
    if (d) { await navigator.clipboard.writeText(d.text); showToast("تم نسخ الذكر"); }
  });
}
if ($("#adhkarTabs")) $("#adhkarTabs").addEventListener("click", e => {
  const b = e.target.closest("[data-kind]"); if (!b) return;
  currentKind = b.dataset.kind;
  $$(".tab").forEach(x => x.classList.toggle("active", x === b));
  renderDhikr();
});
function renderFavorites() {
  const list = $("#favoriteList"); if (!list) return;
  const items = allDhikr().filter(d => favorites.includes(d.id));
  list.innerHTML = items.length ? items.map(d => `
    <article class="dhikr-card">
      <div class="dhikr-text">${d.text}</div>
      <div class="dhikr-meta"><span>التكرار: ${d.count}</span><button class="small-action saved" data-fav="${d.id}">إزالة ♥</button></div>
    </article>`).join("") : '<div class="empty-state">لم تحفظ أي ذكر بعد.<br>اضغط على ♡ بجانب أي ذكر لحفظه هنا.</div>';
  $$("[data-fav]").forEach(b => b.onclick = () => {
    favorites = favorites.filter(x => x !== b.dataset.fav);
    localStorage.setItem("minaas-favs", JSON.stringify(favorites));
    renderFavorites();
  });
}
function updateCounter() {
  if (!$("#counter")) return;
  $("#counter").textContent = AR(String(count).padStart(2, "0"));
  $("#tasbihPhrase").textContent = phrases[phraseIndex];
  localStorage.setItem("minaas-count", count);
}
if ($("#countBtn")) $("#countBtn").onclick = () => { count++; buzz(18); updateCounter(); if (count % 33 === 0) showToast("تقبّل الله ذكرك 🌿"); };
if ($("#resetCount")) $("#resetCount").onclick = () => { count = 0; updateCounter(); showToast("تمت إعادة العدّ"); };
if ($("#nextPhrase")) $("#nextPhrase").onclick = () => { phraseIndex = (phraseIndex + 1) % phrases.length; updateCounter(); };

function toggleTheme() { document.body.classList.toggle("dark"); localStorage.setItem("minaas-dark", document.body.classList.contains("dark")); }
if ($("#themeToggle")) $("#themeToggle").onclick = toggleTheme;
if ($("#themeTop")) $("#themeTop").onclick = toggleTheme;
if (localStorage.getItem("minaas-dark") === "true") document.body.classList.add("dark");
if ($("#todayDate")) $("#todayDate").textContent = new Intl.DateTimeFormat("ar", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

/* ══════════════════════════════════════════
   القرآن الكريم — يبني نفسه تلقائياً
   ══════════════════════════════════════════ */
const QAPI = "https://api.alquran.cloud/v1";
let surahs = [], curSurah = 0, curAyah = 0, tafsirMap = {};

function quranHTML() {
  return `
  <div class="page-intro">
    <span class="eyebrow">نورٌ يُتلى</span>
    <h1>القرآن الكريم</h1>
    <p>اجعل للقرآن نصيباً من يومك، ولو بآيات قليلة.</p>
  </div>
  <div id="bmBanner" class="bm-banner" hidden>
    <span id="bmText"></span>
    <button class="soft-btn bm-go" id="bmGo">متابعة القراءة ←</button>
  </div>
  <div id="qMain">
    <input type="text" id="qSearch" placeholder="🔍 اكتب اسم السورة أو رقمها...">
    <div class="surah-grid" id="qList">جاري تحميل السور...</div>
  </div>
  <div id="qReader" hidden>
    <div class="reader-bar">
      <button class="soft-btn" id="qBack">→ قائمة السور</button>
      <strong id="qTitle"></strong>
      <span class="reader-hint">المس الآية ← خيارات</span>
    </div>
    <div class="rprog"><div class="rprog-fill" id="rProg"></div></div>
    <article class="dhikr-card mushaf">
      <div id="qBasmala"></div>
      <div id="qText"></div>
    </article>
  </div>
  <div id="qSheet" class="sheet-back" hidden>
    <div class="sheet">
      <div class="sheet-head">
        <strong id="shTitle"></strong>
        <button id="shClose">✕</button>
      </div>
      <p id="shAyah" class="sheet-ayah"></p>
      <div class="sheet-row">
        <button class="chip chip-main" id="shBookmark">🔖 علامة وقوف</button>
        <button class="chip" id="shCopy">⧉ نسخ الآية</button>
      </div>
      <div class="sheet-label">لوّن الآية:</div>
      <div class="sheet-row sheet-dots">
        <button class="dot" data-c="blue"   style="background:#93c5fd"></button>
        <button class="dot" data-c="green"  style="background:#6ee7b7"></button>
        <button class="dot" data-c="pink"   style="background:#f9a8d4"></button>
        <button class="dot" data-c="yellow" style="background:#fde047"></button>
        <button class="dot dot-x" data-c="clear">✕</button>
      </div>
      <div class="tafsir-box">
        <small>التفسير الميسر</small>
        <p id="shTafsir">جاري جلب التفسير...</p>
      </div>
    </div>
  </div>`;
}

function buildQuran() {
  const sec = $("#quran"); if (!sec) return;
  sec.innerHTML = quranHTML();
  $("#qBack").onclick = () => { $("#qReader").hidden = true; $("#qMain").hidden = false; showBanner(); };
  $("#shClose").onclick = () => $("#qSheet").hidden = true;
  $("#qSheet").addEventListener("click", e => { if (e.target.id === "qSheet") e.target.hidden = true; });
  $("#qSearch").addEventListener("input", e => drawList(filterList(e.target.value.trim())));
  $("#bmGo").onclick = resumeRead;
  $$(".dot").forEach(d => d.onclick = () => paint(d.dataset.c));
  $("#shBookmark").onclick = saveBookmark;
  $("#shCopy").onclick = async () => { await navigator.clipboard.writeText($("#shAyah").textContent); showToast("تم نسخ الآية ⧉"); };
}

function filterList(q) {
  if (!q) return surahs;
  return surahs.filter(s => s.name.includes(q) || String(s.number) === q);
}
function drawList(list) {
  $("#qList").innerHTML = list.map(s => `
    <button class="surah-chip" data-n="${s.number}">
      <span class="sc-num">${AR(s.number)}</span>
      <span class="sc-name">${s.name.replace("سُورَةُ ", "")}</span>
      <span class="sc-sub">${s.revelationType === "Meccan" ? "مكية" : "مدنية"} · ${AR(s.numberOfAyahs)} آية</span>
    </button>`).join("");
  $$(".surah-chip").forEach(b => b.onclick = () => openSurah(+b.dataset.n));
}
async function bootQuran() {
  if (!$("#qList")) buildQuran();
  if (surahs.length) { drawList(surahs); showBanner(); return; }
  try {
    const j = await (await fetch(`${QAPI}/surah`)).json();
    surahs = j.data;
    drawList(surahs); showBanner();
  } catch (e) {
    $("#qList").innerHTML = `<div class="empty-state">تعذّر تحميل السور — تحقّق من الإنترنت.<br><button class="soft-btn" style="margin-top:12px" onclick="location.reload()">إعادة المحاولة ↻</button></div>`;
  }
}
async function openSurah(n) {
  curSurah = n;
  const s = surahs.find(x => x.number === n);
  $("#qMain").hidden = true; $("#bmBanner").hidden = true;
  $("#qReader").hidden = false;
  $("#qTitle").textContent = s.name;
  $("#qBasmala").innerHTML = (n !== 1 && n !== 9) ? `<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>` : "";
  $("#qText").innerHTML = `<div class="empty-state">جاري تحميل الآيات والتفسير...</div>`;
  window.scrollTo({ top: 0 });
  try {
    const j = await (await fetch(`${QAPI}/surah/${n}/editions/quran-uthmani,ar.muyassar`)).json();
    const ayahs = j.data[0].ayahs, tafs = j.data[1].ayahs;
    tafsirMap = {};
    $("#qText").innerHTML = ayahs.map(a => {
      tafsirMap[a.numberInSurah] = tafs[a.numberInSurah - 1].text;
      let txt = a.text;
      if (a.numberInSurah === 1 && n !== 1 && n !== 9) txt = txt.replace(/^بِسْمِ\s+اللَّهِ[\s\S]*?الرَّحِيمِ\s*/, "");
      return `<span class="ayah" data-a="${a.numberInSurah}">${txt}<span class="an">${AR(a.numberInSurah)}</span></span> `;
    }).join("");
    $$(".ayah").forEach(el => el.onclick = () => openSheet(+el.dataset.a));
    applyPaint();
  } catch (e) { $("#qText").innerHTML = `<div class="empty-state">فشل تحميل السورة — جرّب مرة ثانية.</div>`; }
}
function openSheet(a) {
  curAyah = a;
  const el = $(`.ayah[data-a="${a}"]`);
  $("#shTitle").textContent = `الآية ${AR(a)}`;
  $("#shAyah").textContent = el.textContent.replace(/\d+$/, "").trim();
  $("#shTafsir").textContent = tafsirMap[a] || "التفسير غير متاح لهذه الآية.";
  const bm = JSON.parse(localStorage.getItem("minaas-bm") || "null");
  $("#shBookmark").textContent = (bm && bm.s === curSurah && bm.a === a) ? "✓ علامة محفوظة" : "🔖 علامة وقوف";
  $("#qSheet").hidden = false; buzz(12);
}
/* ── التلوين ── */
const COLOR_NAMES = { blue: "بالأزرق", green: "بالأخضر", pink: "بالوردي", yellow: "بالأصفر" };
function paint(c) {
  const el = $(`.ayah[data-a="${curAyah}"]`), k = `minaas-hl-${curSurah}-${curAyah}`;
  el.classList.remove("hl-blue", "hl-green", "hl-pink", "hl-yellow");
  if (c === "clear") { localStorage.removeItem(k); showToast("أُزيل التلوين"); }
  else { localStorage.setItem(k, c); el.classList.add("hl-" + c); showToast("تم التلوين " + COLOR_NAMES[c]); }
  buzz(15); $("#qSheet").hidden = true;
}
function applyPaint() {
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i), m = k.match(/^minaas-hl-(\d+)-(\d+)$/);
    if (m && +m[1] === curSurah) $(`.ayah[data-a="${m[2]}"]`)?.classList.add("hl-" + localStorage.getItem(k));
  }
}
/* ── العلامة المرجعية ── */
function saveBookmark() {
  localStorage.setItem("minaas-bm", JSON.stringify({ s: curSurah, a: curAyah, t: Date.now() }));
  $("#shBookmark").textContent = "✓ علامة محفوظة";
  showToast("تم حفظ موضع الوقوف 🔖");
  $("#qSheet").hidden = true; showBanner();
}
function showBanner() {
  const bm = JSON.parse(localStorage.getItem("minaas-bm") || "null");
  if (!bm || !surahs.length) return;
  const s = surahs.find(x => x.number === bm.s); if (!s) return;
  $("#bmText").innerHTML = `🔖 توقفت عند <b>${s.name}</b> — الآية ${AR(bm.a)}`;
  $("#bmBanner").hidden = false;
}
async function resumeRead() {
  const bm = JSON.parse(localStorage.getItem("minaas-bm")); if (!bm) return;
  await openSurah(bm.s);
  setTimeout(() => {
    const el = $(`.ayah[data-a="${bm.a}"]`); if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("flash"); setTimeout(() => { el.classList.remove("flash"); applyPaint(); }, 2200);
  }, 700);
}
/* ── شريط تقدّم القراءة ── */
window.addEventListener("scroll", () => {
  const p = $("#rProg"); if (!p || !$("#qReader") || $("#qReader").hidden) return;
  const h = document.documentElement.scrollHeight - innerHeight;
  p.style.width = Math.min(100, (scrollY / (h || 1)) * 100) + "%";
}, { passive: true });

/* تهيئة */
buildQuran();
renderDhikr();
updateCounter();
bootQuran();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.error("Service Worker:", err));
  });
}
/* ═══════════════════════════════════════════════
   مِئناس — الإضافات: أذان + صيام + قبلة + مهام
   ═══════════════════════════════════════════════ */
(function() {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const ADHAN_API = "https://api.aladhan.com/v1";
  
  /* ── 1) إضافة أزرار التنقل الجديدة ── */
  function addNavButtons() {
    const sideNav = document.querySelector('.side-nav');
    const mobileNav = document.querySelector('.mobile-nav');
    if (!sideNav || !mobileNav) return;
    
    const buttons = [
      { view: 'prayer', icon: '🕌', label: 'المواقيت' },
      { view: 'qibla', icon: '🕋', label: 'القبلة' },
      { view: 'fasting', icon: '🌙', label: 'الصيام' },
      { view: 'tasks', icon: '✓', label: 'مهامي' }
    ];
    
    buttons.forEach(b => {
      const btn = document.createElement('button');
      btn.className = 'nav-item';
      btn.dataset.view = b.view;
      btn.innerHTML = `<span>${b.icon}</span> ${b.label}`;
      sideNav.appendChild(btn);
    });
    
    buttons.slice(0, 3).forEach(b => {
      const btn = document.createElement('button');
      btn.dataset.view = b.view;
      btn.innerHTML = `<span>${b.icon}</span>${b.label}`;
      mobileNav.appendChild(btn);
    });
    
    $$('[data-view]').forEach(b => {
      b.addEventListener('click', () => {
        const view = b.dataset.view;
        if (view === 'prayer') buildPrayer();
        if (view === 'qibla') buildQibla();
        if (view === 'fasting') buildFasting();
        if (view === 'tasks') buildTasks();
      });
    });
  }
  
  /* ── 2) المواقيت والأذان ── */
  let prayerTimings = null;
  
  function buildPrayer() {
    const main = document.querySelector('.main');
    if (!main) return;
    
    if (document.getElementById('prayerSection')) return;
    
    const section = document.createElement('section');
    section.className = 'view';
    section.id = 'prayerSection';
    section.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">حان وقت الصلاة</span>
        <h1>المواقيت والأذان</h1>
        <p>بتوقيت ليبيا — وبأصوات مؤذنين تختارها.</p>
      </div>
      
      <div class="prayer-grid">
        <div class="next-prayer-card">
          <small>الصلاة القادمة</small>
          <h2 id="nextPrayerName">...</h2>
          <div class="countdown" id="nextPrayerCount">--:--:--</div>
          <div class="city-line">📍 <span id="cityName">جاري التحديد...</span></div>
        </div>
        <div class="prayer-times-list" id="prayerTimesList">
          <div class="empty-state">جاري جلب المواقيت...</div>
        </div>
      </div>
      
      <div class="adhan-panel">
        <div class="adhan-title">🎙️ صوت الأذان</div>
        <select id="adhanSelect" class="adhan-select">
          <option value="https://www.islamcan.com/audio/adhan/azan2.mp3">الشيخ علي ملا — المسجد الحرام</option>
          <option value="https://www.islamcan.com/audio/adhan/azan1.mp3">الشيخ عبد الباسط — المسجد النبوي</option>
          <option value="https://www.islamcan.com/audio/adhan/azan3.mp3">الشيخ رفعت — أذان مصري</option>
          <option value="https://www.islamcan.com/audio/adhan/azan4.mp3">الشيخ الطبلاوي</option>
        </select>
        <div class="adhan-controls">
          <button class="soft-btn" id="adhanPlay">▶ تشغيل الآن</button>
          <button class="soft-btn" id="adhanStop">⏹ إيقاف</button>
          <label class="switch-line">
            <input type="checkbox" id="autoAdhan">
            <span>تشغيل تلقائي عند الأذان</span>
          </label>
        </div>
        <audio id="adhanAudio" preload="none"></audio>
      </div>
    `;
    
    main.appendChild(section);
    
    loadPrayerTimes();
    
    $('#adhanPlay').onclick = playAdhan;
    $('#adhanStop').onclick = stopAdhan;
    $('#adhanSelect').onchange = (e) => {
      localStorage.setItem('minaas-adhan', e.target.value);
      $('#adhanAudio').src = e.target.value;
    };
    
    const savedAdhan = localStorage.getItem('minaas-adhan');
    if (savedAdhan) {
      $('#adhanSelect').value = savedAdhan;
      $('#adhanAudio').src = savedAdhan;
    }
  }
  
  async function loadPrayerTimes() {
    try {
      let lat = 32.8872, lng = 13.1913, city = 'طرابلس، ليبيا';
      
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            lat = pos.coords.latitude;
            lng = pos.coords.longitude;
            fetch(`${ADHAN_API}/reverseGeocode?latitude=${lat}&longitude=${lng}`)
              .then(r => r.json())
              .then(j => {
                city = j.data.address.city || 'موقعك';
                fetchTimings(lat, lng, city);
              })
              .catch(() => fetchTimings(lat, lng, city));
          },
          () => fetchTimings(lat, lng, city),
          { timeout: 5000 }
        );
      } else {
        fetchTimings(lat, lng, city);
      }
    } catch (e) {
      $('#prayerTimesList').innerHTML = '<div class="empty-state">تعذّر جلب المواقيت</div>';
    }
  }
  
  async function fetchTimings(lat, lng, city) {
    try {
      const today = new Date();
      const dd = String(today.getDate()).padStart(2, '0');
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const yy = today.getFullYear();
      
      const res = await fetch(`${ADHAN_API}/timings/${dd}-${mm}-${yy}?latitude=${lat}&longitude=${lng}&method=5`);
      const data = await res.json();
      prayerTimings = data.data.timings;
      
      $('#cityName').textContent = city;
      renderPrayerTimes();
      startCountdown();
    } catch (e) {
      $('#prayerTimesList').innerHTML = '<div class="empty-state">تعذّر جلب المواقيت</div>';
    }
  }
  
  function renderPrayerTimes() {
    const names = {
      Fajr: 'الفجر',
      Sunrise: 'الشروق',
      Dhuhr: 'الظهر',
      Asr: 'العصر',
      Maghrib: 'المغرب',
      Isha: 'العشاء'
    };
    
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    
    const toMinutes = (time) => {
      const [h, m] = time.split(':').map(Number);
      return h * 60 + m;
    };
    
    let nextPrayer = null;
    let minDiff = Infinity;
    
    $('#prayerTimesList').innerHTML = Object.keys(names).map(key => {
      const time = prayerTimings[key];
      const prayerMinutes = toMinutes(time);
      const diff = prayerMinutes - currentMinutes;
      
      if (diff >= 0 && diff < minDiff) {
        minDiff = diff;
        nextPrayer = { name: names[key], time: time, diff: diff };
      }
      
      const isNext = (nextPrayer && nextPrayer.name === names[key]);
      
      return `
        <div class="prayer-time ${isNext ? 'next' : ''}">
          <span class="prayer-name">${names[key]}</span>
          <span class="prayer-time-val">${AR(time.slice(0, 5))}</span>
        </div>
      `;
    }).join('');
    
    if (nextPrayer) {
      $('#nextPrayerName').textContent = nextPrayer.name;
    }
  }
  
  function startCountdown() {
    if (!prayerTimings) return;
    
    const names = {
      Fajr: 'الفجر',
      Dhuhr: 'الظهر',
      Asr: 'العصر',
      Maghrib: 'المغرب',
      Isha: 'العشاء'
    };
    
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    
    const toMinutes = (time) => {
      const [h, m] = time.split(':').map(Number);
      return h * 60 + m;
    };
    
    let nextPrayer = null;
    let minDiff = Infinity;
    
    Object.keys(names).forEach(key => {
      const prayerMinutes = toMinutes(prayerTimings[key]);
      const diff = prayerMinutes - currentMinutes;
      
      if (diff >= 0 && diff < minDiff) {
        minDiff = diff;
        nextPrayer = { name: names[key], time: prayerTimings[key] };
      }
    });
    
    if (!nextPrayer) {
      nextPrayer = { name: 'الفجر', time: prayerTimings.Fajr };
      minDiff = (24 * 60 - currentMinutes) + toMinutes(prayerTimings.Fajr);
    }
    
    let secondsLeft = Math.floor(minDiff * 60);
    
    const updateCountdown = () => {
      if (secondsLeft <= 0) {
        $('#nextPrayerCount').textContent = 'حان الوقت';
        if ($('#autoAdhan').checked) playAdhan();
        return;
      }
      
      const hours = Math.floor(secondsLeft / 3600);
      const minutes = Math.floor((secondsLeft % 3600) / 60);
      const seconds = secondsLeft % 60;
      
      $('#nextPrayerCount').textContent = 
        `${AR(String(hours).padStart(2, '0'))}:${AR(String(minutes).padStart(2, '0'))}:${AR(String(seconds).padStart(2, '0'))}`;
      
      secondsLeft--;
    };
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
  
  function playAdhan() {
    const audio = $('#adhanAudio');
    audio.src = $('#adhanSelect').value;
    audio.play().catch(() => {
      alert('لم يُسمح بالتشغيل التلقائي. اضغط مرة أخرى.');
    });
  }
  
  function stopAdhan() {
    const audio = $('#adhanAudio');
    audio.pause();
    audio.currentTime = 0;
  }
  
  /* ── 3) القبلة الصوتية ── */
  function buildQibla() {
    const main = document.querySelector('.main');
    if (!main) return;
    
    if (document.getElementById('qiblaSection')) return;
    
    const section = document.createElement('section');
    section.className = 'view';
    section.id = 'qiblaSection';
    section.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">اتجاهك إلى البيت الحرام</span>
        <h1>القبلة الصوتية</h1>
        <p>طريقة جديدة: لا تنظر للشاشة… <b>أصغِ للصوت</b>. كلما اقتربت من القبلة صار الصوت أوضح وأنقى.</p>
      </div>
      
      <div class="qibla-stage">
        <div class="qibla-dial" id="qiblaDial">
          <div class="qibla-ring"></div>
          <div class="qibla-ring inner"></div>
          <div class="qibla-needle" id="qiblaNeedle"><span>🕋</span></div>
          <div class="qibla-center" id="qiblaCenter">؟</div>
        </div>
        <div class="qibla-degree" id="qiblaDegree">—</div>
        <div class="qibla-status" id="qiblaStatus">اضغط «ابدأ» وحدّد موقعك</div>
        <div class="qibla-actions">
          <button class="primary-btn" id="qiblaStart">ابدأ تحديد القبلة</button>
          <button class="soft-btn" id="qiblaSound">🔊 الصوت: مفعّل</button>
        </div>
        <p class="qibla-note">💡 على الآيفون: حرّك هاتفك على شكل ∞ لمعايرة البوصلة. على أندرويد: فعّل «الوصول إلى المستشعرات».</p>
      </div>
    `;
    
    main.appendChild(section);
    
    $('#qiblaStart').onclick = startQibla;
    $('#qiblaSound').onclick = toggleQiblaSound;
  }
  
  const KAABA = { lat: 21.4224779, lng: 39.8251832 };
  let qiblaBearing = 0, deviceHeading = 0, audioContext = null, oscillator = null, gainNode = null, pannerNode = null, qiblaSoundEnabled = true;
  
  function calculateQiblaBearing(lat, lng) {
    const d2r = Math.PI / 180;
    const lat1 = lat * d2r;
    const lat2 = KAABA.lat * d2r;
    const dLng = (KAABA.lng - lng) * d2r;
    
    const y = Math.sin(dLng);
    const x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(dLng);
    
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }
  
  function initQiblaAudio() {
    if (audioContext) return;
    
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    oscillator = audioContext.createOscillator();
    gainNode = audioContext.createGain();
    pannerNode = audioContext.createStereoPanner();
    
    oscillator.type = 'sine';
    oscillator.frequency.value = 528;
    gainNode.gain.value = 0;
    
    oscillator.connect(gainNode);
    gainNode.connect(pannerNode);
    pannerNode.connect(audioContext.destination);
    
    oscillator.start();
  }
  
  function updateQiblaSound(error) {
    if (!audioContext || !qiblaSoundEnabled) return;
    
    const absError = Math.abs(error);
    const accuracy = Math.max(0, 1 - absError / 45);
    
    gainNode.gain.setTargetAtTime(0.015 + accuracy * 0.09, audioContext.currentTime, 0.06);
    pannerNode.pan.setTargetAtTime(Math.max(-1, Math.min(1, error / 45)), audioContext.currentTime, 0.06);
    oscillator.frequency.setTargetAtTime(528 - accuracy * 118, audioContext.currentTime, 0.12);
  }
  
  function handleOrientation(event) {
    const heading = event.webkitCompassHeading !== undefined 
      ? event.webkitCompassHeading 
      : (event.alpha !== null ? (360 - event.alpha) : null);
    
    if (heading === null) return;
    
    deviceHeading = heading;
    let error = ((qiblaBearing - heading + 540) % 360) - 180;
    
    $('#qiblaNeedle').style.transform = `rotate(${qiblaBearing - heading}deg)`;
    $('#qiblaDegree').textContent = `${AR(Math.round(qiblaBearing))}° من الشمال`;
    
    updateQiblaSound(error);
    
    const isNear = Math.abs(error) < 6;
    $('#qiblaCenter').textContent = isNear ? '🕋' : '…';
    $('#qiblaDial').classList.toggle('locked', isNear);
    
    if (isNear) {
      $('#qiblaStatus').textContent = 'أنت الآن مواجه للقبلة 🕋';
    } else {
      $('#qiblaStatus').textContent = error > 0 
        ? `استدر ${AR(Math.round(Math.abs(error)))}° يميناً`
        : `استدر ${AR(Math.round(Math.abs(error)))}° يساراً`;
    }
  }
  
  function startQibla() {
    initQiblaAudio();
    audioContext.resume();
    
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        qiblaBearing = calculateQiblaBearing(pos.coords.latitude, pos.coords.longitude);
        
        if (window.DeviceOrientationEvent && window.DeviceOrientationEvent.requestPermission) {
          window.DeviceOrientationEvent.requestPermission().then(response => {
            if (response === 'granted') {
              window.addEventListener('deviceorientationabsolute', handleOrientation);
            } else {
              window.addEventListener('deviceorientation', handleOrientation);
            }
          });
        } else {
          window.addEventListener('deviceorientationabsolute', handleOrientation, true);
          window.addEventListener('deviceorientation', handleOrientation, true);
        }
      },
      () => {
        alert('يجب السماح بالوصول للموقع');
      },
      { enableHighAccuracy: true }
    );
  }
  
  function toggleQiblaSound() {
    qiblaSoundEnabled = !qiblaSoundEnabled;
    $('#qiblaSound').textContent = qiblaSoundEnabled ? '🔊 الصوت: مفعّل' : '🔇 الصوت: متوقف';
    
    if (!qiblaSoundEnabled && gainNode) {
      gainNode.gain.setTargetAtTime(0, audioContext.currentTime, 0.05);
    }
  }
  
  /* ── 4) الصيام ── */
  function buildFasting() {
    const main = document.querySelector('.main');
    if (!main) return;
    
    if (document.getElementById('fastingSection')) return;
    
    const section = document.createElement('section');
    section.className = 'view';
    section.id = 'fastingSection';
    section.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">الاثنين والخميس والأيام البيض</span>
        <h1>سجّل صيامك</h1>
        <p>القليل الدائم خير من الكثير المنقطع.</p>
      </div>
      
      <div class="fast-stats">
        <div class="fast-stat">
          <b id="fastStreak">٠</b>
          <small>أيام متتالية</small>
        </div>
        <div class="fast-stat">
          <b id="fastMonth">٠</b>
          <small>هذا الشهر</small>
        </div>
        <div class="fast-stat">
          <b id="fastTotal">٠</b>
          <small>الإجمالي</small>
        </div>
      </div>
      
      <div class="hijri-card">
        <div class="hijri-date" id="hijriDate">...</div>
        <div class="hijri-tip" id="hijriTip"></div>
        <button class="primary-btn" id="fastToggle">سجّلت صيام اليوم ✓</button>
      </div>
      
      <div class="fast-month-grid" id="fastMonthGrid"></div>
    `;
    
    main.appendChild(section);
    
    loadFastingData();
    
    $('#fastToggle').onclick = toggleFast;
  }
  
  const fastLog = new Set(JSON.parse(localStorage.getItem('minaas-fast') || '[]'));
  
  function dateKey(date) {
    return date.toISOString().slice(0, 10);
  }
  
  async function loadFastingData() {
    const now = new Date();
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const yy = now.getFullYear();
    
    try {
      const res = await fetch(`${ADHAN_API}/gToH?date=${dd}-${mm}-${yy}`);
      const data = await res.json();
      const hijri = data.data.hijri;
      
      $('#hijriDate').textContent = `${AR(hijri.day)} ${hijri.month.ar} ${AR(hijri.year)} هـ`;
      
      const day = parseInt(hijri.day);
      const isWhiteDay = [13, 14, 15].includes(day);
      const isMonThu = [1, 4].includes(now.getDay());
      
      if (isWhiteDay) {
        $('#hijriTip').innerHTML = '⭐ اليوم من <b>الأيام البيض</b> — صيامه كصيام الدهر';
      } else if (isMonThu) {
        $('#hijriTip').innerHTML = '🌿 اليوم من أيام <b>الاثنين أو الخميس</b> — تُعرض فيه الأعمال';
      } else {
        $('#hijriTip').innerHTML = 'تُعرض الأعمال في الاثنين والخميس، ويُسَنّ صيام الأيام البيض (١٣، ١٤، ١٥).';
      }
    } catch (e) {
      $('#hijriDate').textContent = 'تعذّر جلب التاريخ الهجري';
    }
    
    const today = dateKey(now);
    const isFasted = fastLog.has(today);
    $('#fastToggle').textContent = isFasted ? '✓ مسجّل — إلغاء' : 'سجّلت صيام اليوم ✓';
    $('#fastToggle').classList.toggle('done', isFasted);
    
    $('#fastTotal').textContent = AR(fastLog.size);
    $('#fastMonth').textContent = AR([...fastLog].filter(d => d.slice(5, 7) === mm).length);
    
    let streak = 0;
    let tempDate = new Date(now);
    while (fastLog.has(dateKey(tempDate))) {
      streak++;
      tempDate.setDate(tempDate.getDate() - 1);
    }
    $('#fastStreak').textContent = AR(streak);
    
    const daysInMonth = new Date(yy, now.getMonth() + 1, 0).getDate();
    $('#fastMonthGrid').innerHTML = Array.from({ length: daysInMonth }, (_, i) => {
      const d = new Date(yy, now.getMonth(), i + 1);
      const k = dateKey(d);
      const dayOfWeek = d.getDay();
      const isSuggested = [1, 4].includes(dayOfWeek);
      
      return `<div class="fast-day ${fastLog.has(k) ? 'fasted' : ''} ${isSuggested ? 'suggested' : ''}" title="${i + 1}">${AR(i + 1)}</div>`;
    }).join('');
  }
  
  function toggleFast() {
    const today = dateKey(new Date());
    
    if (fastLog.has(today)) {
      fastLog.delete(today);
    } else {
      fastLog.add(today);
    }
    
    localStorage.setItem('minaas-fast', JSON.stringify([...fastLog]));
    loadFastingData();
  }
  
  /* ── 5) المهام ── */
  function buildTasks() {
    const main = document.querySelector('.main');
    if (!main) return;
    
    if (document.getElementById('tasksSection')) return;
    
    const section = document.createElement('section');
    section.className = 'view';
    section.id = 'tasksSection';
    section.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">وردك اليومي</span>
        <h1>مهام اليوم</h1>
        <p>نظّم عبادتك، وتابع تقدّمك.</p>
      </div>
      
      <div class="task-ring-wrap">
        <svg class="task-ring" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" class="ring-bg"></circle>
          <circle cx="60" cy="60" r="52" class="ring-fg" id="taskRing"></circle>
        </svg>
        <div class="task-ring-label">
          <b id="taskPct">٠٪</b>
          <small id="taskCount">٠ من ٠</small>
        </div>
      </div>
      
      <div class="task-add">
        <input type="text" id="taskInput" placeholder="أضف مهمة… (مثال: أذكار المساء)">
        <button class="soft-btn" id="taskAddBtn">إضافة</button>
      </div>
      
      <div class="task-list" id="taskList"></div>
    `;
    
    main.appendChild(section);
    
    renderTasks();
    
    $('#taskAddBtn').onclick = addTask;
    $('#taskInput').onkeydown = (e) => {
      if (e.key === 'Enter') addTask();
    };
  }
  
  const DEFAULT_TASKS = ['قراءة وِرد القرآن', 'أذكار الصباح', 'أذكار المساء', '٣٣ تسبيحة', 'صلاة الضحى', 'دعاء قبل النوم'];
  
  function getTasks() {
    const today = dateKey(new Date());
    let tasks = JSON.parse(localStorage.getItem('minaas-tasks') || '{}');
    
    if (!tasks[today]) {
      tasks[today] = DEFAULT_TASKS.map(t => ({ text: t, done: false }));
      localStorage.setItem('minaas-tasks', JSON.stringify(tasks));
    }
    
    return { tasks, today };
  }
  
  function renderTasks() {
    const { tasks, today } = getTasks();
    const list = tasks[today];
    
    $('#taskList').innerHTML = list.map((task, i) => `
      <div class="task-item ${task.done ? 'done' : ''}" data-index="${i}">
        <span class="task-check">${task.done ? '✓' : ''}</span>
        <span class="task-text">${task.text}</span>
        <button class="task-delete">✕</button>
      </div>
    `).join('') || '<div class="empty-state">لا مهام — أضف أول مهمة 🌱</div>';
    
    const done = list.filter(t => t.done).length;
    const total = list.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    
    $('#taskPct').textContent = AR(pct) + '٪';
    $('#taskCount').textContent = `${AR(done)} من ${AR(total)}`;
    
    const circumference = 2 * Math.PI * 52;
    const offset = circumference - (circumference * pct / 100);
    $('#taskRing').style.strokeDasharray = circumference;
    $('#taskRing').style.strokeDashoffset = offset;
    
    $$('.task-item').forEach(el => {
      el.onclick = (e) => {
        const i = parseInt(el.dataset.index);
        
        if (e.target.classList.contains('task-delete')) {
          list.splice(i, 1);
        } else {
          list[i].done = !list[i].done;
        }
        
        tasks[today] = list;
        localStorage.setItem('minaas-tasks', JSON.stringify(tasks));
        renderTasks();
      };
    });
  }
  
  function addTask() {
    const input = $('#taskInput');
    const text = input.value.trim();
    
    if (!text) return;
    
    const { tasks, today } = getTasks();
    tasks[today].push({ text, done: false });
    localStorage.setItem('minaas-tasks', JSON.stringify(tasks));
    
    input.value = '';
    renderTasks();
  }
  
   /* — التهيئة — */
   addNavButtons();
})();
/* ═══════════════════════════════════════════════
   مِئناس — نظام الإشعارات (النسخة الكاملة)
   ═══════════════════════════════════════════════ */
(function() {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  
  function showToast(msg) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast"; t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  
  function dateKey(date) {
    return date.toISOString().slice(0, 10);
  }
  
  const DEFAULT_TASKS = ['قراءة وِرد القرآن', 'أذكار الصباح', 'أذكار المساء', '٣٣ تسبيحة', 'صلاة الضحى', 'دعاء قبل النوم'];
  
  function getTasks() {
    const today = dateKey(new Date());
    let tasks = JSON.parse(localStorage.getItem('minaas-tasks') || '{}');
    if (!tasks[today]) {
      tasks[today] = DEFAULT_TASKS.map(t => ({ text: t, done: false }));
      localStorage.setItem('minaas-tasks', JSON.stringify(tasks));
    }
    return { tasks, today };
  }
  
  function addNotificationButton() {
    const topActions = document.querySelector('.top-actions');
    if (!topActions) return;
    if (document.getElementById('notifyBtnTop')) return;
    const notifyBtn = document.createElement('button');
    notifyBtn.className = 'icon-btn';
    notifyBtn.id = 'notifyBtnTop';
    notifyBtn.title = 'تفعيل التنبيهات';
    notifyBtn.innerHTML = '🔔 <span>التنبيهات</span>';
    topActions.insertBefore(notifyBtn, topActions.firstChild);
    notifyBtn.onclick = requestNotificationPermission;
  }
  
  function requestNotificationPermission() {
    if (!('Notification' in window)) {
      alert('متصفحك لا يدعم الإشعارات');
      return;
    }
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        showToast('تم تفعيل الإشعارات 🔔');
        localStorage.setItem('minaas-notifications', 'enabled');
        scheduleAllNotifications();
        sendNotification('🔔 مِئناس', 'تم تفعيل الإشعارات بنجاح!');
      } else {
        showToast('تم رفض الإشعارات');
        localStorage.setItem('minaas-notifications', 'disabled');
      }
    });
  }
  
  function sendNotification(title, body) {
    if (Notification.permission !== 'granted') return;
    try {
      new Notification(title, {
        body: body,
        icon: 'icon-192.png',
        badge: 'icon-192.png',
        vibrate: [200, 100, 200],
        tag: 'minaas-notification'
      });
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    } catch (e) { console.error('Notification error:', e); }
  }
  
  function schedulePrayerNotifications() {
    const settings = JSON.parse(localStorage.getItem('minaas-notif-settings') || '{}');
    if (settings.adhan === false) return;
    const savedTimings = localStorage.getItem('minaas-prayer-timings');
    if (!savedTimings) return;
    const prayerTimings = JSON.parse(savedTimings);
    const names = { Fajr: 'الفجر', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const toMinutes = (time) => { const [h, m] = time.split(':').map(Number); return h * 60 + m; };
    Object.keys(names).forEach(key => {
      const prayerTime = prayerTimings[key];
      if (!prayerTime) return;
      const prayerMinutes = toMinutes(prayerTime);
      const diff = prayerMinutes - currentMinutes;
      if (diff > 0 && diff <= 10) {
        setTimeout(() => sendNotification(`🕌 حان وقت ${names[key]} قريباً`, `تجهّز للصلاة — باقي ${AR(Math.round(diff))} دقائق`), diff * 60 * 1000);
      }
      if (diff >= 0 && diff < 1) {
        setTimeout(() => sendNotification(`🕌 حان وقت صلاة ${names[key]}`, 'الله أكبر — حيّ على الصلاة'), diff * 60 * 1000);
      }
    });
  }
  
  function scheduleAdhkarNotifications() {
    const settings = JSON.parse(localStorage.getItem('minaas-notif-settings') || '{}');
    const now = new Date();
    const hour = now.getHours();
    const today = now.toDateString();
    if (settings.morning !== false && hour >= 7 && hour < 9) {
      const morningKey = `minaas-morning-${today}`;
      if (!localStorage.getItem(morningKey)) {
        setTimeout(() => { sendNotification('☀️ أذكار الصباح', 'ابدأ يومك بذكر الله'); localStorage.setItem(morningKey, 'sent'); }, (9 - hour) * 60 * 60 * 1000);
      }
    }
    if (settings.evening !== false && hour >= 16 && hour < 18) {
      const eveningKey = `minaas-evening-${today}`;
      if (!localStorage.getItem(eveningKey)) {
        setTimeout(() => { sendNotification('🌙 أذكار المساء', 'حصّن نفسك بذكر الله'); localStorage.setItem(eveningKey, 'sent'); }, (18 - hour) * 60 * 60 * 1000);
      }
    }
  }
  
  function scheduleTaskNotifications() {
    const settings = JSON.parse(localStorage.getItem('minaas-notif-settings') || '{}');
    if (settings.tasks === false) return;
    const { tasks, today } = getTasks();
    const list = tasks[today];
    if (!list || list.length === 0) return;
    const uncompleted = list.filter(t => !t.done);
    if (uncompleted.length === 0) return;
    const now = new Date();
    const hour = now.getHours();
    if (hour >= 20 && hour < 22) {
      const taskKey = `minaas-tasks-${today}`;
      if (!localStorage.getItem(taskKey)) {
        setTimeout(() => { sendNotification('✓ مهام اليوم', `عندك ${AR(uncompleted.length)} مهام متبقية`); localStorage.setItem(taskKey, 'sent'); }, (22 - hour) * 60 * 60 * 1000);
      }
    }
  }
  
  function scheduleAllNotifications() {
    if (localStorage.getItem('minaas-notifications') !== 'enabled') return;
    schedulePrayerNotifications();
    scheduleAdhkarNotifications();
    scheduleTaskNotifications();
  }
  
  function buildNotificationSettings() {
    const main = document.querySelector('.main');
    if (!main) return;
    if (document.getElementById('notificationSection')) {
      $$('.view').forEach(v => v.classList.remove('active'));
      $('#notificationSection').classList.add('active');
      return;
    }
    const section = document.createElement('section');
    section.className = 'view active';
    section.id = 'notificationSection';
    section.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">التنبيهات والإشعارات</span>
        <h1>إعدادات التنبيهات</h1>
        <p>تحكّم في الإشعارات التي تصلك.</p>
      </div>
      <div class="notif-settings">
        <div class="notif-card">
          <div class="notif-icon">🕌</div>
          <div class="notif-info"><h3>إشعارات الأذان</h3><p>تنبيه قبل الأذان بـ 10 دقائق وعند وقت الصلاة</p></div>
          <label class="switch"><input type="checkbox" id="notifAdhan" checked><span class="slider"></span></label>
        </div>
        <div class="notif-card">
          <div class="notif-icon">☀️</div>
          <div class="notif-info"><h3>أذكار الصباح</h3><p>تذكير يومي بين 7-9 صباحاً</p></div>
          <label class="switch"><input type="checkbox" id="notifMorning" checked><span class="slider"></span></label>
        </div>
        <div class="notif-card">
          <div class="notif-icon">🌙</div>
          <div class="notif-info"><h3>أذكار المساء</h3><p>تذكير يومي بين 4-6 مساءً</p></div>
          <label class="switch"><input type="checkbox" id="notifEvening" checked><span class="slider"></span></label>
        </div>
        <div class="notif-card">
          <div class="notif-icon">✓</div>
          <div class="notif-info"><h3>تذكير المهام</h3><p>تنبيه بالمهام المتبقية في المساء</p></div>
          <label class="switch"><input type="checkbox" id="notifTasks" checked><span class="slider"></span></label>
        </div>
        <button class="primary-btn" id="testNotifBtn" style="margin-top:20px;width:100%">🔔 اختبار إشعار</button>
        <div class="notif-status" id="notifStatus"></div>
      </div>`;
    main.appendChild(section);
    const settings = JSON.parse(localStorage.getItem('minaas-notif-settings') || '{}');
    $('#notifAdhan').checked = settings.adhan !== false;
    $('#notifMorning').checked = settings.morning !== false;
    $('#notifEvening').checked = settings.evening !== false;
    $('#notifTasks').checked = settings.tasks !== false;
    const status = $('#notifStatus');
    if (Notification.permission === 'granted') status.innerHTML = '<div class="status-ok">✓ الإشعارات مفعّلة</div>';
    else if (Notification.permission === 'denied') status.innerHTML = '<div class="status-err">✗ الإشعارات مرفوضة — فعّلها من إعدادات المتصفح</div>';
    else status.innerHTML = '<div class="status-warn">⚠ لم تُفعَّل بعد — اضغط الزر في الأعلى</div>';
    $('#notifAdhan').onchange = (e) => saveNotifSetting('adhan', e.target.checked);
    $('#notifMorning').onchange = (e) => saveNotifSetting('morning', e.target.checked);
    $('#notifEvening').onchange = (e) => saveNotifSetting('evening', e.target.checked);
    $('#notifTasks').onchange = (e) => saveNotifSetting('tasks', e.target.checked);
    $('#testNotifBtn').onclick = () => {
      if (Notification.permission !== 'granted') { requestNotificationPermission(); return; }
      sendNotification('🔔 مِئناس — اختبار', 'الإشعارات تعمل بنجاح!');
      showToast('تم إرسال إشعار تجريبي');
    };
  }
  
  function saveNotifSetting(key, value) {
    const settings = JSON.parse(localStorage.getItem('minaas-notif-settings') || '{}');
    settings[key] = value;
    localStorage.setItem('minaas-notif-settings', JSON.stringify(settings));
    showToast('تم حفظ الإعدادات ✓');
  }
  
  function addSettingsButton() {
    const sideNav = document.querySelector('.side-nav');
    const mobileNav = document.querySelector('.mobile-nav');
    if (!sideNav || !mobileNav) return;
    if (document.querySelector('[data-view="notifications"]')) return;
    const btn = document.createElement('button');
    btn.className = 'nav-item';
    btn.dataset.view = 'notifications';
    btn.innerHTML = '<span>🔔</span> التنبيهات';
    sideNav.appendChild(btn);
    const mobileBtn = document.createElement('button');
    mobileBtn.dataset.view = 'notifications';
    mobileBtn.innerHTML = '<span>🔔</span>التنبيهات';
    mobileNav.appendChild(mobileBtn);
    function openNotif() {
      $$('.view').forEach(v => v.classList.remove('active'));
      $$('[data-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mobileBtn.classList.add('active');
      buildNotificationSettings();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    btn.onclick = openNotif;
    mobileBtn.onclick = openNotif;
  }
  
  addNotificationButton();
  addSettingsButton();
  
  if ('Notification' in window && Notification.permission === 'granted') {
    localStorage.setItem('minaas-notifications', 'enabled');
    scheduleAllNotifications();
  }
  
  setInterval(scheduleAllNotifications, 60000);
})();
/* ═══════════════════════════════════════════════
   مِئناس — مكتبة الأذكار الكاملة
   ═══════════════════════════════════════════════ */
(function() {
  "use strict";
  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);
  const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  
  function showToast(msg) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast"; t.className = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  
  /* ── مكتبة الأذكار الكاملة ── */
  const adhkarLibrary = {
    morning: [
      { id: "m1", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
      { id: "m2", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1 },
      { id: "m3", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
      { id: "m4", text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.", count: 3 },
      { id: "m5", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1 },
      { id: "m6", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3 },
      { id: "m7", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", count: 1 },
      { id: "m8", text: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ.", count: 3 },
      { id: "m9", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", count: 10 }
    ],
    
    evening: [
      { id: "e1", text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
      { id: "e2", text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 },
      { id: "e3", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
      { id: "e4", text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4 },
      { id: "e5", text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7 },
      { id: "e6", text: "اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا.", count: 1 },
      { id: "e7", text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3 }
    ],
    
    study: [
      { id: "s1", text: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي.", count: 1 },
      { id: "s2", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", count: 1 },
      { id: "s3", text: "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.", count: 1 },
      { id: "s4", text: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", count: 1 },
      { id: "s5", text: "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا.", count: 1 },
      { id: "s6", text: "سُبْحَانَ رَبِّي الْعَظِيمِ.", count: 3 }
    ],
    
    leaving: [
      { id: "l1", text: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", count: 1 },
      { id: "l2", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ.", count: 1 },
      { id: "l3", text: "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.", count: 1 },
      { id: "l4", text: "اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي.", count: 1 }
    ],
    
    daily: [
      { id: "d1", text: "سُبْحَانَ اللَّهِ.", count: 33 },
      { id: "d2", text: "الْحَمْدُ لِلَّهِ.", count: 33 },
      { id: "d3", text: "اللَّهُ أَكْبَرُ.", count: 34 },
      { id: "d4", text: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 10 },
      { id: "d5", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ.", count: 10 },
      { id: "d6", text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", count: 10 },
      { id: "d7", text: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ.", count: 10 },
      { id: "d8", text: "أَسْتَغْفِرُ اللَّهَ.", count: 100 },
      { id: "d9", text: "اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَارْزُقْنِي وَعَافِنِي.", count: 10 }
    ],
    
    sleep: [
      { id: "sl1", text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1 },
      { id: "sl2", text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3 },
      { id: "sl3", text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1 },
      { id: "sl4", text: "اللَّهُمَّ رَبَّ السَّمَاوَاتِ السَّبْعِ وَرَبَّ الْعَرْشِ الْعَظِيمِ، رَبَّنَا وَرَبَّ كُلِّ شَيْءٍ، فَالِقَ الْحَبِّ وَالنَّوَى، وَمُنَزِّلَ التَّوْرَاةِ وَالْإِنْجِيلِ وَالْفُرْقَانِ، أَعُوذُ بِكَ مِنْ شَرِّ كُلِّ شَيْءٍ أَنْتَ آخِذٌ بِنَاصِيَتِهِ.", count: 1 }
    ],
    
    food: [
      { id: "f1", text: "بِسْمِ اللَّهِ.", count: 1 },
      { id: "f2", text: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ، مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.", count: 1 },
      { id: "f3", text: "اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْرًا مِنْهُ.", count: 1 }
    ],
    
    mosque: [
      { id: "mo1", text: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.", count: 1 },
      { id: "mo2", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.", count: 1 },
      { id: "mo3", text: "أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ، مِنَ الشَّيْطَانِ الرَّجِيمِ.", count: 1 }
    ]
  };
  
  /* ── بناء واجهة الأذكار المحدّثة ── */
  function buildAdhkarPage() {
    const main = document.querySelector('.main');
    if (!main) return;
    
    // نتأكد ما نبنيها مرتين
    if (document.getElementById('adhkarSection')) return;
    
    const section = document.createElement('section');
    section.className = 'view active';
    section.id = 'adhkarSection';
    section.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">وِردك بين يديك</span>
        <h1>الأذكار</h1>
        <p>اختر وِردك، واقرأه على مهل. لا تستعجل قلبك.</p>
      </div>
      
      <div class="adhkar-tabs" id="adhkarTabs">
        <button class="adhkar-tab active" data-kind="morning">☀️ الصباح</button>
        <button class="adhkar-tab" data-kind="evening">🌙 المساء</button>
        <button class="adhkar-tab" data-kind="study">📚 الدراسة</button>
        <button class="adhkar-tab" data-kind="leaving">🚪 الخروج</button>
        <button class="adhkar-tab" data-kind="daily">✨ يومية</button>
        <button class="adhkar-tab" data-kind="sleep">😴 النوم</button>
        <button class="adhkar-tab" data-kind="food">🍽️ الطعام</button>
        <button class="adhkar-tab" data-kind="mosque">🕌 المسجد</button>
      </div>
      
      <div class="adhkar-list" id="adhkarList"></div>
    `;
    
    main.appendChild(section);
    
    // ربط الأزرار
    $$('.adhkar-tab').forEach(tab => {
      tab.onclick = () => {
        $$('.adhkar-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderAdhkar(tab.dataset.kind);
      };
    });
    
    // عرض أذكار الصباح افتراضياً
    renderAdhkar('morning');
  }
  
  /* ── عرض الأذكار ── */
  function renderAdhkar(kind) {
    const list = $('#adhkarList');
    if (!list) return;
    
    const adhkar = adhkarLibrary[kind] || [];
    
    if (adhkar.length === 0) {
      list.innerHTML = '<div class="empty-state">لا توجد أذكار في هذا القسم</div>';
      return;
    }
    
    list.innerHTML = adhkar.map((d, i) => `
      <article class="adhkar-card" data-id="${d.id}">
        <div class="adhkar-header">
          <span class="adhkar-num">${AR(i + 1)}</span>
          <span class="adhkar-count">التكرار: ${AR(d.count)} ${d.count === 1 ? 'مرة' : 'مرات'}</span>
        </div>
        <div class="adhkar-text">${d.text}</div>
        <div class="adhkar-actions">
          <button class="adhkar-btn copy-btn" data-text="${d.text}">📋 نسخ</button>
          <button class="adhkar-btn count-btn" data-id="${d.id}" data-max="${d.count}">
            <span class="count-display">٠</span> / ${AR(d.count)}
          </button>
        </div>
      </article>
    `).join('');
    
    // ربط الأزرار
    $$('.copy-btn').forEach(btn => {
      btn.onclick = async () => {
        await navigator.clipboard.writeText(btn.dataset.text);
        showToast('تم نسخ الذكر 📋');
      };
    });
    
    $$('.count-btn').forEach(btn => {
      let current = 0;
      const max = parseInt(btn.dataset.max);
      const display = btn.querySelector('.count-display');
      
      btn.onclick = () => {
        if (current < max) {
          current++;
          display.textContent = AR(current);
          btn.style.background = current === max ? '#1c594c' : '';
          btn.style.color = current === max ? '#fff' : '';
          
          if (current === max) {
            showToast('✓ أتممت هذا الذكر');
            if (navigator.vibrate) navigator.vibrate(50);
          }
        }
      };
    });
  }
  
  /* ── إضافة زر الأذكار في التنقل ── */
  function addAdhkarNavButton() {
    const sideNav = document.querySelector('.side-nav');
    const mobileNav = document.querySelector('.mobile-nav');
    if (!sideNav || !mobileNav) return;
    
    // نتأكد ما نضيفه مرتين
    if (document.querySelector('[data-view="adhkar-page"]')) return;
    
    const btn = document.createElement('button');
    btn.className = 'nav-item';
    btn.dataset.view = 'adhkar-page';
    btn.innerHTML = '<span>📿</span> الأذكار';
    sideNav.appendChild(btn);
    
    const mobileBtn = document.createElement('button');
    mobileBtn.dataset.view = 'adhkar-page';
    mobileBtn.innerHTML = '<span>📿</span>الأذكار';
    mobileNav.appendChild(mobileBtn);
    
    function openAdhkar() {
      $$('.view').forEach(v => v.classList.remove('active'));
      $$('[data-view]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mobileBtn.classList.add('active');
      buildAdhkarPage();
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    
    btn.onclick = openAdhkar;
    mobileBtn.onclick = openAdhkar;
  }
  
  /* ── التهيئة ── */
  addAdhkarNavButton();
})();
/* ═══ مِئناس — إصلاح التفسير + ضمان الإغلاق ═══ */
(function(){
  "use strict";
  const $ = s => document.querySelector(s);
  const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
  const QAPI = "https://api.alquran.cloud/v1";

  // 1) نضمن إن زر الإغلاق يشتغل حتى لو الـ sheet قديم
  function bindClose(){
    const x = $("#shClose");
    if (x) x.onclick = () => { const s = $("#qSheet"); if (s) s.hidden = true; };
    const s = $("#qSheet");
    if (s) s.addEventListener("click", e => { if (e.target.id === "qSheet") s.hidden = true; });
  }
  bindClose();

  // 2) نجلب التفسير آية-آية (أضمن من جلب السورة كاملة)
  async function loadTafsir(surah, ayah){
    const box = $("#shTafsir"); if (!box) return;
    box.textContent = "جاري جلب التفسير...";
    try {
      const r = await fetch(`${QAPI}/ayah/${surah}:${ayah}/ar.muyassar`);
      const j = await r.json();
      box.textContent = (j.data && j.data.text) ? j.data.text : "التفسير غير متاح.";
    } catch(e){ box.textContent = "تعذّر جلب التفسير — تحقّق من الإنترنت."; }
  }

  // 3) لما تفتح أي سورة، نحمّل التفسير عند الضغط على الآية
  document.addEventListener("click", e => {
    const ay = e.target.closest(".ayah");
    if (!ay) return;
    // نأخذ رقم السورة من العنصر الأب أو من المتغير العام
    const surahNum = window.curSurah || ay.closest("#surahReader")?.dataset?.s;
    const ayahNum = +ay.dataset.a;
    if (surahNum) setTimeout(() => loadTafsir(surahNum, ayahNum), 60);
  }, true);

  // 4) نخلي رقم السورة متاح (نقرأه من عنوان السورة)
  const titleEl = $("#qTitle");
  if (titleEl){
    const mo = new MutationObserver(() => {
      const s = window.surahs && window.surahs.find(x => x.name === titleEl.textContent);
      if (s) window.curSurah = s.number;
    });
    mo.observe(titleEl, {childList:true, characterData:true, subtree:true});
  }

  // 5) إعادة ربط كل دقيقة (لو الصفحة اتبنت متأخر)
  setInterval(bindClose, 2000);
})();
/* ═══ مِئناس — وقفة اليوم تتغير كل يوم ═══ */
(function(){
  "use strict";
  const quotes = [
    {m:"القليل الدائم خيرٌ من الكثير المنقطع.", s:"خذ من يومك لحظةً للذكر، ولو كانت قصيرة."},
    {m:"﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾", s:"الرعد · ٢٨ — اجعل لقلبك سكناً في الذكر."},
    {m:"﴿ فَاذْكُرُونِي أَذْكُرْكُمْ ﴾", s:"البقرة · ١٥٢ — اذكره، يذكرك."},
    {m:"﴿ وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ﴾", s:"الطلاق · ٢ — للضيق مخرج، وللهمّ فرج."},
    {m:"﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾", s:"الشرح · ٥ — بعد كل ضيقٍ سعة."},
    {m:"﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾", s:"طه · ١١٤ — لا تشبع من الخير والعلم."},
    {m:"﴿ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ ﴾", s:"البقرة · ١٥٣ — اصبر، فأنت لست وحدك."},
    {m:"﴿ حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴾", s:"آل عمران · ١٧٣ — فوّض أمرك لمن لا يضيع عنده."},
    {m:"﴿ وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ ﴾", s:"البقرة · ٢١٦ — ما تظنّه شراً قد يكون خيراً."},
    {m:"﴿ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً ﴾", s:"البقرة · ٢٠١ — اطلب الخير كله."},
    {m:"«أقرب ما يكون العبد من ربه وهو ساجد.»", s:"حديث — أكثر من الدعاء في السجود."},
    {m:"«الكلمة الطيبة صدقة.»", s:"متفق عليه — لا تحتقر شيئاً من الخير."},
    {m:"«تبسّمك في وجه أخيك صدقة.»", s:"رواه الترمذي — نيةٌ صافية وأثرٌ كبير."},
    {m:"«خيركم من تعلّم القرآن وعلّمه.»", s:"رواه البخاري — كن من أهل الله."},
    {m:"«أحبّ الأعمال إلى الله أدومها وإن قلّ.»", s:"متفق عليه — الاستمرار سرّ القبول."},
    {m:"«ابدأ يومك بـ (سبحان الله وبحمده).»", s:"من أذكار الصباح — بركةٌ في وقتك."},
    {m:"﴿ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾", s:"غافر · ٦٠ — بابٌ لم يُغلق أبداً."},
    {m:"﴿ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ﴾", s:"الحديد · ٤ — لستَ وحدك في أي مكان."},
    {m:"﴿ لَن يَنَالَ اللَّهَ لُحُومُهَا وَلَا دِمَاؤُهَا ﴾", s:"الحج · ٣٧ — النيّة هي المقصودة."},
    {m:"﴿ يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ ﴾", s:"المجادلة · ١١ — العلم نورٌ يرفع صاحبه."}
  ];

  // نحسب رقم اليوم في السنة ← نفس الجملة طول اليوم، وتتغير غداً
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  const q = quotes[dayOfYear % quotes.length];

  const box = document.querySelector('.daily-quote');
  if (box) {
    const p = box.querySelector('p');
    const s = box.querySelector('small');
    if (p) p.textContent = q.m;
    if (s) s.textContent = q.s;
  }
})();
/* ═══════════════════════════════════════════════
   مِئناس — الترقية: زاد اليوم + آية مسموعة + اقتراح
   ═══════════════════════════════════════════════ */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
  var QAPI = "https://api.alquran.cloud/v1";

  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(window.__mToast);
    window.__mToast = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ── 1) زاد اليوم ── */
  var ZAD = [
    { t: "محاسبة النفس", a: "لو كنتَ حنونًا على نفسك لدرجة تبرّر أخطاءك، فهذا ليس حنانًا بل تركٌ للنفس تتمادى في الخطأ. اعترف بغلطك وبادر بإصلاحه، ولا تجعل التكرار يهوّن عليك المعصية.", e: "﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾ [العنكبوت: 69]", w: "ما الأمر الذي تعرف أنك بحاجة لإصلاحه لكنك ما زلت تؤجّله؟", f: "راجع نفسك كل يوم، بادر بالتوبة، ردّ الحقوق، وخذ خطوة تمنع تكرار الخطأ.", r: "لا تؤجّل إصلاح نفسك؛ فعمرك يمضي، ولا تعلم متى يكون لقاؤك بالله." },
    { t: "الغيبة والنميمة", a: "ليس كل كلام يُقال عاديًا؛ ذكرك شخصًا بما يكره في غيابه غيبة، ونقلك الكلام للإفساد نميمة. الاثنان يزرعان العداوة ويهدمان العلاقات.", e: "﴿وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾ [الحجرات: 12]", w: "هل ترضى أن يتحدث الناس عنك بما تكره في غيابك؟", f: "أوقف الكلام، لا تنقل ما يفسد العلاقات، اذكر الناس بالخير، وإن أخطأت فتب.", r: "لا تجعل لسانك سببًا في ضياع حسناتك وإيذاء غيرك." },
    { t: "الإخلاص والرياء", a: "ليس كل عمل ظاهر للناس دليلًا على صلاح صاحبه؛ العبرة بالنية. اطلب رضا الله لا إعجاب الناس.", e: "﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾ [البينة: 5]", w: "لو لم يرك أحد ولم يمدحك أحد، هل ستستمر في عملك؟", f: "جدّد نيتك قبل العمل وأثناءه، أخفِ بعض أعمال الخير، لا تجعل مدح الناس هدفك.", r: "الناس قد تنسى أعمالك، لكن الله يعلم ما أخفيت وما أعلنت." },
    { t: "باب التوبة مفتوح", a: "مهما كثرت أخطاؤك لا تجعلها سببًا لليأس من رحمة الله. ارجع إليه، لكن لا تجعل سعة الرحمة عذرًا للاستمرار في الذنب.", e: "﴿لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾ [الزمر: 53]", w: "هل تؤجّل توبتك لأنك تظن أنك لن تتغير؟", f: "اترك الذنب، اندم عليه، اعزم على عدم العودة، وردّ الحقوق إن تعلّق الخطأ بالناس.", r: "لا تؤجّل الرجوع إلى الله؛ ابدأ اليوم مهما كان ماضيك." },
    { t: "التواضع", a: "لا تظن أن مكانتك أو علمك يعطيك الحق في التقليل من غيرك. التواضع لا ينقص قدرك، بل يعلّمك احترام الناس.", e: "﴿وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ﴾ [لقمان: 18]", w: "هل تتقبل النصيحة ممن هو أصغر منك؟", f: "اقبل الحق من أي أحد، لا تسخر من أحد، وانسب الفضل لله.", r: "لا تأخذ من الدنيا كبرًا، واترك فيها أثرًا طيبًا." },
    { t: "بر الوالدين", a: "قد تنشغل بدراستك وأمورك وتنسى أن أقرب الناس إليك حقًا هما والداك. برّهما ليس كلمة، بل احترام ورحمة واهتمام.", e: "﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾ [الإسراء: 23]", w: "هل يسمع والداك منك الكلام الطيب؟ وهل تعطيهما من وقتك؟", f: "بادر بالسؤال عنهما، ساعدهما، اخفض صوتك، وادعُ لهما دائمًا.", r: "لا تؤجّل الإحسان إليهما إلى وقت قد لا تجده." },
    { t: "حفظ الأمانة", a: "الأمانة ليست مالًا فقط؛ الأسرار والوعود والمسؤوليات أمانات. لا تستهين بحق أعطاه لك غيرك.", e: "﴿إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا﴾ [النساء: 58]", w: "هل ترجع ما تستعيره كما أخذته؟ وهل تحفظ أسرار من وثق فيك؟", f: "أدِّ الحقوق، احفظ الأسرار، التزم بوعودك، ولا تقبل مسؤولية لا تنوي القيام بها.", r: "الأمانات حقوق، فلا تلقَ الله وقد ضيّعت حقوق الناس." },
    { t: "هجر القرآن", a: "القرآن ليس كتابًا على الرف ولا لشهر رمضان فقط؛ هو كتاب هداية نحتاجه كل يوم.", e: "﴿يَا رَبِّ إِنَّ قَوْمِي اتَّخَذُوا هَٰذَا الْقُرْآنَ مَهْجُورًا﴾ [الفرقان: 30]", w: "متى كانت آخر مرة فتحت المصحف وقرأت بتدبّر؟", f: "خصّص وقتًا يوميًا ولو قليلًا، حاول فهم ما تقرأ، وطبّق ما تتعلمه.", r: "اجعل للقرآن نصيبًا من عمرك قبل أن تنشغل بما لا ينفعك." },
    { t: "الصلاة على النبي ﷺ", a: "الصلاة على النبي عبادة عظيمة وسبب للأجر، خصوصًا يوم الجمعة.", e: "﴿إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ﴾ [الأحزاب: 56]", w: "هل جعلت الصلاة على النبي جزءًا من يومك؟", f: "أكثر منها خلال يومك، واجعل لك وقتًا ثابتًا.", r: "اجعل لسانك عامرًا بذكر الله والصلاة على رسوله ﷺ." },
    { t: "شكر النعم", a: "قد نعتاد النعم حتى ننسى قيمتها: الصحة والأمان والأهل والوقت. لا تنتظر الفقد لتعرف القيمة.", e: "﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾ [إبراهيم: 7]", w: "كم نعمة تعيشها اليوم ولم تتوقف لتشكر الله عليها؟", f: "احمد الله بقلبك ولسانك، استعمل نعمته في طاعته، واشكر من أحسن إليك.", r: "لا تجعل أيامك تمرّ في عدّ ما ينقصك، وانظر إلى ما أنعم الله به عليك." },
    { t: "قيام الليل", a: "قيام الليل ليس للصالحين فقط؛ هي فرصة لكل من يريد التقرب إلى الله، ولو بركعتين في هدوء الليل.", e: "﴿وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَّكَ﴾ [الإسراء: 79]", w: "هل تستطيع أن تقتطع دقائق تقف فيها بين يدي الله؟", f: "ابدأ بركعتين، حافظ على الوتر، لا تُحمّل نفسك فوق طاقتها.", r: "اجعل لك خبيئة من العمل الصالح لا يعلم بها إلا الله." },
    { t: "صلة الرحم", a: "ليس كل خلاف مبررًا لقطع العلاقة، وليس كل انشغال مبررًا لنسيان الأقارب.", e: "﴿وَاتَّقُوا اللَّهَ الَّذِي تَسَاءَلُونَ بِهِ وَالْأَرْحَامَ﴾ [النساء: 1]", w: "من قريب طال غيابك عنه ولم تسأل عليه؟", f: "بادر برسالة أو اتصال، اسأل عن أحوالهم، أحسن إليهم حتى لو قصّروا.", r: "لا تجعل الخلافات العابرة تقطع أواصر رحمك." }
  ];
  var START = Date.UTC(2026, 11, 18) / 86400000;
  function zadIdx() { var dn = Math.floor((Date.now() + 7200000) / 86400000); return (((dn - START) % ZAD.length) + ZAD.length) % ZAD.length; }
  var zi = zadIdx();

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function drawZad() {
    var z = ZAD[zi], b = $("#zadBody"); if (!z || !b) return;
    $("#zadTitle").textContent = "زاد اليوم | " + z.t;
    b.innerHTML =
      '<p class="zad-p">' + esc(z.a) + '</p>' +
      '<div class="zad-box"><b>الدليل</b><p>' + esc(z.e) + '</p></div>' +
      '<div class="zad-box"><b>وقفة مع نفسك</b><p>' + esc(z.w) + '</p></div>' +
      '<div class="zad-box"><b>كيف تصلح ذلك؟</b><p>' + esc(z.f) + '</p></div>' +
      '<div class="zad-box zad-r"><b>تذكّر أنك راحل..</b><p>' + esc(z.r) + '</p></div>' +
      '<div class="zad-nav"><button class="soft-btn" id="zadPrev">→ السابق</button><button class="primary-btn" id="zadImg">📤 مشاركة كصورة</button><button class="soft-btn" id="zadNext">التالي ←</button></div>';
    $("#zadPrev").onclick = function () { zi = (zi - 1 + ZAD.length) % ZAD.length; drawZad(); };
    $("#zadNext").onclick = function () { zi = (zi + 1) % ZAD.length; drawZad(); };
    $("#zadImg").onclick = function () { makeImage(z); };
  }
  function buildZad() {
    if ($("#zadCard")) return;
    var anchor = $("#home .daily-quote"); if (!anchor) return;
    var c = document.createElement("div"); c.className = "zad-card"; c.id = "zadCard";
    c.innerHTML = '<h2 id="zadTitle">زاد اليوم</h2><div id="zadBody"></div>';
    anchor.insertAdjacentElement("afterend", c);
    drawZad();
  }

  /* ── مشاركة كصورة (canvas) ── */
  function wrapText(ctx, text, max) {
    var words = String(text).split(" "), out = [], line = "";
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > max && line) { out.push(line); line = w; } else line = test;
    });
    if (line) out.push(line);
    return out;
  }
  function makeImage(z) {
    var c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
    var x = c.getContext("2d");
    var g = x.createLinearGradient(0, 0, 1080, 1350);
    g.addColorStop(0, "#3d5575"); g.addColorStop(1, "#1c594c");
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    x.strokeStyle = "rgba(240,203,217,.35)"; x.lineWidth = 3;
    x.strokeRect(40, 40, 1000, 1270);
    function render() {
      x.fillStyle = "#f0cbd9"; x.font = "700 34px Amiri, serif"; x.textAlign = "right"; x.direction = "rtl";
      x.fillText("زاد اليوم — مِئناس", 1000, 130);
      x.fillStyle = "#fff"; x.font = "700 52px Amiri, serif";
      x.fillText(z.t, 1000, 210);
      x.fillStyle = "#eef3fb"; x.font = "400 40px Amiri, serif";
      var y = 300;
      wrapText(x, z.a, 900).forEach(function (ln) { x.fillText(ln, 1000, y); y += 62; });
      y += 30; x.fillStyle = "#f4d6e2"; x.font = "italic 400 38px Amiri, serif";
      wrapText(x, z.e, 900).forEach(function (ln) { x.fillText(ln, 1000, y); y += 60; });
      y += 40; x.fillStyle = "#d1dced"; x.font = "400 32px Amiri, serif";
      wrapText(x, "تذكّر أنك راحل.. " + z.r, 900).forEach(function (ln) { x.fillText(ln, 1000, y); y += 50; });
      x.fillStyle = "#f0cbd9"; x.font = "700 30px Tajawal, sans-serif";
      x.fillText("مِئناس — رفيق القرآن والذِّكر", 1000, 1280);
      c.toBlob(function (b) {
        var file = new File([b], "zad-minaas.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: "زاد اليوم — مِئناس" }).catch(function () {});
        } else {
          var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "zad-minaas.png"; a.click();
        }
        toast("تم إنشاء الصورة 📤");
      });
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(render); else render();
  }

  /* ── 2) آية اليوم المسموعة ── */
  var curNum = 0, audio = new Audio();
  function buildAyah() {
    if ($("#minaasAyah")) return;
    var anchor = $("#zadCard") || $("#home .daily-quote"); if (!anchor) return;
    var c = document.createElement("div"); c.className = "zad-card"; c.id = "minaasAyah";
    c.innerHTML = '<h2>🔊 آية اليوم</h2><p class="ma-ayah" id="maText">جاري التحميل...</p><div class="zad-nav"><button class="primary-btn" id="maPlay">▶ استماع</button><button class="soft-btn" id="maNext">🔁 آية أخرى</button></div>';
    anchor.insertAdjacentElement("afterend", c);
    loadAyah();
    $("#maNext").onclick = loadAyah;
    $("#maPlay").onclick = function () {
      if (!curNum) return;
      if (audio.paused) {
        audio.src = "https://cdn.islamic.network/quran/audio/128/ar.alafasy/" + curNum + ".mp3";
        audio.play().catch(function () { toast("تعذّر التشغيل — حدّث الصفحة"); });
        this.textContent = "⏸ إيقاف";
      } else { audio.pause(); this.textContent = "▶ استماع"; }
    };
  }
  function loadAyah() {
    var n = 1 + Math.floor(Math.random() * 6236);
    fetch(QAPI + "/ayah/" + n + "/editions/quran-uthmani,ar.muyassar")
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.data) return; curNum = n;
        var a = j.data[0], s = a.surah;
        $("#maText").innerHTML = a.text + ' <span class="ma-ref">[سورة ' + s.name + ' · الآية ' + AR(a.numberInSurah) + ']</span>';
        if (audio && !audio.paused) audio.pause();
        var p = $("#maPlay"); if (p) p.textContent = "▶ استماع";
      })
      .catch(function () { $("#maText").textContent = "تعذّر التحميل — تحقّق من الإنترنت."; });
  }

  /* ── 3) اقتراح الأذكار حسب الوقت ── */
  function suggest() {
    var h = new Date().getHours();
    if (h >= 4 && h < 11) return { k: "morning", ar: "أذكار الصباح", ic: "☀️" };
    if (h >= 11 && h < 18) return { k: "evening", ar: "أذكار المساء", ic: "🌤️" };
    if (h >= 18 && h < 21) return { k: "evening", ar: "أذكار المساء", ic: "🌙" };
    return { k: "sleep", ar: "أذكار النوم", ic: "😴" };
  }
  function buildSuggest() {
    if ($("#minaasSuggest")) return;
    var grid = $("#home .feature-grid"); if (!grid) return;
    var s = suggest();
    var c = document.createElement("div"); c.className = "suggest-card"; c.id = "minaasSuggest";
    c.innerHTML = '<span class="sg-ic">' + s.ic + '</span><div><b>وِردك الآن: ' + s.ar + '</b><small>اقتراح بحسب وقت جهازك</small></div><button class="primary-btn" id="sgGo">ابدأ ←</button>';
    grid.insertAdjacentElement("afterend", c);
    $("#sgGo").onclick = function () {
      var nav = document.querySelector('[data-view="adhkar-page"]');
      if (nav) nav.click();
      setTimeout(function () {
        var tab = document.querySelector('.adhkar-tab[data-kind="' + s.k + '"]');
        if (tab) tab.click();
      }, 150);
    };
  }

  /* ── التهيئة ── */
  function init() { try { buildZad(); buildAyah(); buildSuggest(); } catch (e) { console.error("minaas-upgrade:", e); } }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  setInterval(function () { if (!$("#zadCard")) init(); }, 3000);
})();
/* ═══════════════════════════════════════════════
   مِئناس — السنن + أدعية + مصادر (نسخة نظيفة)
   ═══════════════════════════════════════════════ */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return document.querySelectorAll(s); };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };

  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(window.__mToast);
    window.__mToast = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ═══ السنن والآداب ═══ */
  var SUNAN = {
    rawatib: [
      { t: 'ركعتان قبل الفجر', f: 'خير من الدنيا وما فيها', s: 'رواه مسلم من حديث عائشة رضي الله عنها' },
      { t: '4 ركعات قبل الظهر + 2 بعدها', f: 'من حافظ عليها بنى الله له بيتًا في الجنة', s: 'رواه الترمذي وأبو داود' },
      { t: '2 ركعات بعد المغرب', f: 'من السنن المؤكدة', s: 'متفق عليه' },
      { t: '2 ركعات بعد العشاء', f: 'من السنن المؤكدة', s: 'رواه الترمذي' }
    ],
    friday: [
      { t: 'الاغتسال', f: 'غسل يوم الجمعة واجب على كل محتلم', s: 'متفق عليه' },
      { t: 'السواك', f: 'أن يستن (يستاك) يوم الجمعة', s: 'رواه البخاري' },
      { t: 'التطيب ولبس أحسن الثياب', f: 'من السنن المرغّب فيها', s: 'فتاوى ابن باز' },
      { t: 'التبكير إلى المسجد', f: 'من راح في الساعة الأولى فكأنما قرّب بدنة', s: 'رواه البخاري ومسلم' },
      { t: 'قراءة سورة الكهف', f: 'أضاء له من النور ما بين الجمعتين', s: 'صححه الألباني' },
      { t: 'الإكثار من الصلاة على النبي ﷺ', f: 'من الأعمال المستحبة في يوم الجمعة', s: 'رواه أبو داود' }
    ],
    daily: [
      { t: 'الوتر', f: 'اجعلوا آخر صلاتكم بالليل وترًا', s: 'متفق عليه' },
      { t: 'ركعتا الضحى', f: 'يصبح على كل سلامى من أحدكم صدقة', s: 'رواه مسلم' },
      { t: 'قراءة آية الكرسي قبل النوم', f: 'لم يزل عليه من الله حافظ ولا يقربه شيطان', s: 'رواه البخاري' },
      { t: 'قراءة المعوذات قبل النوم', f: 'نفث في كفيه وقرأ ثم مسح بهما جسده', s: 'متفق عليه' },
      { t: 'الدعاء بين الأذان والإقامة', f: 'لا يُرد', s: 'رواه أبو داود والترمذي' },
      { t: 'الصلاة على النبي عند ذكره', f: 'من صلى علي واحدة صلى الله عليه عشرًا', s: 'رواه مسلم' }
    ]
  };

  function buildSunan() {
    if ($('#sunanSection')) return;
    var main = document.querySelector('.main');
    if (!main) return;

    var sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'sunanSection';
    sec.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">السنن والآداب</span>
        <h1>سنن النبي ﷺ</h1>
        <p>محتوى للقراءة والاطلاع، مع بيان المصادر.</p>
      </div>
      <div class="sunan-tabs">
        <button class="sunan-tab active" data-s="rawatib">السنن الرواتب</button>
        <button class="sunan-tab" data-s="friday">سنن الجمعة</button>
        <button class="sunan-tab" data-s="daily">سنن يومية</button>
      </div>
      <div class="sunan-list" id="sunanList"></div>
    `;
    main.appendChild(sec);

    $$('.sunan-tab').forEach(function (tab) {
      tab.onclick = function () {
        $$('.sunan-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderSunan(tab.dataset.s);
      };
    });
    renderSunan('rawatib');
  }

  function renderSunan(kind) {
    var list = $('#sunanList');
    if (!list) return;
    var data = SUNAN[kind] || [];
    list.innerHTML = data.map(function (s, i) {
      return `<article class="sunan-card">
        <div class="sunan-head">
          <span class="sunan-num">${AR(i + 1)}</span>
          <h3>${s.t}</h3>
        </div>
        <p class="sunan-text">${s.f}</p>
        <div class="sunan-source">📚 ${s.s}</div>
      </article>`;
    }).join('');
  }

  /* ═══ أدعية من القرآن ═══ */
  var QURAN_DUAA = [
    { t: 'دعاء سيدنا آدم', a: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ', s: 'الأعراف · 23' },
    { t: 'دعاء سيدنا نوح', a: 'رَّبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَن دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ', s: 'نوح · 28' },
    { t: 'دعاء سيدنا إبراهيم', a: 'رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ', s: 'البقرة · 127' },
    { t: 'دعاء سيدنا موسى', a: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي', s: 'طه · 25-26' },
    { t: 'دعاء سيدنا يونس', a: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', s: 'الأنبياء · 87' },
    { t: 'دعاء سيدنا زكريا', a: 'رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ', s: 'الأنبياء · 89' },
    { t: 'دعاء المؤمنين', a: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', s: 'البقرة · 201' },
    { t: 'دعاء التوبة', a: 'رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ', s: 'الأعراف · 23' },
    { t: 'دعاء الحفظ', a: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', s: 'آل عمران · 173' },
    { t: 'دعاء الفرج', a: 'لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ', s: 'الأنبياء · 87' },
    { t: 'دعاء الرزق', a: 'رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا', s: 'المائدة · 114' },
    { t: 'دعاء الهداية', a: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', s: 'الفاتحة · 6' }
  ];

  function buildQuranDuaa() {
    if ($('#quranDuaaSection')) return;
    var main = document.querySelector('.main');
    if (!main) return;

    var sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'quranDuaaSection';
    sec.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">أدعية من القرآن الكريم</span>
        <h1>ادعُ بما علّمك الله</h1>
        <p>أدعية الأنبياء والمؤمنين من كتاب الله.</p>
      </div>
      <div class="duaa-list" id="quranDuaaList"></div>
    `;
    main.appendChild(sec);

    $('#quranDuaaList').innerHTML = QURAN_DUAA.map(function (d, i) {
      return `<article class="duaa-card">
        <div class="duaa-head">
          <span class="duaa-num">${AR(i + 1)}</span>
          <h3>${d.t}</h3>
        </div>
        <p class="duaa-text">${d.a}</p>
        <div class="duaa-source">📖 ${d.s}</div>
        <button class="duaa-copy" data-t="${d.a}">📋 نسخ</button>
      </article>`;
    }).join('');

    $$('.duaa-copy').forEach(function (btn) {
      btn.onclick = async function () {
        await navigator.clipboard.writeText(btn.dataset.t);
        toast('تم نسخ الدعاء 📋');
      };
    });
  }

  /* ═══ المصادر والتوثيق ═══ */
  function buildSources() {
    if ($('#sourcesSection')) return;
    var main = document.querySelector('.main');
    if (!main) return;

    var sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'sourcesSection';
    sec.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">المصادر والتوثيق</span>
        <h1>مصادر مِئناس</h1>
        <p>كل محتوى ديني منشور مع مصدره ودرجته.</p>
      </div>
      <div class="sources-list">
        <article class="source-card">
          <h3>📖 القرآن الكريم</h3>
          <p>النص من <b>مجمع الملك فهد لطباعة المصحف الشريف</b></p>
          <p>التفسير الميسر من <b>مجمع الملك فهد</b></p>
          <p>التلاوة من <b>الشيخ مشاري العفاسي</b> (islamic.network)</p>
        </article>
        <article class="source-card">
          <h3>🕌 مواقيت الصلاة</h3>
          <p>من <b>Aladhan API</b> (aladhan.com)</p>
          <p>طريقة الحساب: <b>الهيئة العامة للأوقاف - ليبيا</b> (method=5)</p>
        </article>
        <article class="source-card">
          <h3>📿 الأذكار والأدعية</h3>
          <p>من <b>حصن المسلم</b> - سعيد بن وهف القحطاني</p>
          <p>مع التخريج من <b>صحيح البخاري</b> و<b>صحيح مسلم</b></p>
        </article>
        <article class="source-card">
          <h3>📚 السنن والآداب</h3>
          <p>من <b>رياض الصالحين</b> - الإمام النووي</p>
          <p>و<b>فتاوى ابن باز</b> و<b>ابن عثيمين</b></p>
        </article>
        <article class="source-card">
          <h3>🔔 الإشعارات</h3>
          <p>تعتمد على <b>Notification API</b> للمتصفح</p>
          <p>تعمل عند فتح الموقع أو كتطبيق مثبت (PWA)</p>
        </article>
      </div>
    `;
    main.appendChild(sec);
  }

  /* ═══ إضافة أزرار التنقل ═══ */
  function addNav() {
    var sideNav = document.querySelector('.side-nav');
    var mobileNav = document.querySelector('.mobile-nav');
    if (!sideNav || !mobileNav) return;
    if (document.querySelector('[data-view="sunan-page"]')) return;

    var items = [
      { v: 'sunan-page', i: '📚', l: 'السنن' },
      { v: 'quran-duaa', i: '🤲', l: 'أدعية' },
      { v: 'sources', i: '📋', l: 'المصادر' }
    ];

    items.forEach(function (it) {
      var b = document.createElement('button');
      b.className = 'nav-item';
      b.dataset.view = it.v;
      b.innerHTML = '<span>' + it.i + '</span> ' + it.l;
      sideNav.appendChild(b);

      var mb = document.createElement('button');
      mb.dataset.view = it.v;
      mb.innerHTML = '<span>' + it.i + '</span>' + it.l;
      mobileNav.appendChild(mb);

      function openView() {
        $$('.view').forEach(function (v) { v.classList.remove('active'); });
        $$('.nav-item').forEach(function (btn) { btn.classList.remove('active'); });
        b.classList.add('active');
        mb.classList.add('active');
        if (it.v === 'sunan-page') buildSunan();
        if (it.v === 'quran-duaa') buildQuranDuaa();
        if (it.v === 'sources') buildSources();
        window.scrollTo({ top: 0, behavior: 'instant' });
      }

      b.onclick = openView;
      mb.onclick = openView;
    });
  }

  /* ═══ التهيئة ═══ */
  addNav();
})();
/* ═══ مِئناس — نظام التثبيت (PWA) ═══ */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var deferredPrompt = null;

  function showToast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(window.__mToast);
    window.__mToast = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ── 1) التقاط حدث التثبيت ── */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    var btn = $('#installBtn');
    if (btn) {
      btn.hidden = false;
      btn.innerHTML = '⇩ <span>ثبّت التطبيق</span>';
      btn.onclick = doInstall;
    }
    showToast('💡 يمكنك تثبيت مِئناس كتطبيق!');
  });

  /* ── 2) تنفيذ التثبيت ── */
  function doInstall() {
    if (!deferredPrompt) {
      showManualInstructions();
      return;
    }
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(function (result) {
      if (result.outcome === 'accepted') {
        showToast('🎉 تم تثبيت مِئناس بنجاح!');
        var btn = $('#installBtn');
        if (btn) btn.hidden = true;
      } else {
        showToast('تم إلغاء التثبيت');
      }
      deferredPrompt = null;
    });
  }

  /* ── 3) تعليمات يدوية (لآيفون) ── */
  function showManualInstructions() {
    var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var modal = document.createElement('div');
    modal.className = 'install-modal';
    modal.innerHTML = `
      <div class="install-content">
        <div class="install-icon">📲</div>
        <h2>ثبّت مِئناس على جهازك</h2>
        ${isIOS ? `
          <div class="install-steps">
            <div class="step"><b>1.</b> اضغط زر <b>المشاركة</b> <span class="share-icon">⬆️</span> في Safari</div>
            <div class="step"><b>2.</b> اختر <b>«إضافة إلى الشاشة الرئيسية»</b></div>
            <div class="step"><b>3.</b> اضغط <b>«إضافة»</b> في الأعلى</div>
          </div>
          <p class="install-note">💡 على الآيفون، افتح الموقع من <b>Safari</b> وليس Chrome.</p>
        ` : `
          <div class="install-steps">
            <div class="step"><b>1.</b> افتح القائمة <span class="share-icon">⋮</span> في Chrome</div>
            <div class="step"><b>2.</b> اختر <b>«تثبيت التطبيق»</b> أو <b>«إضافة إلى الشاشة الرئيسية»</b></div>
            <div class="step"><b>3.</b> اضغط <b>«تثبيت»</b></div>
          </div>
        `}
        <button class="primary-btn" id="closeInstall">تمام ✓</button>
      </div>
    `;
    document.body.appendChild(modal);
    $('#closeInstall').onclick = function () { modal.remove(); };
    modal.onclick = function (e) { if (e.target === modal) modal.remove(); };
  }

  /* ── 4) عند التثبيت بنجاح ── */
  window.addEventListener('appinstalled', function () {
    showToast('✓ مِئناس الآن على شاشتك! 🌟');
    deferredPrompt = null;
    var btn = $('#installBtn');
    if (btn) btn.hidden = true;
  });

  /* ── 5) إذا التطبيق مثبّت أصلاً ← أخفِ الزر ── */
  function checkInstalled() {
    var isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                       window.navigator.standalone === true;
    if (isStandalone) {
      var btn = $('#installBtn');
      if (btn) btn.hidden = true;
      document.body.classList.add('installed');
    }
  }
  checkInstalled();
  window.addEventListener('beforeunload', checkInstalled);

  /* ── 6) إضافة زر «تثبيت» في القائمة الجانبية ── */
  function addInstallButton() {
    var sideNav = document.querySelector('.side-nav');
    if (!sideNav || document.querySelector('.install-side-btn')) return;
    var btn = document.createElement('button');
    btn.className = 'nav-item install-side-btn';
    btn.innerHTML = '<span>📲</span> ثبّت التطبيق';
    sideNav.appendChild(btn);
    btn.onclick = function () {
      if (deferredPrompt) doInstall();
      else showManualInstructions();
    };
  }

  /* ── 7) شريط تنبيه في الأعلى (للموبايل) ── */
  function showInstallBanner() {
    if (localStorage.getItem('minaas-install-dismissed')) return;
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    var main = document.querySelector('.main');
    if (!main) return;
    var banner = document.createElement('div');
    banner.className = 'install-banner';
    banner.innerHTML = `
      <span>📲 ثبّت مِئناس للوصول السريع بدون إنترنت</span>
      <button class="install-banner-btn" id="bannerInstall">تثبيت</button>
      <button class="install-banner-close" id="bannerClose">✕</button>
    `;
    main.insertBefore(banner, main.firstChild);
    $('#bannerInstall').onclick = function () {
      if (deferredPrompt) doInstall();
      else showManualInstructions();
    };
    $('#bannerClose').onclick = function () {
      banner.remove();
      localStorage.setItem('minaas-install-dismissed', 'yes');
    };
  }

  /* ── 8) العمل بدون إنترنت ── */
  window.addEventListener('online', function () { showToast('✓ عاد الإنترنت'); });
  window.addEventListener('offline', function () { showToast('📴 بدون إنترنت — الأذكار متاحة'); });

  /* ── التهيئة ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      addInstallButton();
      setTimeout(showInstallBanner, 3000);
    });
  } else {
    addInstallButton();
    setTimeout(showInstallBanner, 3000);
  }
})();
/* ═══════════════════════════════════════════════
   مِئناس — الإصلاح الكامل + كل السور + القراء
   ═══════════════════════════════════════════════ */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return document.querySelectorAll(s); };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };

  function toast(msg) {
    var t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(window.__mToast);
    window.__mToast = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  var ADHAN_API = "https://api.aladhan.com/v1";

  /* ═══════════════════════════════════════════════
     1) المواقيت — تبني صح لما تضغط الزر
     ═══════════════════════════════════════════════ */
  function buildPrayerSection() {
    if ($("#prayerSection")) return;
    var main = document.querySelector('.main');
    if (!main) return;

    var sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'prayerSection';
    sec.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">حان وقت الصلاة</span>
        <h1>المواقيت والأذان</h1>
        <p>بتوقيت ليبيا — وبأصوات مؤذنين تختارها.</p>
      </div>
      <div class="prayer-grid">
        <div class="next-prayer-card">
          <small>الصلاة القادمة</small>
          <h2 id="nextPrayerName">...</h2>
          <div class="countdown" id="nextPrayerCount">--:--:--</div>
          <div class="city-line">📍 <span id="cityName">جاري التحديد...</span></div>
        </div>
        <div class="prayer-times-list" id="prayerTimesList">
          <div class="empty-state">جاري جلب المواقيت...</div>
        </div>
      </div>
      <div class="adhan-panel">
        <div class="adhan-title">🎙️ صوت الأذان</div>
        <select id="adhanSelect" class="adhan-select">
          <option value="https://www.islamcan.com/audio/adhan/azan2.mp3">الشيخ علي ملا — المسجد الحرام</option>
          <option value="https://www.islamcan.com/audio/adhan/azan1.mp3">الشيخ عبد الباسط — المسجد النبوي</option>
          <option value="https://www.islamcan.com/audio/adhan/azan3.mp3">الشيخ رفعت — أذان مصري</option>
          <option value="https://www.islamcan.com/audio/adhan/azan4.mp3">الشيخ الطبلاوي</option>
        </select>
        <div class="adhan-controls">
          <button class="soft-btn" id="adhanPlay">▶ تشغيل الآن</button>
          <button class="soft-btn" id="adhanStop">⏹ إيقاف</button>
        </div>
        <audio id="adhanAudio" preload="none"></audio>
      </div>
    `;
    main.appendChild(sec);

    $('#adhanPlay').onclick = function() {
      var audio = $('#adhanAudio');
      audio.src = $('#adhanSelect').value;
      audio.play().catch(function() { toast('اضغط مرة أخرى'); });
    };
    $('#adhanStop').onclick = function() {
      var audio = $('#adhanAudio');
      audio.pause(); audio.currentTime = 0;
    };
    $('#adhanSelect').onchange = function(e) {
      localStorage.setItem('minaas-adhan', e.target.value);
    };
    var saved = localStorage.getItem('minaas-adhan');
    if (saved) { $('#adhanSelect').value = saved; }

    loadPrayerTimes();
  }

  var prayerTimings = null;
  function loadPrayerTimes() {
    var lat = 32.8872, lng = 13.1913, city = 'طرابلس، ليبيا';
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(pos) {
        lat = pos.coords.latitude; lng = pos.coords.longitude;
        fetch(ADHAN_API + '/reverseGeocode?latitude=' + lat + '&longitude=' + lng)
          .then(function(r){return r.json();})
          .then(function(j){ city = j.data.address.city || 'موقعك'; fetchTimings(lat, lng, city); })
          .catch(function(){ fetchTimings(lat, lng, city); });
      }, function(){ fetchTimings(lat, lng, city); }, { timeout: 5000 });
    } else { fetchTimings(lat, lng, city); }
  }

  function fetchTimings(lat, lng, city) {
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var yy = today.getFullYear();
    fetch(ADHAN_API + '/timings/' + dd + '-' + mm + '-' + yy + '?latitude=' + lat + '&longitude=' + lng + '&method=5')
      .then(function(r){return r.json();})
      .then(function(data) {
        prayerTimings = data.data.timings;
        $('#cityName').textContent = city;
        renderPrayerTimes();
        startCountdown();
      })
      .catch(function() { $('#prayerTimesList').innerHTML = '<div class="empty-state">تعذّر جلب المواقيت</div>'; });
  }

  function renderPrayerTimes() {
    var names = { Fajr: 'الفجر', Sunrise: 'الشروق', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
    var now = new Date();
    var currentMinutes = now.getHours() * 60 + now.getMinutes();
    var toMin = function(t) { var p = t.split(':'); return parseInt(p[0]) * 60 + parseInt(p[1]); };
    var nextPrayer = null, minDiff = Infinity;
    $('#prayerTimesList').innerHTML = Object.keys(names).map(function(key) {
      var time = prayerTimings[key];
      var diff = toMin(time) - currentMinutes;
      if (diff >= 0 && diff < minDiff) { minDiff = diff; nextPrayer = { name: names[key], time: time }; }
      var isNext = nextPrayer && nextPrayer.name === names[key];
      return '<div class="prayer-time ' + (isNext ? 'next' : '') + '"><span class="prayer-name">' + names[key] + '</span><span class="prayer-time-val">' + AR(time.slice(0, 5)) + '</span></div>';
    }).join('');
    if (nextPrayer) $('#nextPrayerName').textContent = nextPrayer.name;
  }

  function startCountdown() {
    if (!prayerTimings) return;
    var names = { Fajr: 'الفجر', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
    var now = new Date();
    var curMin = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    var toMin = function(t) { var p = t.split(':'); return parseInt(p[0]) * 60 + parseInt(p[1]); };
    var nextPrayer = null, minDiff = Infinity;
    Object.keys(names).forEach(function(key) {
      var diff = toMin(prayerTimings[key]) - curMin;
      if (diff >= 0 && diff < minDiff) { minDiff = diff; nextPrayer = { name: names[key], time: prayerTimings[key] }; }
    });
    if (!nextPrayer) { nextPrayer = { name: 'الفجر', time: prayerTimings.Fajr }; minDiff = (24 * 60 - curMin) + toMin(prayerTimings.Fajr); }
    var sec = Math.floor(minDiff * 60);
    var update = function() {
      if (sec <= 0) { $('#nextPrayerCount').textContent = 'حان الوقت'; return; }
      var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
      $('#nextPrayerCount').textContent = AR(String(h).padStart(2,'0')) + ':' + AR(String(m).padStart(2,'0')) + ':' + AR(String(s).padStart(2,'0'));
      sec--;
    };
    update();
    setInterval(update, 1000);
  }

  /* ═══════════════════════════════════════════════
     2) القبلة — تبني صح لما تضغط الزر
     ═══════════════════════════════════════════════ */
  function buildQiblaSection() {
    if ($("#qiblaSection")) return;
    var main = document.querySelector('.main');
    if (!main) return;

    var sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'qiblaSection';
    sec.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">اتجاهك إلى البيت الحرام</span>
        <h1>القبلة الصوتية</h1>
        <p>طريقة جديدة: لا تنظر للشاشة… <b>أصغِ للصوت</b>. كلما اقتربت من القبلة صار الصوت أوضح وأنقى.</p>
      </div>
      <div class="qibla-stage">
        <div class="qibla-dial" id="qiblaDial">
          <div class="qibla-ring"></div>
          <div class="qibla-ring inner"></div>
          <div class="qibla-needle" id="qiblaNeedle"><span>🕋</span></div>
          <div class="qibla-center" id="qiblaCenter">؟</div>
        </div>
        <div class="qibla-degree" id="qiblaDegree">—</div>
        <div class="qibla-status" id="qiblaStatus">اضغط «ابدأ» وحدّد موقعك</div>
        <div class="qibla-actions">
          <button class="primary-btn" id="qiblaStart">ابدأ تحديد القبلة</button>
          <button class="soft-btn" id="qiblaSound">🔊 الصوت: مفعّل</button>
        </div>
        <p class="qibla-note">💡 على الآيفون: حرّك هاتفك على شكل ∞ لمعايرة البوصلة. على أندرويد: فعّل «الوصول إلى المستشعرات».</p>
      </div>
    `;
    main.appendChild(sec);

    $('#qiblaStart').onclick = startQibla;
    $('#qiblaSound').onclick = toggleQiblaSound;
  }

  var KAABA = { lat: 21.4224779, lng: 39.8251832 };
  var qiblaBearing = 0, audioCtx = null, osc = null, gainN = null, panN = null, qiblaSoundOn = true;

  function calcQibla(lat, lng) {
    var d2r = Math.PI / 180;
    var lat1 = lat * d2r, lat2 = KAABA.lat * d2r, dLng = (KAABA.lng - lng) * d2r;
    var y = Math.sin(dLng);
    var x = Math.cos(lat1) * Math.tan(lat2) - Math.sin(lat1) * Math.cos(dLng);
    return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
  }

  function initQiblaAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    osc = audioCtx.createOscillator();
    gainN = audioCtx.createGain();
    panN = audioCtx.createStereoPanner();
    osc.type = 'sine'; osc.frequency.value = 528; gainN.gain.value = 0;
    osc.connect(gainN); gainN.connect(panN); panN.connect(audioCtx.destination);
    osc.start();
  }

  function qiblaTone(err) {
    if (!audioCtx || !qiblaSoundOn) return;
    var acc = Math.max(0, 1 - Math.abs(err) / 45);
    gainN.gain.setTargetAtTime(0.015 + acc * 0.09, audioCtx.currentTime, 0.06);
    panN.pan.setTargetAtTime(Math.max(-1, Math.min(1, err / 45)), audioCtx.currentTime, 0.06);
    osc.frequency.setTargetAtTime(528 - acc * 118, audioCtx.currentTime, 0.12);
  }

  function qiblaOrient(e) {
    var h = e.webkitCompassHeading !== undefined ? e.webkitCompassHeading : (e.alpha !== null ? (360 - e.alpha) : null);
    if (h === null) return;
    var err = ((qiblaBearing - h + 540) % 360) - 180;
    $('#qiblaNeedle').style.transform = 'rotate(' + (qiblaBearing - h) + 'deg)';
    $('#qiblaDegree').textContent = AR(Math.round(qiblaBearing)) + '° من الشمال';
    qiblaTone(err);
    var near = Math.abs(err) < 6;
    $('#qiblaCenter').textContent = near ? '🕋' : '…';
    $('#qiblaDial').classList.toggle('locked', near);
    $('#qiblaStatus').textContent = near ? 'أنت الآن مواجه للقبلة 🕋' : (err > 0 ? 'استدر ' + AR(Math.round(Math.abs(err))) + '° يميناً' : 'استدر ' + AR(Math.round(Math.abs(err))) + '° يساراً');
  }

  function startQibla() {
    initQiblaAudio();
    audioCtx.resume();
    navigator.geolocation.getCurrentPosition(function(pos) {
      qiblaBearing = calcQibla(pos.coords.latitude, pos.coords.longitude);
      if (window.DeviceOrientationEvent && window.DeviceOrientationEvent.requestPermission) {
        window.DeviceOrientationEvent.requestPermission().then(function(r) {
          window.addEventListener(r === 'granted' ? 'deviceorientationabsolute' : 'deviceorientation', qiblaOrient);
        });
      } else {
        window.addEventListener('deviceorientationabsolute', qiblaOrient, true);
        window.addEventListener('deviceorientation', qiblaOrient, true);
      }
    }, function() { toast('يجب السماح بالوصول للموقع'); }, { enableHighAccuracy: true });
  }

  function toggleQiblaSound() {
    qiblaSoundOn = !qiblaSoundOn;
    $('#qiblaSound').textContent = qiblaSoundOn ? '🔊 الصوت: مفعّل' : '🔇 الصوت: متوقف';
    if (!qiblaSoundOn && gainN) gainN.gain.setTargetAtTime(0, audioCtx.currentTime, 0.05);
  }

  /* ═══════════════════════════════════════════════
     3) الصيام — يبني صح
     ═══════════════════════════════════════════════ */
  function buildFastingSection() {
    if ($("#fastingSection")) return;
    var main = document.querySelector('.main');
    if (!main) return;

    var sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'fastingSection';
    sec.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">الاثنين والخميس والأيام البيض</span>
        <h1>سجّل صيامك</h1>
        <p>القليل الدائم خير من الكثير المنقطع.</p>
      </div>
      <div class="fast-stats">
        <div class="fast-stat"><b id="fastStreak">٠</b><small>أيام متتالية</small></div>
        <div class="fast-stat"><b id="fastMonth">٠</b><small>هذا الشهر</small></div>
        <div class="fast-stat"><b id="fastTotal">٠</b><small>الإجمالي</small></div>
      </div>
      <div class="hijri-card">
        <div class="hijri-date" id="hijriDate">...</div>
        <div class="hijri-tip" id="hijriTip"></div>
        <button class="primary-btn" id="fastToggle">سجّلت صيام اليوم ✓</button>
      </div>
      <div class="fast-month-grid" id="fastMonthGrid"></div>
    `;
    main.appendChild(sec);
    loadFastingData();
    $('#fastToggle').onclick = toggleFast;
  }

  var fastLog = new Set(JSON.parse(localStorage.getItem('minaas-fast') || '[]'));
  function dateKey(d) { return d.toISOString().slice(0, 10); }

  function loadFastingData() {
    var now = new Date();
    var dd = String(now.getDate()).padStart(2, '0');
    var mm = String(now.getMonth() + 1).padStart(2, '0');
    var yy = now.getFullYear();
    fetch(ADHAN_API + '/gToH?date=' + dd + '-' + mm + '-' + yy)
      .then(function(r){return r.json();})
      .then(function(data) {
        var h = data.data.hijri;
        $('#hijriDate').textContent = AR(h.day) + ' ' + h.month.ar + ' ' + AR(h.year) + ' هـ';
        var day = parseInt(h.day);
        if ([13,14,15].indexOf(day) !== -1) $('#hijriTip').innerHTML = '⭐ اليوم من <b>الأيام البيض</b> — صيامه كصيام الدهر';
        else if ([1,4].indexOf(now.getDay()) !== -1) $('#hijriTip').innerHTML = '🌿 اليوم من أيام <b>الاثنين أو الخميس</b> — تُعرض فيه الأعمال';
        else $('#hijriTip').innerHTML = 'تُعرض الأعمال في الاثنين والخميس، ويُسَنّ صيام الأيام البيض (١٣، ١٤، ١٥).';
      })
      .catch(function() { $('#hijriDate').textContent = 'تعذّر جلب التاريخ الهجري'; });

    var today = dateKey(now);
    var isFasted = fastLog.has(today);
    $('#fastToggle').textContent = isFasted ? '✓ مسجّل — إلغاء' : 'سجّلت صيام اليوم ✓';
    $('#fastToggle').classList.toggle('done', isFasted);
    $('#fastTotal').textContent = AR(fastLog.size);
    $('#fastMonth').textContent = AR([...fastLog].filter(function(d){return d.slice(5, 7) === mm;}).length);
    var streak = 0, tmp = new Date(now);
    while (fastLog.has(dateKey(tmp))) { streak++; tmp.setDate(tmp.getDate() - 1); }
    $('#fastStreak').textContent = AR(streak);
    var days = new Date(yy, now.getMonth() + 1, 0).getDate();
    $('#fastMonthGrid').innerHTML = Array.from({ length: days }, function(_, i) {
      var d = new Date(yy, now.getMonth(), i + 1);
      var k = dateKey(d);
      var sug = [1,4].indexOf(d.getDay()) !== -1;
      return '<div class="fast-day ' + (fastLog.has(k) ? 'fasted' : '') + ' ' + (sug ? 'suggested' : '') + '" title="' + (i+1) + '">' + AR(i+1) + '</div>';
    }).join('');
  }

  function toggleFast() {
    var today = dateKey(new Date());
    if (fastLog.has(today)) fastLog.delete(today); else fastLog.add(today);
    localStorage.setItem('minaas-fast', JSON.stringify([...fastLog]));
    loadFastingData();
  }

  /* ═══════════════════════════════════════════════
     4) المهام — تبني صح
     ═══════════════════════════════════════════════ */
  function buildTasksSection() {
    if ($("#tasksSection")) return;
    var main = document.querySelector('.main');
    if (!main) return;

    var sec = document.createElement('section');
    sec.className = 'view';
    sec.id = 'tasksSection';
    sec.innerHTML = `
      <div class="page-intro">
        <span class="eyebrow">وردك اليومي</span>
        <h1>مهام اليوم</h1>
        <p>نظّم عبادتك، وتابع تقدّمك.</p>
      </div>
      <div class="task-ring-wrap">
        <svg class="task-ring" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" class="ring-bg"></circle>
          <circle cx="60" cy="60" r="52" class="ring-fg" id="taskRing"></circle>
        </svg>
        <div class="task-ring-label">
          <b id="taskPct">٠٪</b>
          <small id="taskCount">٠ من ٠</small>
        </div>
      </div>
      <div class="task-add">
        <input type="text" id="taskInput" placeholder="أضف مهمة… (مثال: أذكار المساء)">
        <button class="soft-btn" id="taskAddBtn">إضافة</button>
      </div>
      <div class="task-list" id="taskList"></div>
    `;
    main.appendChild(sec);
    renderTasks();
    $('#taskAddBtn').onclick = addTask;
    $('#taskInput').onkeydown = function(e) { if (e.key === 'Enter') addTask(); };
  }

  var DEFAULT_TASKS = ['قراءة وِرد القرآن', 'أذكار الصباح', 'أذكار المساء', '٣٣ تسبيحة', 'صلاة الضحى', 'دعاء قبل النوم'];
  function getTasks() {
    var today = dateKey(new Date());
    var tasks = JSON.parse(localStorage.getItem('minaas-tasks') || '{}');
    if (!tasks[today]) {
      tasks[today] = DEFAULT_TASKS.map(function(t){return {text: t, done: false};});
      localStorage.setItem('minaas-tasks', JSON.stringify(tasks));
    }
    return { tasks: tasks, today: today };
  }

  function renderTasks() {
    var data = getTasks();
    var list = data.tasks[data.today];
    $('#taskList').innerHTML = list.map(function(task, i) {
      return '<div class="task-item ' + (task.done ? 'done' : '') + '" data-index="' + i + '"><span class="task-check">' + (task.done ? '✓' : '') + '</span><span class="task-text">' + task.text + '</span><button class="task-delete">✕</button></div>';
    }).join('') || '<div class="empty-state">لا مهام — أضف أول مهمة 🌱</div>';
    var done = list.filter(function(t){return t.done;}).length;
    var total = list.length;
    var pct = total ? Math.round((done / total) * 100) : 0;
    $('#taskPct').textContent = AR(pct) + '٪';
    $('#taskCount').textContent = AR(done) + ' من ' + AR(total);
    var circ = 2 * Math.PI * 52;
    $('#taskRing').style.strokeDasharray = circ;
    $('#taskRing').style.strokeDashoffset = circ - (circ * pct / 100);
    $$('.task-item').forEach(function(el) {
      el.onclick = function(e) {
        var i = parseInt(el.dataset.index);
        if (e.target.classList.contains('task-delete')) list.splice(i, 1);
        else list[i].done = !list[i].done;
        data.tasks[data.today] = list;
        localStorage.setItem('minaas-tasks', JSON.stringify(data.tasks));
        renderTasks();
      };
    });
  }

  function addTask() {
    var input = $('#taskInput');
    var text = input.value.trim();
    if (!text) return;
    var data = getTasks();
    data.tasks[data.today].push({ text: text, done: false });
    localStorage.setItem('minaas-tasks', JSON.stringify(data.tasks));
    input.value = '';
    renderTasks();
  }

  /* ═══════════════════════════════════════════════
     5) إصلاح التنقل — يخلي كل الأزرار تشتغل
     ═══════════════════════════════════════════════ */
  function fixNavigation() {
    $$('[data-view]').forEach(function(btn) {
      if (btn.dataset._navFixed) return;
      btn.dataset._navFixed = '1';
      btn.addEventListener('click', function() {
        var view = btn.dataset.view;
        if (typeof setView === 'function') setView(view);
        if (view === 'prayer') setTimeout(buildPrayerSection, 100);
        if (view === 'qibla') setTimeout(buildQiblaSection, 100);
        if (view === 'fasting') setTimeout(buildFastingSection, 100);
        if (view === 'tasks') setTimeout(buildTasksSection, 100);
      });
    });
  }

  /* ═══════════════════════════════════════════════
     6) مشغل الصوت — كل الـ 114 سورة + 10 قراء
     ═══════════════════════════════════════════════ */
  var RECITERS = {
    'alafasy':    { name: 'مشاري العفاسي',         code: 'ar.alafasy' },
    'maariq':     { name: 'ماهر المعيقلي',         code: 'ar.mahermuaiqly' },
    'yasser':     { name: 'ياسر الدوسري',          code: 'ar.yasseraldossari' },
    'muhammad':   { name: 'محمد اللحيدان',         code: 'ar.mohammedalhaidan' },
    'salah':      { name: 'صلاح بوخاطير',          code: 'ar.salahbukhatir' },
    'abdulbasit': { name: 'عبد الباسط عبد الصمد',  code: 'ar.abdulbasitmurattal' },
    'minshawi':   { name: 'محمد صديق المنشاوي',    code: 'ar.minshawi' },
    'hudhaify':   { name: 'علي الحذيفي',           code: 'ar.hudhaify' },
    'ayyoub':     { name: 'محمد أيوب',             code: 'ar.muhammadayyoub' },
    'shuraym':    { name: 'سعود الشريم',           code: 'ar.saoodshuraym' }
  };

  var SURAHS = [
    {n:1,name:'الفاتحة'},{n:2,name:'البقرة'},{n:3,name:'آل عمران'},{n:4,name:'النساء'},
    {n:5,name:'المائدة'},{n:6,name:'الأنعام'},{n:7,name:'الأعراف'},{n:8,name:'الأنفال'},
    {n:9,name:'التوبة'},{n:10,name:'يونس'},{n:11,name:'هود'},{n:12,name:'يوسف'},
    {n:13,name:'الرعد'},{n:14,name:'إبراهيم'},{n:15,name:'الحجر'},{n:16,name:'النحل'},
    {n:17,name:'الإسراء'},{n:18,name:'الكهف'},{n:19,name:'مريم'},{n:20,name:'طه'},
    {n:21,name:'الأنبياء'},{n:22,name:'الحج'},{n:23,name:'المؤمنون'},{n:24,name:'النور'},
    {n:25,name:'الفرقان'},{n:26,name:'الشعراء'},{n:27,name:'النمل'},{n:28,name:'القصص'},
    {n:29,name:'العنكبوت'},{n:30,name:'الروم'},{n:31,name:'لقمان'},{n:32,name:'السجدة'},
    {n:33,name:'الأحزاب'},{n:34,name:'سبأ'},{n:35,name:'فاطر'},{n:36,name:'يس'},
    {n:37,name:'الصافات'},{n:38,name:'ص'},{n:39,name:'الزمر'},{n:40,name:'غافر'},
    {n:41,name:'فصلت'},{n:42,name:'الشورى'},{n:43,name:'الزخرف'},{n:44,name:'الدخان'},
    {n:45,name:'الجاثية'},{n:46,name:'الأحقاف'},{n:47,name:'محمد'},{n:48,name:'الفتح'},
    {n:49,name:'الحجرات'},{n:50,name:'ق'},{n:51,name:'الذاريات'},{n:52,name:'الطور'},
    {n:53,name:'النجم'},{n:54,name:'القمر'},{n:55,name:'الرحمن'},{n:56,name:'الواقعة'},
    {n:57,name:'الحديد'},{n:58,name:'المجادلة'},{n:59,name:'الحشر'},{n:60,name:'الممتحنة'},
    {n:61,name:'الصف'},{n:62,name:'الجمعة'},{n:63,name:'المنافقون'},{n:64,name:'التغابن'},
    {n:65,name:'الطلاق'},{n:66,name:'التحريم'},{n:67,name:'الملك'},{n:68,name:'القلم'},
    {n:69,name:'الحاقة'},{n:70,name:'المعارج'},{n:71,name:'نوح'},{n:72,name:'الجن'},
    {n:73,name:'المزمل'},{n:74,name:'المدثر'},{n:75,name:'القيامة'},{n:76,name:'الإنسان'},
    {n:77,name:'المرسلات'},{n:78,name:'النبأ'},{n:79,name:'النازعات'},{n:80,name:'عبس'},
    {n:81,name:'التكوير'},{n:82,name:'الانفطار'},{n:83,name:'المطففين'},{n:84,name:'الانشقاق'},
    {n:85,name:'البروج'},{n:86,name:'الطارق'},{n:87,name:'الأعلى'},{n:88,name:'الغاشية'},
    {n:89,name:'الفجر'},{n:90,name:'البلد'},{n:91,name:'الشمس'},{n:92,name:'الليل'},
    {n:93,name:'الضحى'},{n:94,name:'الشرح'},{n:95,name:'التين'},{n:96,name:'العلق'},
    {n:97,name:'القدر'},{n:98,name:'البينة'},{n:99,name:'الزلزلة'},{n:100,name:'العاديات'},
    {n:101,name:'القارعة'},{n:102,name:'التكاثر'},{n:103,name:'العصر'},{n:104,name:'الهمزة'},
    {n:105,name:'الفيل'},{n:106,name:'قريش'},{n:107,name:'الماعون'},{n:108,name:'الكوثر'},
    {n:109,name:'الكافرون'},{n:110,name:'النصر'},{n:111,name:'المسد'},{n:112,name:'الإخلاص'},
    {n:113,name:'الفلق'},{n:114,name:'الناس'}
  ];

  function buildAudioSection() {
    if ($('#minaasAudioSection')) return;
    var home = $("#home");
    if (!home) return;

    var sec = document.createElement('section');
    sec.className = 'zad-card';
    sec.id = 'minaasAudioSection';
    sec.innerHTML = `
      <h2>🎙️ استمع للقرآن الكريم</h2>
      <p style="font-size:14px;color:var(--muted);margin-bottom:14px">اختر السورة والقارئ — كل السور متاحة بأصوات متعددة</p>
      <div class="audio-controls">
        <select id="audioSurah" class="audio-select"></select>
        <select id="audioReciter" class="audio-select"></select>
      </div>
      <button class="primary-btn" id="audioPlay" style="width:100%;margin-top:10px">▶ تشغيل السورة</button>
      <button class="soft-btn" id="audioStop" style="width:100%;margin-top:8px">⏹ إيقاف</button>
      <audio id="audioPlayer" controls style="width:100%;margin-top:14px;border-radius:12px"></audio>
    `;
    var anchor = $("#minaasSuggest") || home.querySelector('.feature-grid');
    if (anchor) anchor.insertAdjacentElement('afterend', sec);

    var surahSel = $('#audioSurah');
    SURAHS.forEach(function (s) {
      var opt = document.createElement('option');
      opt.value = s.n;
      opt.textContent = s.n + '. ' + s.name;
      surahSel.appendChild(opt);
    });

    var reciterSel = $('#audioReciter');
    Object.keys(RECITERS).forEach(function (key) {
      var opt = document.createElement('option');
      opt.value = key;
      opt.textContent = RECITERS[key].name;
      reciterSel.appendChild(opt);
    });

    var savedR = localStorage.getItem('minaas-reciter');
    if (savedR && RECITERS[savedR]) reciterSel.value = savedR;
    var savedS = localStorage.getItem('minaas-last-surah');
    if (savedS) surahSel.value = savedS;

    $('#audioPlay').onclick = function () {
      var surah = surahSel.value;
      var reciter = reciterSel.value;
      localStorage.setItem('minaas-reciter', reciter);
      localStorage.setItem('minaas-last-surah', surah);
      var player = $('#audioPlayer');
      player.src = 'https://cdn.islamic.network/quran/audio-surah/128/' + RECITERS[reciter].code + '/' + surah + '.mp3';
      player.play().catch(function () { toast('تعذّر التشغيل — تحقّق من الإنترنت'); });
      toast('▶ ' + RECITERS[reciter].name + ' — ' + SURAHS.find(function(s){return s.n == surah}).name);
    };

    $('#audioStop').onclick = function () {
      var player = $('#audioPlayer');
      player.pause(); player.currentTime = 0;
    };
  }

  /* ═══════════════════════════════════════════════
     التهيئة
     ═══════════════════════════════════════════════ */
  function init() {
    buildAudioSection();
    fixNavigation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  setInterval(fixNavigation, 2000);
})();
