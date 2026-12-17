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
          <option value="https://www.islamcan
