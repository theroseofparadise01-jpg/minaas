/* ═══════════════════════════════════════════════
   مِئناس — الملف الكامل (نسخة نظيفة بدون تكرار)
   ═══════════════════════════════════════════════ */
/* ── أدوات مساعدة ── */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const AR = n => String(n).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);
const dateKey = d => d.toISOString().slice(0, 10);
const QAPI = "https://api.alquran.cloud/v1";
const ADHAN_API = "https://api.aladhan.com/v1";

function showToast(msg) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(window.__tt);
  window.__tt = setTimeout(() => t.classList.remove("show"), 2600);
}
function buzz(v) { try { navigator.vibrate && navigator.vibrate(v); } catch (e) {} }

/* ── البيانات ── */
const dhikrData = {
  morning: [
    { id: "m1", text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { id: "m2", text: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.", count: 1 },
    { id: "m3", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
    { id: "m4", text: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.", count: 3 },
    { id: "m5", text: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", count: 1 },
    { id: "m6", text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.", count: 3 },
    { id: "m7", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.", count: 1 },
    { id: "m8", text: "اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.", count: 10 }
  ],
  evening: [
    { id: "e1", text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.", count: 1 },
    { id: "e2", text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: 3 },
    { id: "e3", text: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: 3 },
    { id: "e4", text: "اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ.", count: 4 },
    { id: "e5", text: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: 7 },
    { id: "e6", text: "اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا.", count: 1 }
  ],
  study: [
    { id: "s1", text: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي.", count: 1 },
    { id: "s2", text: "اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.", count: 1 },
    { id: "s3", text: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", count: 1 },
    { id: "s4", text: "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا.", count: 1 }
  ],
  leaving: [
    { id: "l1", text: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", count: 1 },
    { id: "l2", text: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ.", count: 1 },
    { id: "l3", text: "اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي.", count: 1 }
  ],
  daily: [
    { id: "d1", text: "سُبْحَانَ اللَّهِ.", count: 33 },
    { id: "d2", text: "الْحَمْدُ لِلَّهِ.", count: 33 },
    { id: "d3", text: "اللَّهُ أَكْبَرُ.", count: 34 },
    { id: "d4", text: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.", count: 10 },
    { id: "d5", text: "أَسْتَغْفِرُ اللَّهَ.", count: 100 }
  ],
  sleep: [
    { id: "sl1", text: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، فَإِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ.", count: 1 },
    { id: "sl2", text: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.", count: 3 },
    { id: "sl3", text: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.", count: 1 }
  ],
  food: [
    { id: "f1", text: "بِسْمِ اللَّهِ.", count: 1 },
    { id: "f2", text: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ، مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.", count: 1 }
  ],
  mosque: [
    { id: "mo1", text: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.", count: 1 },
    { id: "mo2", text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.", count: 1 }
  ]
};

const phrases = ["سُبْحَانَ اللَّهِ", "الْحَمْدُ لِلَّهِ", "اللَّهُ أَكْبَرُ", "أَسْتَغْفِرُ اللَّهَ", "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"];
let count = Number(localStorage.getItem("minaas-count") || 0), phraseIndex = 0;
let favorites = JSON.parse(localStorage.getItem("minaas-favs") || "[]");
let currentKind = "morning";

/* ═══════════ 1) التنقل (event delegation — يشتغل مع كل الأزرار حتى الجديدة) ═══════════ */
const sectionInit = {};
function setView(name) {
  $$(".view").forEach(v => v.classList.toggle("active", v.id === name));
  $$("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === name));
  window.scrollTo({ top: 0, behavior: "instant" });
  const loaders = { adhkar: initAdhkar, quran: bootQuran, favorites: renderFavorites, prayer: initPrayer, qibla: initQibla, fasting: initFasting, tasks: initTasks };
  if (loaders[name] && !sectionInit[name]) { sectionInit[name] = true; loaders[name](); }
  else if (loaders[name]) loaders[name]();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-view]");
  if (b) setView(b.dataset.view);
});

/* ═══════════ 2) الأذكار ═══════════ */
function initAdhkar() {
  const sec = $("#adhkar"); if (!sec) return;
  sec.innerHTML = `
    <div class="page-intro"><span class="eyebrow">وِردك بين يديك</span><h1>الأذكار</h1><p>اختر وِردك، واقرأه على مهل. لا تستعجل قلبك.</p></div>
    <div class="adhkar-tabs">
      ${[["morning","☀️ الصباح"],["evening","🌙 المساء"],["study","📚 الدراسة"],["leaving","🚪 الخروج"],["daily","✨ يومية"],["sleep","😴 النوم"],["food","🍽️ الطعام"],["mosque","🕌 المسجد"]].map((t,i) => `<button class="adhkar-tab ${i===0?'active':''}" data-kind="${t[0]}">${t[1]}</button>`).join("")}
    </div>
    <div class="adhkar-list" id="adhkarList"></div>`;
  $$(".adhkar-tab").forEach(tab => tab.onclick = () => {
    $$(".adhkar-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentKind = tab.dataset.kind;
    renderAdhkar();
  });
  renderAdhkar();
}
function renderAdhkar() {
  const list = $("#adhkarList"); if (!list) return;
  list.innerHTML = (dhikrData[currentKind] || []).map((d, i) => `
    <article class="adhkar-card">
      <div class="adhkar-header"><span class="adhkar-num">${AR(i + 1)}</span><span class="adhkar-count">التكرار: ${AR(d.count)} ${d.count === 1 ? "مرة" : "مرات"}</span></div>
      <div class="adhkar-text">${d.text}</div>
      <div class="adhkar-actions">
        <button class="adhkar-btn copy-btn" data-text="${d.text}">📋 نسخ</button>
        <button class="adhkar-btn count-btn" data-max="${d.count}"><span class="count-display">٠</span> / ${AR(d.count)}</button>
        <button class="adhkar-btn fav-btn ${favorites.includes(d.id) ? "saved" : ""}" data-id="${d.id}">${favorites.includes(d.id) ? "♥" : "♡"}</button>
      </div>
    </article>`).join("");
  $$(".copy-btn").forEach(b => b.onclick = async () => { await navigator.clipboard.writeText(b.dataset.text); showToast("تم نسخ الذكر 📋"); });
  $$(".fav-btn").forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    localStorage.setItem("minaas-favs", JSON.stringify(favorites));
    renderAdhkar(); showToast(favorites.includes(id) ? "أُضيف للمحفوظات ♥" : "أُزيل من المحفوظات");
  });
  $$(".count-btn").forEach(btn => {
    let cur = 0; const max = parseInt(btn.dataset.max), disp = btn.querySelector(".count-display");
    btn.onclick = () => {
      if (cur >= max) return;
      cur++; disp.textContent = AR(cur); buzz(15);
      if (cur === max) { btn.style.background = "#1c594c"; btn.style.color = "#fff"; showToast("✓ أتممت هذا الذكر"); localStorage.setItem("minaas-morning-complete", "yes"); checkBadges(); }
    };
  });
}
function renderFavorites() {
  const list = $("#favoriteList"); if (!list) return;
  const all = Object.values(dhikrData).flat().filter(d => favorites.includes(d.id));
  list.innerHTML = all.length ? all.map(d => `<article class="dhikr-card"><div class="dhikr-text">${d.text}</div><div class="dhikr-meta"><span>التكرار: ${d.count}</span><button class="small-action saved" data-fav="${d.id}">إزالة ♥</button></div></article>`).join("") : '<div class="empty-state">لم تحفظ أي ذكر بعد.<br>اضغط ♡ بجانب أي ذكر.</div>';
  $$("[data-fav]").forEach(b => b.onclick = () => { favorites = favorites.filter(x => x !== b.dataset.fav); localStorage.setItem("minaas-favs", JSON.stringify(favorites)); renderFavorites(); });
}

/* ═══════════ 3) المسبحة ═══════════ */
function updateCounter() {
  if (!$("#counter")) return;
  $("#counter").textContent = AR(String(count).padStart(2, "0"));
  $("#tasbihPhrase").textContent = phrases[phraseIndex];
  localStorage.setItem("minaas-count", count);
}
$("#countBtn").onclick = () => { count++; buzz(18); updateCounter(); if (count % 33 === 0) showToast("تقبّل الله ذكرك 🌿"); checkBadges(); };
$("#resetCount").onclick = () => { count = 0; updateCounter(); showToast("تمت إعادة العدّ"); };
$("#nextPhrase").onclick = () => { phraseIndex = (phraseIndex + 1) % phrases.length; updateCounter(); };

/* ═══════════ 4) الثيم + التاريخ ═══════════ */
function toggleTheme() { document.body.classList.toggle("dark"); localStorage.setItem("minaas-dark", document.body.classList.contains("dark")); }
$("#themeToggle").onclick = toggleTheme; $("#themeTop").onclick = toggleTheme;
if (localStorage.getItem("minaas-dark") === "true") document.body.classList.add("dark");
$("#todayDate").textContent = new Intl.DateTimeFormat("ar", { weekday: "long", day: "numeric", month: "long" }).format(new Date());

/* ═══════════ 5) القرآن الكريم ═══════════ */
let surahs = [], curSurah = 0, curAyah = 0, tafsirMap = {};
function bootQuran() {
  const sec = $("#quran"); if (!sec || sec.dataset._built) return;
  sec.dataset._built = "1";
  sec.innerHTML = `
    <div class="page-intro"><span class="eyebrow">نورٌ يُتلى</span><h1>القرآن الكريم</h1><p>اجعل للقرآن نصيباً من يومك، ولو بآيات قليلة.</p></div>
    <div id="bmBanner" class="bm-banner" hidden><span id="bmText"></span><button class="soft-btn bm-go" id="bmGo">متابعة القراءة ←</button></div>
    <div id="qMain">
      <input type="text" id="qSearch" placeholder="🔍 اكتب اسم السورة أو رقمها...">
      <div class="surah-grid" id="qList">جاري تحميل السور...</div>
    </div>
    <div id="qReader" hidden>
      <div class="reader-bar"><button class="soft-btn" id="qBack">→ قائمة السور</button><strong id="qTitle"></strong><span class="reader-hint">المس الآية ← خيارات</span></div>
      <div class="rprog"><div class="rprog-fill" id="rProg"></div></div>
      <article class="dhikr-card mushaf"><div id="qBasmala"></div><div id="qText"></div></article>
    </div>
    <div id="qSheet" class="sheet-back" hidden>
      <div class="sheet">
        <div class="sheet-head"><strong id="shTitle"></strong><button id="shClose">✕</button></div>
        <p id="shAyah" class="sheet-ayah"></p>
        <div class="sheet-row"><button class="chip" id="shBookmark">🔖 علامة وقوف</button><button class="chip" id="shCopy">⧉ نسخ الآية</button></div>
        <div class="sheet-label">لوّن الآية:</div>
        <div class="sheet-row sheet-dots">
          <button class="dot" data-c="blue" style="background:#93c5fd"></button>
          <button class="dot" data-c="green" style="background:#6ee7b7"></button>
          <button class="dot" data-c="pink" style="background:#f9a8d4"></button>
          <button class="dot" data-c="yellow" style="background:#fde047"></button>
          <button class="dot dot-x" data-c="clear">✕</button>
        </div>
        <div class="tafsir-box"><small>التفسير الميسر</small><p id="shTafsir">جاري جلب التفسير...</p></div>
      </div>
    </div>`;
  $("#qBack").onclick = () => { $("#qReader").hidden = true; $("#qMain").hidden = false; showBanner(); };
  $("#shClose").onclick = () => $("#qSheet").hidden = true;
  $("#qSheet").addEventListener("click", e => { if (e.target.id === "qSheet") e.target.hidden = true; });
  $("#qSearch").addEventListener("input", e => {
    const q = e.target.value.trim();
    drawList(!q ? surahs : surahs.filter(s => s.name.includes(q) || String(s.number) === q));
  });
  $("#bmGo").onclick = resumeRead;
  $$(".dot").forEach(d => d.onclick = () => paint(d.dataset.c));
  $("#shBookmark").onclick = saveBookmark;
  $("#shCopy").onclick = async () => { await navigator.clipboard.writeText($("#shAyah").textContent); showToast("تم نسخ الآية ⧉"); };
  if (surahs.length) { drawList(surahs); showBanner(); return; }
  fetch(`${QAPI}/surah`).then(r => r.json()).then(j => { surahs = j.data; drawList(surahs); showBanner(); })
    .catch(() => $("#qList").innerHTML = `<div class="empty-state">تعذّر تحميل السور — تحقّق من الإنترنت.<br><button class="soft-btn" style="margin-top:12px" onclick="location.reload()">إعادة المحاولة ↻</button></div>`);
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
function openSurah(n) {
  curSurah = n;
  const s = surahs.find(x => x.number === n);
  $("#qMain").hidden = true; $("#bmBanner").hidden = true; $("#qReader").hidden = false;
  $("#qTitle").textContent = s.name;
  $("#qBasmala").innerHTML = (n !== 1 && n !== 9) ? `<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>` : "";
  $("#qText").innerHTML = `<div class="empty-state">جاري تحميل الآيات والتفسير...</div>`;
  window.scrollTo({ top: 0 });
  return fetch(`${QAPI}/surah/${n}/editions/quran-uthmani,ar.muyassar`).then(r => r.json()).then(j => {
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
  }).catch(() => $("#qText").innerHTML = `<div class="empty-state">فشل تحميل السورة — جرّب مرة ثانية.</div>`);
}
function openSheet(a) {
  curAyah = a;
  const el = $(`.ayah[data-a="${a}"]`);
  $("#shTitle").textContent = `الآية ${AR(a)}`;
  $("#shAyah").textContent = el.textContent.replace(/\d+$/, "").trim();
  $("#shTafsir").textContent = tafsirMap[a] || "جاري جلب التفسير...";
  if (!tafsirMap[a]) fetch(`${QAPI}/ayah/${curSurah}:${a}/ar.muyassar`).then(r => r.json()).then(j => { $("#shTafsir").textContent = j.data.text; });
  const bm = JSON.parse(localStorage.getItem("minaas-bm") || "null");
  $("#shBookmark").textContent = (bm && bm.s === curSurah && bm.a === a) ? "✓ علامة محفوظة" : "🔖 علامة وقوف";
  $("#qSheet").hidden = false; buzz(12);
}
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
    const m = localStorage.key(i).match(/^minaas-hl-(\d+)-(\d+)$/);
    if (m && +m[1] === curSurah) $(`.ayah[data-a="${m[2]}"]`)?.classList.add("hl-" + localStorage.getItem(localStorage.key(i)));
  }
}
function saveBookmark() {
  localStorage.setItem("minaas-bm", JSON.stringify({ s: curSurah, a: curAyah, t: Date.now() }));
  $("#shBookmark").textContent = "✓ علامة محفوظة";
  showToast("تم حفظ موضع الوقوف 🔖");
  $("#qSheet").hidden = true; showBanner(); checkBadges();
}
function showBanner() {
  const bm = JSON.parse(localStorage.getItem("minaas-bm") || "null");
  if (!bm || !surahs.length) return;
  const s = surahs.find(x => x.number === bm.s); if (!s) return;
  $("#bmText").innerHTML = `🔖 توقفت عند <b>${s.name}</b> — الآية ${AR(bm.a)}`;
  $("#bmBanner").hidden = false;
}
function resumeRead() {
  const bm = JSON.parse(localStorage.getItem("minaas-bm")); if (!bm) return;
  openSurah(bm.s).then(() => setTimeout(() => {
    const el = $(`.ayah[data-a="${bm.a}"]`); if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("flash"); setTimeout(() => { el.classList.remove("flash"); applyPaint(); }, 2200);
  }, 700));
}
window.addEventListener("scroll", () => {
  const p = $("#rProg"); if (!p || !$("#qReader") || $("#qReader").hidden) return;
  const h = document.documentElement.scrollHeight - innerHeight;
  p.style.width = Math.min(100, (scrollY / (h || 1)) * 100) + "%";
}, { passive: true });

/* ═══════════ 6) المواقيت ═══════════ */
let prayerTimings = null;
function initPrayer() {
  $("#adhanPlay").onclick = () => { const a = $("#adhanAudio"); a.src = $("#adhanSelect").value; a.play().catch(() => toast("اضغط مرة أخرى")); };
  $("#adhanStop").onclick = () => { const a = $("#adhanAudio"); a.pause(); a.currentTime = 0; };
  $("#adhanSelect").onchange = e => localStorage.setItem("minaas-adhan", e.target.value);
  const saved = localStorage.getItem("minaas-adhan");
  if (saved) $("#adhanSelect").value = saved;
  let lat = 32.8872, lng = 13.1913, city = "طرابلس، ليبيا";
  const go = () => fetch(`${ADHAN_API}/timings/${String(new Date().getDate()).padStart(2,"0")}-${String(new Date().getMonth()+1).padStart(2,"0")}-${new Date().getFullYear()}?latitude=${lat}&longitude=${lng}&method=5`)
    .then(r => r.json()).then(d => {
      prayerTimings = d.data.timings;
      localStorage.setItem("minaas-prayer-timings", JSON.stringify(prayerTimings));
      $("#cityName").textContent = city;
      renderPrayer();
    }).catch(() => $("#prayerTimesList").innerHTML = '<div class="empty-state">تعذّر جلب المواقيت</div>');
  if (navigator.geolocation) navigator.geolocation.getCurrentPosition(p => {
    lat = p.coords.latitude; lng = p.coords.longitude;
    fetch(`${ADHAN_API}/reverseGeocode?latitude=${lat}&longitude=${lng}`).then(r => r.json()).then(j => { city = j.data.address.city || "موقعك"; go(); }).catch(go);
  }, go, { timeout: 5000 }); else go();
}
function renderPrayer() {
  const names = { Fajr: "الفجر", Sunrise: "الشروق", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" };
  const now = new Date(), cur = now.getHours() * 60 + now.getMinutes();
  const toM = t => { const p = t.split(":"); return +p[0] * 60 + +p[1]; };
  let nextP = null, minD = Infinity;
  Object.keys(names).forEach(k => { const d = toM(prayerTimings[k]) - cur; if (d >= 0 && d < minD) { minD = d; nextP = names[k]; } });
  if (!nextP) { nextP = "الفجر"; }
  $("#prayerTimesList").innerHTML = Object.keys(names).map(k => `<div class="prayer-time ${names[k] === nextP ? "next" : ""}"><span class="prayer-name">${names[k]}</span><span class="prayer-time-val">${AR(prayerTimings[k].slice(0, 5))}</span></div>`).join("");
  $("#nextPrayerName").textContent = nextP;
  let sec = Math.floor(minD * 60) || 86400;
  clearInterval(window.__cd);
  window.__cd = setInterval(() => {
    if (sec <= 0) { $("#nextPrayerCount").textContent = "حان الوقت"; if (Notification.permission === "granted") sendNotification("🕌 حان وقت " + nextP, "الله أكبر — حيّ على الصلاة"); return; }
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    $("#nextPrayerCount").textContent = AR(String(h).padStart(2,"0")) + ":" + AR(String(m).padStart(2,"0")) + ":" + AR(String(s).padStart(2,"0"));
    sec--;
  }, 1000);
}

/* ═══════════ 7) القبلة ═══════════ */
const KAABA = { lat: 21.4224779, lng: 39.8251832 };
let qBearing = 0, actx = null, osc = null, gn = null, pn = null, qSound = true;
function initQibla() {
  $("#qiblaStart").onclick = () => {
    if (!actx) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      osc = actx.createOscillator(); gn = actx.createGain(); pn = actx.createStereoPanner();
      osc.type = "sine"; osc.frequency.value = 528; gn.gain.value = 0;
      osc.connect(gn); gn.connect(pn); pn.connect(actx.destination); osc.start();
    }
    actx.resume();
    navigator.geolocation.getCurrentPosition(p => {
      const d2r = Math.PI / 180, f1 = p.coords.latitude * d2r, f2 = KAABA.lat * d2r, dl = (KAABA.lng - p.coords.longitude) * d2r;
      qBearing = (Math.atan2(Math.sin(dl), Math.cos(f1) * Math.tan(f2) - Math.sin(f1) * Math.cos(dl)) * 180 / Math.PI + 360) % 360;
      toast(`اتجاه القبلة ${AR(Math.round(qBearing))}°`);
      const handler = e => {
        const h = e.webkitCompassHeading !== undefined ? e.webkitCompassHeading : (e.alpha !== null ? 360 - e.alpha : null);
        if (h === null) return;
        const err = ((qBearing - h + 540) % 360) - 180;
        $("#qiblaNeedle").style.transform = `rotate(${qBearing - h}deg)`;
        $("#qiblaDegree").textContent = AR(Math.round(qBearing)) + "° من الشمال";
        if (actx && qSound) {
          const acc = Math.max(0, 1 - Math.abs(err) / 45);
          gn.gain.setTargetAtTime(0.015 + acc * 0.09, actx.currentTime, 0.06);
          pn.pan.setTargetAtTime(Math.max(-1, Math.min(1, err / 45)), actx.currentTime, 0.06);
          osc.frequency.setTargetAtTime(528 - acc * 118, actx.currentTime, 0.12);
        }
        const near = Math.abs(err) < 6;
        $("#qiblaCenter").textContent = near ? "🕋" : "…";
        $("#qiblaDial").classList.toggle("locked", near);
        $("#qiblaStatus").textContent = near ? "أنت الآن مواجه للقبلة 🕋" : (err > 0 ? `استدر ${AR(Math.round(Math.abs(err)))}° يميناً` : `استدر ${AR(Math.round(Math.abs(err)))}° يساراً`);
        if (near) buzz([80, 60, 80]);
      };
      if (window.DeviceOrientationEvent && window.DeviceOrientationEvent.requestPermission) {
        DeviceOrientationEvent.requestPermission().then(r => addEventListener(r === "granted" ? "deviceorientationabsolute" : "deviceorientation", handler));
      } else { addEventListener("deviceorientationabsolute", handler, true); addEventListener("deviceorientation", handler, true); }
    }, () => toast("يجب السماح بالوصول للموقع"), { enableHighAccuracy: true });
  };
  $("#qiblaSound").onclick = e => {
    qSound = !qSound; e.target.textContent = qSound ? "🔊 الصوت: مفعّل" : "🔇 الصوت: متوقف";
    if (!qSound && gn) gn.gain.setTargetAtTime(0, actx.currentTime, 0.05);
  };
}

/* ═══════════ 8) الصيام ═══════════ */
const fastLog = new Set(JSON.parse(localStorage.getItem("minaas-fast") || "[]"));
function initFasting() {
  const now = new Date(), dd = String(now.getDate()).padStart(2,"0"), mm = String(now.getMonth()+1).padStart(2,"0"), yy = now.getFullYear();
  fetch(`${ADHAN_API}/gToH?date=${dd}-${mm}-${yy}`).then(r => r.json()).then(d => {
    const h = d.data.hijri;
    $("#hijriDate").textContent = `${AR(h.day)} ${h.month.ar} ${AR(h.year)} هـ`;
    if ([13,14,15].includes(+h.day)) $("#hijriTip").innerHTML = "⭐ اليوم من <b>الأيام البيض</b> — صيامه كصيام الدهر";
    else if ([1,4].includes(now.getDay())) $("#hijriTip").innerHTML = "🌿 اليوم من أيام <b>الاثنين أو الخميس</b> — تُعرض فيه الأعمال";
    else $("#hijriTip").innerHTML = "يُسَنّ صيام الاثنين والخميس والأيام البيض (١٣، ١٤، ١٥).";
  }).catch(() => $("#hijriDate").textContent = "تعذّر جلب التاريخ الهجري");
  const today = dateKey(now), done = fastLog.has(today);
  $("#fastToggle").textContent = done ? "✓ مسجّل — إلغاء" : "سجّلت صيام اليوم ✓";
  $("#fastToggle").classList.toggle("done", done);
  $("#fastTotal").textContent = AR(fastLog.size);
  $("#fastMonth").textContent = AR([...fastLog].filter(d => d.slice(5,7) === mm).length);
  let st = 0, t = new Date(now);
  while (fastLog.has(dateKey(t))) { st++; t.setDate(t.getDate() - 1); }
  $("#fastStreak").textContent = AR(st);
  const days = new Date(yy, now.getMonth() + 1, 0).getDate();
  $("#fastMonthGrid").innerHTML = Array.from({ length: days }, (_, i) => {
    const d = new Date(yy, now.getMonth(), i + 1);
    return `<div class="fast-day ${fastLog.has(dateKey(d)) ? "fasted" : ""} ${[1,4].includes(d.getDay()) ? "suggested" : ""}">${AR(i + 1)}</div>`;
  }).join("");
  $("#fastToggle").onclick = () => {
    const k = dateKey(new Date());
    if (fastLog.has(k)) fastLog.delete(k); else fastLog.add(k);
    localStorage.setItem("minaas-fast", JSON.stringify([...fastLog]));
    buzz(25); initFasting(); checkBadges();
    toast(fastLog.has(k) ? "تقبّل الله صيامك 🌙" : "أُلغِي التسجيل");
  };
}

/* ═══════════ 9) المهام ═══════════ */
const DEFAULT_TASKS = ["قراءة وِرد القرآن", "أذكار الصباح", "أذكار المساء", "٣٣ تسبيحة", "صلاة الضحى", "دعاء قبل النوم"];
function getTasks() {
  const today = dateKey(new Date());
  let tasks = JSON.parse(localStorage.getItem("minaas-tasks") || "{}");
  if (!tasks[today]) { tasks[today] = DEFAULT_TASKS.map(t => ({ text: t, done: false })); localStorage.setItem("minaas-tasks", JSON.stringify(tasks)); }
  return { tasks, today };
}
function initTasks() {
  const { tasks, today } = getTasks(), list = tasks[today];
  $("#taskList").innerHTML = list.map((t, i) => `<div class="task-item ${t.done ? "done" : ""}" data-i="${i}"><span class="task-check">${t.done ? "✓" : ""}</span><span class="task-text">${t.text}</span><button class="task-delete">✕</button></div>`).join("") || '<div class="empty-state">لا مهام — أضف أول مهمة 🌱</div>';
  const done = list.filter(t => t.done).length, pct = list.length ? Math.round(done / list.length * 100) : 0;
  $("#taskPct").textContent = AR(pct) + "٪";
  $("#taskCount").textContent = AR(done) + " من " + AR(list.length);
  const C = 2 * Math.PI * 52;
  $("#taskRing").style.strokeDasharray = C;
  $("#taskRing").style.strokeDashoffset = C - C * pct / 100;
  $$(".task-item").forEach(el => el.onclick = e => {
    const i = +el.dataset.i;
    if (e.target.classList.contains("task-delete")) list.splice(i, 1);
    else { list[i].done = !list[i].done; if (list[i].done) { buzz(20); showToast("أحسنت 🌿"); } }
    tasks[today] = list; localStorage.setItem("minaas-tasks", JSON.stringify(tasks));
    initTasks(); checkBadges();
  });
  $("#taskAddBtn").onclick = () => {
    const inp = $("#taskInput"), v = inp.value.trim(); if (!v) return;
    list.push({ text: v, done: false });
    tasks[today] = list; localStorage.setItem("minaas-tasks", JSON.stringify(tasks));
    inp.value = ""; initTasks();
  };
  $("#taskInput").onkeydown = e => { if (e.key === "Enter") $("#taskAddBtn").click(); };
}

/* ═══════════ 10) الإشعارات ═══════════ */
function sendNotification(title, body) {
  if (Notification.permission !== "granted") return;
  try { new Notification(title, { body, icon: "icon-192.png", vibrate: [200, 100, 200], tag: "minaas" }); } catch (e) {}
}
function initNotifications() {
  const btn = $("#notifyBtn"); if (!btn || btn.dataset._b) return;
  btn.dataset._b = "1";
  btn.onclick = () => {
    if (!("Notification" in window)) return alert("متصفحك لا يدعم الإشعارات");
    Notification.requestPermission().then(p => {
      if (p === "granted") { localStorage.setItem("minaas-notifications", "enabled"); showToast("تم تفعيل الإشعارات 🔔"); sendNotification("🔔 مِئناس", "الإشعارات مفعّلة بنجاح!"); }
      else showToast("تم رفض الإشعارات");
    });
  };
}

/* ═══════════ 11) وقفة اليوم + زاد + آية + اقتراح ═══════════ */
const quotes = [
  { m: "القليل الدائم خيرٌ من الكثير المنقطع.", s: "خذ من يومك لحظةً للذكر، ولو كانت قصيرة." },
  { m: "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾", s: "الرعد · ٢٨ — اجعل لقلبك سكناً في الذكر." },
  { m: "﴿ فَاذْكُرُونِي أَذْكُرْكُمْ ﴾", s: "البقرة · ١٥٢ — اذكره، يذكرك." },
  { m: "﴿ وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ﴾", s: "الطلاق · ٢ — للضيق مخرج، وللهمّ فرج." },
  { m: "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾", s: "الشرح · ٥ — بعد كل ضيقٍ سعة." },
  { m: "﴿ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ ﴾", s: "البقرة · ١٥٣ — اصبر، فأنت لست وحدك." },
  { m: "﴿ حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴾", s: "آل عمران · ١٧٣ — فوّض أمرك لمن لا يضيع عنده." },
  { m: "﴿ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾", s: "غافر · ٦٠ — بابٌ لم يُغلق أبداً." },
  { m: "«أحبّ الأعمال إلى الله أدومها وإن قلّ.»", s: "متفق عليه — الاستمرار سرّ القبول." },
  { m: "«الكلمة الطيبة صدقة.»", s: "متفق عليه — لا تحتقر شيئاً من الخير." }
];
function setDailyQuote() {
  const now = new Date(), start = new Date(now.getFullYear(), 0, 0);
  const q = quotes[Math.floor((now - start) / 86400000) % quotes.length];
  const box = $(".daily-quote"); if (!box) return;
  box.querySelector("p").textContent = q.m;
  box.querySelector("small").textContent = q.s;
}

const ZAD = [
  { t: "محاسبة النفس", a: "لو كنتَ حنونًا على نفسك لدرجة تبرّر أخطاءك، فهذا ليس حنانًا بل تركٌ للنفس تتمادى في الخطأ. اعترف بغلطك وبادر بإصلاحه.", e: "﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾ [العنكبوت: 69]", w: "ما الأمر الذي تعرف أنك بحاجة لإصلاحه لكنك ما زلت تؤجّله؟", f: "راجع نفسك كل يوم، بادر بالتوبة، ردّ الحقوق، وخذ خطوة تمنع تكرار الخطأ.", r: "لا تؤجّل إصلاح نفسك؛ فعمرك يمضي." },
  { t: "الغيبة والنميمة", a: "ذكرك شخصًا بما يكره في غيابه غيبة، ونقلك الكلام للإفساد نميمة. الاثنان يزرعان العداوة ويهدمان العلاقات.", e: "﴿وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾ [الحجرات: 12]", w: "هل ترضى أن يتحدث الناس عنك بما تكره في غيابك؟", f: "أوقف الكلام، اذكر الناس بالخير، وإن أخطأت فتب.", r: "لا تجعل لسانك سببًا في ضياع حسناتك." },
  { t: "الإخلاص والرياء", a: "ليس كل عمل ظاهر للناس دليلًا على صلاح صاحبه؛ العبرة بالنية. اطلب رضا الله لا إعجاب الناس.", e: "﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾ [البينة: 5]", w: "لو لم يرك أحد، هل ستستمر في عملك؟", f: "جدّد نيتك، أخفِ بعض أعمال الخير.", r: "الناس قد تنسى أعمالك، لكن الله يعلم ما أخفيت." },
  { t: "باب التوبة مفتوح", a: "مهما كثرت أخطاؤك لا تجعلها سببًا لليأس من رحمة الله.", e: "﴿لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾ [الزمر: 53]", w: "هل تؤجّل توبتك لأنك تظن أنك لن تتغير؟", f: "اترك الذنب، اندم عليه، اعزم على عدم العودة.", r: "لا تؤجّل الرجوع إلى الله؛ ابدأ اليوم." },
  { t: "بر الوالدين", a: "قد تنشغل بدراستك وتنسى أن أقرب الناس إليك حقًا هما والداك. برّهما ليس كلمة، بل احترام ورحمة.", e: "﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾ [الإسراء: 23]", w: "هل يسمع والداك منك الكلام الطيب؟", f: "بادر بالسؤال عنهما، اخفض صوتك، وادعُ لهما.", r: "لا تؤجّل الإحسان إليهما إلى وقت قد لا تجده." },
  { t: "حفظ الأمانة", a: "الأمانة ليست مالًا فقط؛ الأسرار والوعود والمسؤوليات أمانات.", e: "﴿إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ إِلَىٰ أَهْلِهَا﴾ [النساء: 58]", w: "هل تحفظ أسرار من وثق فيك؟", f: "أدِّ الحقوق، احفظ الأسرار، التزم بوعودك.", r: "الأمانات حقوق، فلا تلقَ الله وقد ضيّعتها." },
  { t: "هجر القرآن", a: "القرآن ليس كتابًا على الرف؛ هو كتاب هداية نحتاجه كل يوم.", e: "﴿يَا رَبِّ إِنَّ قَوْمِي اتَّخَذُوا هَٰذَا الْقُرْآنَ مَهْجُورًا﴾ [الفرقان: 30]", w: "متى كانت آخر مرة فتحت المصحف بتدبّر؟", f: "خصّص وقتًا يوميًا ولو قليلًا.", r: "اجعل للقرآن نصيبًا من عمرك." },
  { t: "شكر النعم", a: "قد نعتاد النعم حتى ننسى قيمتها: الصحة والأمان والأهل والوقت.", e: "﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾ [إبراهيم: 7]", w: "كم نعمة تعيشها اليوم ولم تشكر الله عليها؟", f: "احمد الله بقلبك ولسانك، واستعمل نعمته في طاعته.", r: "لا تجعل أيامك تمرّ في عدّ ما ينقصك." }
];
function buildHomeCards() {
  const home = $("#home"); if (!home || $("#zadCard")) return;
  const anchor = home.querySelector(".daily-quote"); if (!anchor) return;
  const zi = Math.floor((Date.now() + 7200000) / 86400000) % ZAD.length;
  const z = ZAD[zi];
  const zad = document.createElement("div"); zad.className = "zad-card"; zad.id = "zadCard";
  zad.innerHTML = `<h2>🌿 زاد اليوم | ${z.t}</h2>
    <p class="zad-p">${z.a}</p>
    <div class="zad-box"><b>الدليل</b><p>${z.e}</p></div>
    <div class="zad-box"><b>وقفة مع نفسك</b><p>${z.w}</p></div>
    <div class="zad-box"><b>كيف تصلح ذلك؟</b><p>${z.f}</p></div>
    <div class="zad-box zad-r"><b>تذكّر أنك راحل..</b><p>${z.r}</p></div>`;
  anchor.insertAdjacentElement("afterend", zad);

  const ayah = document.createElement("div"); ayah.className = "zad-card"; ayah.id = "minaasAyah";
  ayah.innerHTML = `<h2>🔊 آية اليوم</h2><p class="ma-ayah" id="maText">جاري التحميل...</p>
    <div class="zad-nav"><button class="primary-btn" id="maPlay">▶ استماع</button><button class="soft-btn" id="maNext">🔁 آية أخرى</button></div>`;
  zad.insertAdjacentElement("afterend", ayah);
  const audio = new Audio();
  let curNum = 0;
  const loadAyah = () => {
    const n = 1 + Math.floor(Math.random() * 6236);
    fetch(`${QAPI}/ayah/${n}/editions/quran-uthmani,ar.muyassar`).then(r => r.json()).then(j => {
      if (!j.data) return; curNum = n;
      const a = j.data[0];
      $("#maText").innerHTML = a.text + ` <span class="ma-ref">[سورة ${a.surah.name} · ${AR(a.numberInSurah)}]</span>`;
      $("#maPlay").textContent = "▶ استماع";
    }).catch(() => $("#maText").textContent = "تعذّر التحميل — تحقّق من الإنترنت.");
  };
  loadAyah();
  $("#maNext").onclick = loadAyah;
  $("#maPlay").onclick = function () {
    if (!curNum) return;
    if (audio.paused) { audio.src = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${curNum}.mp3`; audio.play().catch(() => toast("تعذّر التشغيل")); this.textContent = "⏸ إيقاف"; }
    else { audio.pause(); this.textContent = "▶ استماع"; }
  };

  const h = new Date().getHours();
  const sug = (h >= 4 && h < 11) ? { k: "morning", ar: "أذكار الصباح", ic: "☀️" } : (h < 18 ? { k: "evening", ar: "أذكار المساء", ic: "🌤️" } : (h < 21 ? { k: "evening", ar: "أذكار المساء", ic: "🌙" } : { k: "sleep", ar: "أذكار النوم", ic: "😴" }));
  const sc = document.createElement("div"); sc.className = "suggest-card"; sc.id = "minaasSuggest";
  sc.innerHTML = `<span class="sg-ic">${sug.ic}</span><div><b>وِردك الآن: ${sug.ar}</b><small>اقتراح بحسب وقت جهازك</small></div><button class="primary-btn" id="sgGo">ابدأ ←</button>`;
  home.querySelector(".feature-grid").insertAdjacentElement("afterend", sc);
  $("#sgGo").onclick = () => {
    setView("adhkar");
    setTimeout(() => { const tab = $(`.adhkar-tab[data-kind="${sug.k}"]`); if (tab) tab.click(); }, 150);
  };
}

/* ═══════════ 12) مشغل الصوت — 114 سورة × 10 قراء ═══════════ */
const RECITERS = {
  alafasy: ["مشاري العفاسي", "ar.alafasy"], mahermuaiqly: ["ماهر المعيقلي", "ar.mahermuaiqly"],
  yasser: ["ياسر الدوسري", "ar.yasseraldossari"], haidan: ["محمد اللحيدان", "ar.mohammedalhaidan"],
  bukhatir: ["صلاح بوخاطير", "ar.salahbukhatir"], abdulbasit: ["عبد الباسط عبد الصمد", "ar.abdulbasitmurattal"],
  minshawi: ["محمد صديق المنشاوي", "ar.minshawi"], hudhaify: ["علي الحذيفي", "ar.hudhaify"],
  ayyoub: ["محمد أيوب", "ar.muhammadayyoub"], shuraym: ["سعود الشريم", "ar.saoodshuraym"]
};
const SURAH_NAMES = ["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
function buildAudioPlayer() {
  const home = $("#home"); if (!home || $("#minaasAudioSection")) return;
  const anchor = $("#minaasSuggest") || home.querySelector(".feature-grid"); if (!anchor) return;
  const sec = document.createElement("section"); sec.className = "zad-card"; sec.id = "minaasAudioSection";
  sec.innerHTML = `<h2>🎙️ استمع للقرآن الكريم</h2>
    <p style="font-size:14px;color:var(--muted);margin-bottom:14px">كل السور الـ ١١٤ متاحة بأصوات ١٠ قرّاء</p>
    <div class="audio-controls">
      <select id="audioSurah" class="audio-select">${SURAH_NAMES.map((n, i) => `<option value="${i + 1}">${AR(i + 1)}. ${n}</option>`).join("")}</select>
      <select id="audioReciter" class="audio-select">${Object.keys(RECITERS).map(k => `<option value="${k}">${RECITERS[k][0]}</option>`).join("")}</select>
    </div>
    <button class="primary-btn" id="audioPlay" style="width:100%;margin-top:10px">▶ تشغيل السورة كاملة</button>
    <audio id="audioPlayer" controls style="width:100%;margin-top:14px;border-radius:12px"></audio>`;
  anchor.insertAdjacentElement("afterend", sec);
  const savedR = localStorage.getItem("minaas-reciter"); if (savedR) $("#audioReciter").value = savedR;
  const savedS = localStorage.getItem("minaas-last-surah"); if (savedS) $("#audioSurah").value = savedS;
  $("#audioPlay").onclick = () => {
    const s = $("#audioSurah").value, r = $("#audioReciter").value;
    localStorage.setItem("minaas-reciter", r); localStorage.setItem("minaas-last-surah", s);
    const p = $("#audioPlayer");
    p.src = `https://cdn.islamic.network/quran/audio-surah/128/${RECITERS[r][1]}/${s}.mp3`;
    p.play().catch(() => toast("تعذّر التشغيل — تحقّق من الإنترنت"));
    toast(`▶ ${RECITERS[r][0]} — ${SURAH_NAMES[s - 1]}`);
  };
  $("#audioPlayer").addEventListener("ended", () => { localStorage.setItem("minaas-listened-surah", "yes"); checkBadges(); });
}

/* ═══════════ 13) السنن + أدعية + مصادر + مكافآت (أقسام ديناميكية) ═══════════ */
const SUNAN = {
  rawatib: [["ركعتان قبل الفجر","خير من الدنيا وما فيها","رواه مسلم"],["4 ركعات قبل الظهر و2 بعدها","من حافظ عليها بنى الله له بيتًا في الجنة","رواه الترمذي وأبو داود"],["2 ركعات بعد المغرب","من السنن المؤكدة","متفق عليه"],["2 ركعات بعد العشاء","من السنن المؤكدة","رواه الترمذي"]],
  friday: [["الاغتسال","«غسل يوم الجمعة واجب على كل محتلم»","متفق عليه"],["السواك","من السنن المرغّب فيها","رواه البخاري"],["التطيب وأحسن الثياب","من السنن","فتاوى ابن باز"],["التبكير إلى المسجد","«من راح في الساعة الأولى فكأنما قرّب بدنة»","رواه البخاري ومسلم"],["قراءة سورة الكهف","«أضاء له من النور ما بين الجمعتين»","صححه الألباني"],["الإكثار من الصلاة على النبي ﷺ","من الأعمال المستحبة","رواه أبو داود"]],
  daily: [["الوتر","«اجعلوا آخر صلاتكم بالليل وترًا»","متفق عليه"],["ركعتا الضحى","«يصبح على كل سلامى من أحدكم صدقة»","رواه مسلم"],["آية الكرسي قبل النوم","«لم يزل عليه من الله حافظ»","رواه البخاري"],["المعوذات قبل النوم","«نفث في كفيه وقرأ بهما»","متفق عليه"],["الدعاء بين الأذان والإقامة","«لا يُرد»","رواه أبو داود والترمذي"]]
};
const QURAN_DUAA = [["دعاء آدم","رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ","الأعراف · 23"],["دعاء إبراهيم","رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ","البقرة · 127"],["دعاء موسى","رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي","طه · 25-26"],["دعاء يونس","لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","الأنبياء · 87"],["دعاء زكريا","رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ","الأنبياء · 89"],["دعاء المؤمنين","رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ","البقرة · 201"],["دعاء الحفظ","حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران · 173"],["دعاء الهداية","اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ","الفاتحة · 6"]];
const BADGES = [
  { id: "b1", icon: "📖", name: "أول قراءة", desc: "حفظت علامة في القرآن", check: () => !!localStorage.getItem("minaas-bm") },
  { id: "b2", icon: "📿", name: "٣٣ تسبيحة", desc: "أتممت 33 تسبيحة", check: () => count >= 33 },
  { id: "b3", icon: "💯", name: "١٠٠ تسبيحة", desc: "أتممت 100 تسبيحة", check: () => count >= 100 },
  { id: "b4", icon: "🌙", name: "أيام الصيام", desc: "سجّلت 3 أيام صيام", check: () => fastLog.size >= 3 },
  { id: "b5", icon: "✓", name: "يوم مثمر", desc: "أنجزت 5 مهام في يوم", check: () => { const d = getTasks(); return d.tasks[d.today].filter(t => t.done).length >= 5; } },
  { id: "b6", icon: "🎧", name: "مستمع خاشع", desc: "استمعت لسورة كاملة", check: () => !!localStorage.getItem("minaas-listened-surah") },
  { id: "b7", icon: "🛡️", name: "حصن المسلم", desc: "أتممت ذكرًا كامل العدد", check: () => !!localStorage.getItem("minaas-morning-complete") }
];
function checkBadges() {
  const earned = JSON.parse(localStorage.getItem("minaas-badges") || "[]");
  BADGES.forEach(b => {
    if (!earned.includes(b.id) && b.check()) {
      earned.push(b.id);
      localStorage.setItem("minaas-badges", JSON.stringify(earned));
      showBadgeReward(b);
    }
  });
}
function showBadgeReward(b) {
  const m = document.createElement("div"); m.className = "badge-modal";
  m.innerHTML = `<div class="badge-content"><div class="badge-icon">${b.icon}</div><h2>مبروك! 🎉</h2><h3>${b.name}</h3><p>${b.desc}</p><button class="primary-btn" id="closeBadge">الحمد لله ✓</button></div>`;
  document.body.appendChild(m);
  $("#closeBadge").onclick = () => m.remove();
  m.onclick = e => { if (e.target === m) m.remove(); };
  buzz([100, 50, 100, 50, 200]);
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("div"); c.className = "confetti";
    c.style.cssText = `position:fixed;width:10px;height:10px;background:${["#3b82f6","#ec4899","#fbbf24","#10b981","#8b5cf6"][i % 5]};left:${Math.random()*100}vw;top:-10px;border-radius:50%;z-index:9999;pointer-events:none;animation:confettiFall ${2+Math.random()*2}s linear forwards`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4000);
  }
}
function buildDynamicSection(id, html) {
  const main = document.querySelector(".main");
  if (!main) return;
  let sec = $("#" + id);
  if (!sec) { sec = document.createElement("section"); sec.className = "view"; sec.id = id; main.appendChild(sec); }
  sec.innerHTML = html;
  $$(".view").forEach(v => v.classList.remove("active"));
  sec.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
}
function openSunan() {
  buildDynamicSection("sunanSection", `
    <div class="page-intro"><span class="eyebrow">السنن والآداب</span><h1>سنن النبي ﷺ</h1><p>مع بيان المصادر.</p></div>
    <div class="sunan-tabs">
      <button class="sunan-tab active" data-s="rawatib">الرواتب</button>
      <button class="sunan-tab" data-s="friday">سنن الجمعة</button>
      <button class="sunan-tab" data-s="daily">سنن يومية</button>
    </div>
    <div class="sunan-list" id="sunanList"></div>`);
  const render = kind => $("#sunanList").innerHTML = SUNAN[kind].map((s, i) => `<article class="sunan-card"><div class="sunan-head"><span class="sunan-num">${AR(i+1)}</span><h3>${s[0]}</h3></div><p class="sunan-text">${s[1]}</p><div class="sunan-source">📚 ${s[2]}</div></article>`).join("");
  $$(".sunan-tab").forEach(t => t.onclick = () => { $$(".sunan-tab").forEach(x => x.classList.remove("active")); t.classList.add("active"); render(t.dataset.s); });
  render("rawatib");
}
function openDuaa() {
  buildDynamicSection("duaaSection", `
    <div class="page-intro"><span class="eyebrow">أدعية من القرآن الكريم</span><h1>ادعُ بما علّمك الله</h1></div>
    <div class="duaa-list">${QURAN_DUAA.map((d, i) => `<article class="duaa-card"><div class="duaa-head"><span class="duaa-num">${AR(i+1)}</span><h3>${d[0]}</h3></div><p class="duaa-text">${d[1]}</p><div class="duaa-source">📖 ${d[2]}</div><button class="duaa-copy" data-t="${d[1]}">📋 نسخ</button></article>`).join("")}</div>`);
  $$(".duaa-copy").forEach(b => b.onclick = async () => { await navigator.clipboard.writeText(b.dataset.t); showToast("تم نسخ الدعاء 📋"); });
}
function openSources() {
  buildDynamicSection("sourcesSection", `
    <div class="page-intro"><span class="eyebrow">المصادر والتوثيق</span><h1>مصادر مِئناس</h1><p>كل محتوى ديني منشور مع مصدره.</p></div>
    <div class="sources-list">
      <article class="source-card"><h3>📖 القرآن الكريم</h3><p>النص والتفسير الميسر من <b>مجمع الملك فهد</b> — عبر AlQuran Cloud API</p></article>
      <article class="source-card"><h3>🕌 مواقيت الصلاة</h3><p>من <b>Aladhan API</b> — طريقة <b>الهيئة العامة للأوقاف ليبيا</b></p></article>
      <article class="source-card"><h3>📿 الأذكار</h3><p>من <b>حصن المسلم</b> — سعيد بن وهف القحطاني، مع التخريج من البخاري ومسلم</p></article>
      <article class="source-card"><h3>🎙️ التلاوات</h3><p>من <b>islamic.network</b> — 10 قرّاء معتمدين</p></article>
    </div>`);
}
function openBadges() {
  const earned = JSON.parse(localStorage.getItem("minaas-badges") || "[]");
  buildDynamicSection("badgesSection", `
    <div class="page-intro"><span class="eyebrow">إنجازاتك الإيمانية</span><h1>🏆 إنجازاتي</h1><p>كل طاعة تقربك من الله، وكل شارة تذكّرك برحمته.</p></div>
    <div class="badges-grid">${BADGES.map(b => `<div class="badge-card ${earned.includes(b.id) ? "earned" : "locked"}"><div class="badge-icon">${b.icon}</div><h3>${b.name}</h3><p>${b.desc}</p><span class="badge-status">${earned.includes(b.id) ? "✓ مكتسبة" : "🔒 مقفلة"}</span></div>`).join("")}</div>`);
}
function addExtraNav() {
  const side = $(".side-nav"), mob = $(".mobile-nav");
  if (!side || $("[data-view='dyn-sunan']")) return;
  [["dyn-sunan", "📚", "السنن", openSunan], ["dyn-duaa", "🤲", "أدعية", openDuaa], ["badges-page", "🏆", "إنجازاتي", openBadges], ["dyn-sources", "📋", "المصادر", openSources]].forEach(it => {
    const b = document.createElement("button"); b.className = "nav-item"; b.dataset.view = it[0];
    b.innerHTML = `<span>${it[1]}</span> ${it[2]}`; side.appendChild(b);
    const mb = document.createElement("button"); mb.dataset.view = it[0];
    mb.innerHTML = `<span>${it[1]}</span>${it[2]}`; mob.appendChild(mb);
    b.onclick = it[3]; mb.onclick = it[3];
  });
}

/* ═══════════ 14) PWA — التثبيت ═══════════ */
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault(); deferredPrompt = e;
  const btn = $("#installBtn");
  if (btn) { btn.hidden = false; btn.onclick = doInstall; }
});
function doInstall() {
  if (!deferredPrompt) return showToast("التثبيت غير متاح الآن — جرّب من Chrome");
  deferredPrompt.prompt();
  deferredPrompt.userChoice.then(r => { if (r.outcome === "accepted") showToast("🎉 تم تثبيت مِئناس!"); deferredPrompt = null; });
}
window.addEventListener("appinstalled", () => { const b = $("#installBtn"); if (b) b.hidden = true; });

/* ═══════════ التهيئة النهائية ═══════════ */
updateCounter();
setDailyQuote();
initNotifications();
addExtraNav();
buildHomeCards();
buildAudioPlayer();
bootQuran();
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(err => console.error("SW:", err)));
}
setInterval(checkBadges, 30000);
/* ═══ مِئناس — استرجاع الأقسام المحذوفة (مواقيت/قبلة/صيام/مهام) ═══ */
(function () {
  "use strict";
  var main = document.querySelector('.main');
  if (!main) return;
  var anchor = document.getElementById('favorites');

  function ensure(id, html) {
    if (document.getElementById(id)) return;
    var s = document.createElement('section');
    s.className = 'view'; s.id = id; s.innerHTML = html;
    if (anchor) main.insertBefore(s, anchor); else main.appendChild(s);
  }

  /* ── المواقيت ── */
  ensure('prayer', `
    <div class="page-intro"><span class="eyebrow">حان وقت الصلاة</span><h1>المواقيت والأذان</h1><p>بتوقيت ليبيا — وبأصوات مؤذنين تختارها.</p></div>
    <div class="prayer-grid">
      <div class="next-prayer-card"><small>الصلاة القادمة</small><h2 id="nextPrayerName">...</h2><div class="countdown" id="nextPrayerCount">--:--:--</div><div class="city-line">📍 <span id="cityName">جاري التحديد...</span></div></div>
      <div class="prayer-times-list" id="prayerTimesList"><div class="empty-state">جاري جلب المواقيت...</div></div>
    </div>
    <div class="adhan-panel"><div class="adhan-title">🎙️ صوت الأذان</div>
      <select id="adhanSelect" class="adhan-select">
        <option value="https://www.islamcan.com/audio/adhan/azan2.mp3">الشيخ علي ملا — المسجد الحرام</option>
        <option value="https://www.islamcan.com/audio/adhan/azan1.mp3">الشيخ عبد الباسط — المسجد النبوي</option>
        <option value="https://www.islamcan.com/audio/adhan/azan3.mp3">الشيخ رفعت — أذان مصري</option>
        <option value="https://www.islamcan.com/audio/adhan/azan4.mp3">الشيخ الطبلاوي</option>
      </select>
      <div class="adhan-controls"><button class="soft-btn" id="adhanPlay">▶ تشغيل الآن</button><button class="soft-btn" id="adhanStop">⏹ إيقاف</button></div>
      <audio id="adhanAudio" preload="none"></audio>
    </div>`);

  /* ── القبلة ── */
  ensure('qibla', `
    <div class="page-intro"><span class="eyebrow">اتجاهك إلى البيت الحرام</span><h1>القبلة الصوتية</h1><p>طريقة جديدة: لا تنظر للشاشة… <b>أصغِ للصوت</b>. كلما اقتربت من القبلة صار الصوت أوضح وأنقى.</p></div>
    <div class="qibla-stage">
      <div class="qibla-dial" id="qiblaDial"><div class="qibla-ring"></div><div class="qibla-ring inner"></div><div class="qibla-needle" id="qiblaNeedle"><span>🕋</span></div><div class="qibla-center" id="qiblaCenter">؟</div></div>
      <div class="qibla-degree" id="qiblaDegree">—</div>
      <div class="qibla-status" id="qiblaStatus">اضغط «ابدأ» وحدّد موقعك</div>
      <div class="qibla-actions"><button class="primary-btn" id="qiblaStart">ابدأ تحديد القبلة</button><button class="soft-btn" id="qiblaSound">🔊 الصوت: مفعّل</button></div>
      <p class="qibla-note">💡 على الآيفون: حرّك هاتفك على شكل ∞ لمعايرة البوصلة.</p>
    </div>`);

  /* ── الصيام ── */
  ensure('fasting', `
    <div class="page-intro"><span class="eyebrow">الاثنين والخميس والأيام البيض</span><h1>سجّل صيامك</h1><p>القليل الدائم خير من الكثير المنقطع.</p></div>
    <div class="fast-stats">
      <div class="fast-stat"><b id="fastStreak">٠</b><small>أيام متتالية</small></div>
      <div class="fast-stat"><b id="fastMonth">٠</b><small>هذا الشهر</small></div>
      <div class="fast-stat"><b id="fastTotal">٠</b><small>الإجمالي</small></div>
    </div>
    <div class="hijri-card"><div class="hijri-date" id="hijriDate">...</div><div class="hijri-tip" id="hijriTip"></div><button class="primary-btn" id="fastToggle">سجّلت صيام اليوم ✓</button></div>
    <div class="fast-month-grid" id="fastMonthGrid"></div>`);

  /* ── المهام ── */
  ensure('tasks', `
    <div class="page-intro"><span class="eyebrow">وردك اليومي</span><h1>مهام اليوم</h1><p>نظّم عبادتك، وتابع تقدّمك.</p></div>
    <div class="task-ring-wrap">
      <svg class="task-ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="ring-bg"></circle><circle cx="60" cy="60" r="52" class="ring-fg" id="taskRing"></circle></svg>
      <div class="task-ring-label"><b id="taskPct">٠٪</b><small id="taskCount">٠ من ٠</small></div>
    </div>
    <div class="task-add"><input type="text" id="taskInput" placeholder="أضف مهمة… (مثال: أذكار المساء)"><button class="soft-btn" id="taskAddBtn">إضافة</button></div>
    <div class="task-list" id="taskList"></div>`);

  /* ── أزرار التنقل ── */
  var side = document.querySelector('.side-nav');
  var mob = document.querySelector('.mobile-nav');
  [['prayer', '🕌', 'المواقيت'], ['qibla', '🕋', 'القبلة'], ['fasting', '🌙', 'الصيام'], ['tasks', '✓', 'مهامي']].forEach(function (n) {
    if (side && !document.querySelector('.side-nav [data-view="' + n[0] + '"]')) {
      var b = document.createElement('button'); b.className = 'nav-item'; b.dataset.view = n[0];
      b.innerHTML = '<span>' + n[1] + '</span> ' + n[2]; side.appendChild(b);
    }
    if (mob && !document.querySelector('.mobile-nav [data-view="' + n[0] + '"]')) {
      var m = document.createElement('button'); m.dataset.view = n[0];
      m.innerHTML = '<span>' + n[1] + '</span>' + n[2]; mob.appendChild(m);
    }
  });

  /* ── تشغيل الوظائف بعد البناء ── */
  setTimeout(function () {
    if (typeof initPrayer === 'function') initPrayer();
    if (typeof initQibla === 'function') initQibla();
    if (typeof initFasting === 'function') initFasting();
    if (typeof initTasks === 'function') initTasks();
  }, 300);
})();
/* ═══ مِئناس — الإصلاح النهائي (يبني كل الناقص) ═══ */
(function () {
  "use strict";
  try {
    var main = document.querySelector('.main');
    var anchor = document.getElementById('favorites');
    if (!main) return;

    /* ── 1) بناء الأقسام الناقصة (ids تطابق data-view) ── */
    function ensure(id, html) {
      if (document.getElementById(id)) return;
      var s = document.createElement('section');
      s.className = 'view'; s.id = id; s.innerHTML = html;
      if (anchor) main.insertBefore(s, anchor); else main.appendChild(s);
    }

    ensure('prayer', '<div class="page-intro"><span class="eyebrow">حان وقت الصلاة</span><h1>المواقيت والأذان</h1><p>بتوقيت ليبيا وبأصوات مؤذنين تختارها.</p></div><div class="prayer-grid"><div class="next-prayer-card"><small>الصلاة القادمة</small><h2 id="nextPrayerName">...</h2><div class="countdown" id="nextPrayerCount">--:--:--</div><div class="city-line">📍 <span id="cityName">جاري التحديد...</span></div></div><div class="prayer-times-list" id="prayerTimesList"><div class="empty-state">جاري جلب المواقيت...</div></div></div><div class="adhan-panel"><div class="adhan-title">🎙️ صوت الأذان</div><select id="adhanSelect" class="adhan-select"><option value="https://www.islamcan.com/audio/adhan/azan2.mp3">الشيخ علي ملا — المسجد الحرام</option><option value="https://www.islamcan.com/audio/adhan/azan1.mp3">الشيخ عبد الباسط — المسجد النبوي</option><option value="https://www.islamcan.com/audio/adhan/azan3.mp3">الشيخ رفعت</option><option value="https://www.islamcan.com/audio/adhan/azan4.mp3">الشيخ الطبلاوي</option></select><div class="adhan-controls"><button class="soft-btn" id="adhanPlay">▶ تشغيل الآن</button><button class="soft-btn" id="adhanStop">⏹ إيقاف</button></div><audio id="adhanAudio" preload="none"></audio></div>');

    ensure('qibla', '<div class="page-intro"><span class="eyebrow">اتجاهك إلى البيت الحرام</span><h1>القبلة الصوتية</h1><p>لا تنظر للشاشة… <b>أصغِ للصوت</b>. كلما اقتربت من القبلة صار الصوت أوضح.</p></div><div class="qibla-stage"><div class="qibla-dial" id="qiblaDial"><div class="qibla-ring"></div><div class="qibla-ring inner"></div><div class="qibla-needle" id="qiblaNeedle"><span>🕋</span></div><div class="qibla-center" id="qiblaCenter">؟</div></div><div class="qibla-degree" id="qiblaDegree">—</div><div class="qibla-status" id="qiblaStatus">اضغط «ابدأ» وحدّد موقعك</div><div class="qibla-actions"><button class="primary-btn" id="qiblaStart">ابدأ تحديد القبلة</button><button class="soft-btn" id="qiblaSound">🔊 الصوت: مفعّل</button></div><p class="qibla-note">💡 على الآيفون: حرّك هاتفك على شكل ∞ لمعايرة البوصلة.</p></div>');

    ensure('fasting', '<div class="page-intro"><span class="eyebrow">الاثنين والخميس والأيام البيض</span><h1>سجّل صيامك</h1><p>القليل الدائم خير من الكثير المنقطع.</p></div><div class="fast-stats"><div class="fast-stat"><b id="fastStreak">٠</b><small>أيام متتالية</small></div><div class="fast-stat"><b id="fastMonth">٠</b><small>هذا الشهر</small></div><div class="fast-stat"><b id="fastTotal">٠</b><small>الإجمالي</small></div></div><div class="hijri-card"><div class="hijri-date" id="hijriDate">...</div><div class="hijri-tip" id="hijriTip"></div><button class="primary-btn" id="fastToggle">سجّلت صيام اليوم ✓</button></div><div class="fast-month-grid" id="fastMonthGrid"></div>');

    ensure('tasks', '<div class="page-intro"><span class="eyebrow">وردك اليومي</span><h1>مهام اليوم</h1><p>نظّم عبادتك، وتابع تقدّمك.</p></div><div class="task-ring-wrap"><svg class="task-ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="ring-bg"></circle><circle cx="60" cy="60" r="52" class="ring-fg" id="taskRing"></circle></svg><div class="task-ring-label"><b id="taskPct">٠٪</b><small id="taskCount">٠ من ٠</small></div></div><div class="task-add"><input type="text" id="taskInput" placeholder="أضف مهمة…"><button class="soft-btn" id="taskAddBtn">إضافة</button></div><div class="task-list" id="taskList"></div>');

    /* ── 2) إضافة الأزرار الناقصة للقوائم ── */
    var side = document.querySelector('.side-nav');
    var mob = document.querySelector('.mobile-nav');
    [['prayer', '🕌', 'المواقيت'], ['qibla', '🕋', 'القبلة'], ['fasting', '🌙', 'الصيام'], ['tasks', '✓', 'مهامي']].forEach(function (n) {
      if (side && !side.querySelector('[data-view="' + n[0] + '"]')) {
        var b = document.createElement('button'); b.className = 'nav-item'; b.dataset.view = n[0];
        b.innerHTML = '<span>' + n[1] + '</span> ' + n[2]; side.appendChild(b);
      }
      if (mob && !mob.querySelector('[data-view="' + n[0] + '"]')) {
        var m = document.createElement('button'); m.dataset.view = n[0];
        m.innerHTML = '<span>' + n[1] + '</span>' + n[2]; mob.appendChild(m);
      }
    });

    /* ── 3) إصلاح السنن/الأدعية/المصادر/الإنجازات (ids تطابق data-view) ── */
    var SUNAN_DATA = {
      rawatib: [["ركعتان قبل الفجر", "خير من الدنيا وما فيها", "رواه مسلم"], ["4 ركعات قبل الظهر و2 بعدها", "بنى الله له بيتًا في الجنة", "رواه الترمذي"], ["2 ركعات بعد المغرب", "من السنن المؤكدة", "متفق عليه"], ["2 ركعات بعد العشاء", "من السنن المؤكدة", "رواه الترمذي"]],
      friday: [["الاغتسال", "«غسل يوم الجمعة واجب على كل محتلم»", "متفق عليه"], ["السواك", "من السنن المرغّب فيها", "رواه البخاري"], ["التطيب وأحسن الثياب", "من السنن", "فتاوى ابن باز"], ["التبكير إلى المسجد", "«فكأنما قرّب بدنة»", "رواه البخاري ومسلم"], ["قراءة سورة الكهف", "«أضاء له من النور ما بين الجمعتين»", "صححه الألباني"]],
      daily: [["الوتر", "«اجعلوا آخر صلاتكم بالليل وترًا»", "متفق عليه"], ["ركعتا الضحى", "«يصبح على كل سلامى صدقة»", "رواه مسلم"], ["آية الكرسي قبل النوم", "«لم يزل عليه من الله حافظ»", "رواه البخاري"], ["الدعاء بين الأذان والإقامة", "«لا يُرد»", "رواه أبو داود"]]
    };
    var DUAA_DATA = [["دعاء آدم", "رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ", "الأعراف · 23"], ["دعاء موسى", "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي", "طه · 25-26"], ["دعاء يونس", "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ", "الأنبياء · 87"], ["دعاء المؤمنين", "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً", "البقرة · 201"], ["دعاء الحفظ", "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", "آل عمران · 173"]];
    var BADGE_LIST = [["📖", "أول قراءة", "حفظت علامة في القرآن", "minaas-bm"], ["📿", "٣٣ تسبيحة", "أتممت 33 تسبيحة", "count33"], ["💯", "١٠٠ تسبيحة", "أتممت 100 تسبيحة", "count100"], ["🌙", "أيام الصيام", "سجّلت 3 أيام صيام", "fast3"], ["✓", "يوم مثمر", "أنجزت 5 مهام", "tasks5"], ["🎧", "مستمع خاشع", "استمعت لسورة كاملة", "minaas-listened-surah"]];
    var AR2 = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };

    function makeSection(id, html) {
      var s = document.getElementById(id);
      if (!s) { s = document.createElement('section'); s.className = 'view'; s.id = id; main.appendChild(s); }
      s.innerHTML = html; return s;
    }
    function openSunan() {
      var s = makeSection('dyn-sunan', '<div class="page-intro"><span class="eyebrow">السنن والآداب</span><h1>سنن النبي ﷺ</h1><p>مع بيان المصادر.</p></div><div class="sunan-tabs"><button class="sunan-tab active" data-s="rawatib">الرواتب</button><button class="sunan-tab" data-s="friday">سنن الجمعة</button><button class="sunan-tab" data-s="daily">سنن يومية</button></div><div class="sunan-list" id="sunanList"></div>');
      s.classList.add('active');
      var render = function (kind) {
        document.getElementById('sunanList').innerHTML = SUNAN_DATA[kind].map(function (x, i) {
          return '<article class="sunan-card"><div class="sunan-head"><span class="sunan-num">' + AR2(i + 1) + '</span><h3>' + x[0] + '</h3></div><p class="sunan-text">' + x[1] + '</p><div class="sunan-source">📚 ' + x[2] + '</div></article>';
        }).join('');
      };
      s.querySelectorAll('.sunan-tab').forEach(function (t) {
        t.onclick = function () { s.querySelectorAll('.sunan-tab').forEach(function (x) { x.classList.remove('active'); }); t.classList.add('active'); render(t.dataset.s); };
      });
      render('rawatib');
    }
    function openDuaa() {
      var s = makeSection('dyn-duaa', '<div class="page-intro"><span class="eyebrow">أدعية من القرآن الكريم</span><h1>ادعُ بما علّمك الله</h1></div><div class="duaa-list">' + DUAA_DATA.map(function (d, i) {
        return '<article class="duaa-card"><div class="duaa-head"><span class="duaa-num">' + AR2(i + 1) + '</span><h3>' + d[0] + '</h3></div><p class="duaa-text">' + d[1] + '</p><div class="duaa-source">📖 ' + d[2] + '</div><button class="duaa-copy" data-t="' + d[1] + '">📋 نسخ</button></article>';
      }).join('') + '</div>');
      s.classList.add('active');
      s.querySelectorAll('.duaa-copy').forEach(function (b) {
        b.onclick = function () { navigator.clipboard.writeText(b.dataset.t); showToast("تم نسخ الدعاء 📋"); };
      });
    }
    function openSources() {
      var s = makeSection('dyn-sources', '<div class="page-intro"><span class="eyebrow">المصادر والتوثيق</span><h1>مصادر مِئناس</h1></div><div class="sources-list"><article class="source-card"><h3>📖 القرآن الكريم</h3><p>النص والتفسير من <b>مجمع الملك فهد</b> — AlQuran Cloud API</p></article><article class="source-card"><h3>🕌 المواقيت</h3><p>من <b>Aladhan API</b> — طريقة <b>الأوقاف ليبيا</b></p></article><article class="source-card"><h3>📿 الأذكار</h3><p>من <b>حصن المسلم</b> — القحطاني، بتخريج البخاري ومسلم</p></article><article class="source-card"><h3>🎙️ التلاوات</h3><p>من <b>islamic.network</b> — 10 قرّاء</p></article></div>');
      s.classList.add('active');
    }
    function openBadges() {
      var earned = JSON.parse(localStorage.getItem("minaas-badges") || "[]");
      var c = Number(localStorage.getItem("minaas-count") || 0);
      var fast = JSON.parse(localStorage.getItem("minaas-fast") || "[]");
      var s = makeSection('badges-page', '<div class="page-intro"><span class="eyebrow">إنجازاتك الإيمانية</span><h1>🏆 إنجازاتي</h1><p>كل طاعة تقربك من الله.</p></div><div class="badges-grid">' + BADGE_LIST.map(function (b) {
        var got = b[3] === "count33" ? c >= 33 : b[3] === "count100" ? c >= 100 : b[3] === "fast3" ? fast.length >= 3 : b[3] === "tasks5" ? false : !!localStorage.getItem(b[3]);
        return '<div class="badge-card ' + (got || earned.indexOf(b[3]) !== -1 ? 'earned' : 'locked') + '"><div class="badge-icon">' + b[0] + '</div><h3>' + b[1] + '</h3><p>' + b[2] + '</p><span class="badge-status">' + (got || earned.indexOf(b[3]) !== -1 ? '✓ مكتسبة' : '🔒 مقفلة') + '</span></div>';
      }).join('') + '</div>');
      s.classList.add('active');
    }

    /* ── 4) ربط الأزرار الموجودة (السنن/أدعية/مصادر/إنجازاتي) ── */
    var map = { 'dyn-sunan': openSunan, 'dyn-duaa': openDuaa, 'dyn-sources': openSources, 'badges-page': openBadges };
    Object.keys(map).forEach(function (v) {
      document.querySelectorAll('[data-view="' + v + '"]').forEach(function (b) { b.onclick = map[v]; });
    });

    /* ── 5) تشغيل وظائف المواقيت/القبلة/الصيام/المهام ── */
    setTimeout(function () {
      try { if (typeof initPrayer === 'function') initPrayer(); } catch (e) {}
      try { if (typeof initQibla === 'function') initQibla(); } catch (e) {}
      try { if (typeof initFasting === 'function') initFasting(); } catch (e) {}
      try { if (typeof initTasks === 'function') initTasks(); } catch (e) {}
    }, 400);

    console.log("✅ مِئناس: الإصلاح النهائي شغال");
  } catch (err) {
    console.error("❌ خطأ في الإصلاح:", err);
  }
})();
/* ═══ مِئناس — الملف الكامل النظيف ═══ */
(function(){
"use strict";
var $=function(s){return document.querySelector(s);};
var $$=function(s){return document.querySelectorAll(s);};
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};
var dateKey=function(d){return d.toISOString().slice(0,10);};
var QAPI="https://api.alquran.cloud/v1";
var ADHAN_API="https://api.aladhan.com/v1";
var KAABA={lat:21.4224779,lng:39.8251832};

function showToast(m){var t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t);}t.textContent=m;t.classList.add("show");clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.classList.remove("show");},2600);}
function buzz(v){try{navigator.vibrate&&navigator.vibrate(v);}catch(e){}}
function sendNotification(ti,bo){if(Notification.permission!=="granted")return;try{new Notification(ti,{body:bo,icon:"icon-192.png",vibrate:[200,100,200],tag:"minaas"});}catch(e){}}

/* ── البيانات ── */
var dhikrData={
 morning:[{id:"m1",text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",count:1},{id:"m2",text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",count:1},{id:"m3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",count:3},{id:"m4",text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",count:3},{id:"m5",text:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",count:1},{id:"m6",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.",count:3},{id:"m7",text:"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي.",count:3},{id:"m8",text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",count:1}],
 evening:[{id:"e1",text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},{id:"e2",text:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",count:3},{id:"e3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",count:3},{id:"e4",text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",count:7},{id:"e5",text:"اللَّهُمَّ بِاسْمِكَ أَمُوتُ وَأَحْيَا.",count:1},{id:"e6",text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",count:3}],
 sleep:[{id:"sl1",text:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",count:1},{id:"sl2",text:"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",count:3},{id:"sl3",text:"آيَةُ الْكُرْسِيِّ.",count:1},{id:"sl4",text:"سُبْحَانَ اللَّهِ (٣٣)، وَالْحَمْدُ لِلَّهِ (٣٣)، وَاللَّهُ أَكْبَرُ (٣٤).",count:1}],
 study:[{id:"s1",text:"رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي.",count:1},{id:"s2",text:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.",count:1},{id:"s3",text:"بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:1},{id:"s4",text:"اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي لِسَانِي نُورًا، وَفِي سَمْعِي نُورًا، وَفِي بَصَرِي نُورًا.",count:1}],
 leaving:[{id:"l1",text:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:1},{id:"l2",text:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ.",count:1},{id:"l3",text:"اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي.",count:1}],
 travel:[{id:"t1",text:"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ.",count:1},{id:"t2",text:"اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى.",count:1},{id:"t3",text:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",count:3}],
 mosque:[{id:"mo1",text:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ (دخول).",count:1},{id:"mo2",text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ (خروج).",count:1},{id:"mo3",text:"أَعُوذُ بِاللَّهِ الْعَظِيمِ، وَبِوَجْهِهِ الْكَرِيمِ، وَسُلْطَانِهِ الْقَدِيمِ مِنَ الشَّيْطَانِ الرَّجِيمِ.",count:1}],
 food:[{id:"f1",text:"بِسْمِ اللَّهِ.",count:1},{id:"f2",text:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ.",count:1},{id:"f3",text:"اللَّهُمَّ بَارِكْ لَنَا فِيهِ وَأَطْعِمْنَا خَيْرًا مِنْهُ.",count:1}],
 daily:[{id:"d1",text:"سُبْحَانَ اللَّهِ.",count:33},{id:"d2",text:"الْحَمْدُ لِلَّهِ.",count:33},{id:"d3",text:"اللَّهُ أَكْبَرُ.",count:34},{id:"d4",text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:10},{id:"d5",text:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",count:100},{id:"d6",text:"اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",count:10}]
};
var phrases=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","أَسْتَغْفِرُ اللَّهَ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","لَا إِلَهَ إِلَّا اللَّهُ"];
var count=Number(localStorage.getItem("minaas-count")||0),phraseIndex=0;
var favorites=JSON.parse(localStorage.getItem("minaas-favs")||"[]");
var currentKind="morning";

var RECITERS={alafasy:["مشاري العفاسي","ar.alafasy"],mahermuaiqly:["ماهر المعيقلي","ar.mahermuaiqly"],yasser:["ياسر الدوسري","ar.yasseraldossari"],haidan:["محمد اللحيدان","ar.mohammedalhaidan"],bukhatir:["صلاح بوخاطير","ar.salahbukhatir"],abdulbasit:["عبد الباسط","ar.abdulbasitmurattal"],minshawi:["المنشاوي","ar.minshawi"],hudhaify:["علي الحذيفي","ar.hudhaify"],ayyoub:["محمد أيوب","ar.muhammadayyoub"],shuraym:["سعود الشريم","ar.saoodshuraym"]};
var SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];

var LIBYA_CITIES={"طرابلس وضواحيها":[32.8872,13.1913],"بنغازي":[32.1167,20.0667],"مصراتة":[32.3754,15.0925],"الزاوية":[32.7522,12.7278],"زليتن":[32.4674,14.5687],"الخمس":[32.6486,14.2619],"غريان":[32.1722,13.0203],"سرت":[31.2089,16.5887],"البيضاء":[32.7627,21.7551],"طبرق":[32.0836,23.9764],"سبها":[27.0377,14.4283],"أجدابيا":[30.75,20.2167],"درنة":[32.7667,22.6333],"صبراتة":[32.7931,12.4889],"ترهونة":[32.4333,13.6333]};

var SUNAN={
 rawatib:[["ركعتان قبل الفجر","خير من الدنيا وما فيها","رواه مسلم"],["4 ركعات قبل الظهر و2 بعدها","بنى الله له بيتًا في الجنة","رواه الترمذي"],["2 ركعات بعد المغرب","من السنن المؤكدة","متفق عليه"],["2 ركعات بعد العشاء","من السنن المؤكدة","رواه الترمذي"]],
 jumua:[["الاغتسال والتطيب","«غسل يوم الجمعة واجب على كل محتلم»","متفق عليه"],["قراءة سورة الكهف","«أضاء له من النور ما بين الجمعتين»","صححه الألباني"],["التبكير إلى المسجد","«من راح في الساعة الأولى فكأنما قرّب بدنة»","رواه البخاري ومسلم"],["الإكثار من الصلاة على النبي ﷺ","من أعظم أعمال الجمعة","رواه أبو داود"],["تحري ساعة الإجابة","أرجاها آخر ساعة بعد العصر","رواه أبو داود والنسائي"]],
 white:[["صيام 13، 14، 15 من كل شهر","«صيامها كصيام الدهر»","متفق عليه"],["فضلها","تعدل صيام الشهر كله","رواه البخاري"],["الحكمة","تطهير الجسد والروح شهريًا","—"]],
 eid:[["التكبير ليلة العيد","«الله أكبر الله أكبر لا إله إلا الله»","سنة"],["الاغتسال ولبس أحسن الثياب","من آداب العيد","سنة ثابتة"],["التبكير للمصلى","خروجًا لصلاة العيد","سنة"],["التهنئة","«تقبل الله منا ومنكم»","أثر عن الصحابة"],["صيام شوال 6 أيام","«كصيام الدهر»","رواه مسلم"]],
 witr:[["الوتر","«اجعلوا آخر صلاتكم بالليل وترًا»","متفق عليه"],["وقته","من بعد العشاء إلى الفجر","سنة"],["عدد ركعاته","أدناه ركعة وأكمله 11","رواه مسلم"]],
 duha:[["ركعتا الضحى","«يصبح على كل سلامى من أحدكم صدقة»","رواه مسلم"],["وقتها","من ارتفاع الشمس إلى الزوال","سنة"],["فضلها","أجر عمرة","رواه الترمذي"]],
 qiyam:[["قيام الليل","«أفضل الصلاة بعد الفريضة صلاة الليل»","رواه مسلم"],["أرجى وقت","الثلث الأخير من الليل","متفق عليه"],["آدابه","الوضوء والدعاء والتدبر","—"]]
};
var DUAA=[["دعاء آدم","رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ","الأعراف · 23"],["دعاء إبراهيم","رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ","البقرة · 127"],["دعاء موسى","رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي","طه · 25-26"],["دعاء يونس","لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","الأنبياء · 87"],["دعاء زكريا","رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ","الأنبياء · 89"],["دعاء المؤمنين","رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ","البقرة · 201"],["دعاء الحفظ","حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران · 173"],["دعاء الهداية","رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا","آل عمران · 8"],["دعاء التوفيق","اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى","رواه مسلم"],["دعاء الهم","لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ","متفق عليه"],["دعاء الكرب","لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، سُبْحَانَ اللَّهِ رَبِّ السَّمَاوَاتِ وَرَبِّ الْعَرْشِ","متفق عليه"],["دعاء الفرج","اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ","رواه أبو داود"]];
var ZAD=[{t:"محاسبة النفس",a:"لو كنتَ حنونًا على نفسك لدرجة تبرّر أخطاءك، فهذا ليس حنانًا بل تركٌ للنفس تتمادى في الخطأ.",e:"﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾ [العنكبوت: 69]",w:"ما الأمر الذي تعرف أنك بحاجة لإصلاحه لكنك تؤجّله؟",f:"راجع نفسك كل يوم، بادر بالتوبة، ردّ الحقوق.",r:"لا تؤجّل إصلاح نفسك؛ فعمرك يمضي."},{t:"الغيبة والنميمة",a:"ذكرك شخصًا بما يكره في غيابه غيبة، ونقلك الكلام للإفساد نميمة.",e:"﴿وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾ [الحجرات: 12]",w:"هل ترضى أن يتحدث الناس عنك بما تكره؟",f:"أوقف الكلام، اذكر الناس بالخير، وإن أخطأت فتب.",r:"لا تجعل لسانك سببًا في ضياع حسناتك."},{t:"الإخلاص والرياء",a:"ليس كل عمل ظاهر للناس دليلًا على صلاح صاحبه؛ العبرة بالنية.",e:"﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ﴾ [البينة: 5]",w:"لو لم يرك أحد، هل ستستمر؟",f:"جدّد نيتك، أخفِ بعض أعمال الخير.",r:"الناس قد تنسى أعمالك، لكن الله يعلم ما أخفيت."},{t:"باب التوبة مفتوح",a:"مهما كثرت أخطاؤك لا تجعلها سببًا لليأس من رحمة الله.",e:"﴿لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ﴾ [الزمر: 53]",w:"هل تؤجّل توبتك؟",f:"اترك الذنب، اندم عليه، اعزم على عدم العودة.",r:"لا تؤجّل الرجوع إلى الله."},{t:"بر الوالدين",a:"قد تنشغل وتنسى أن أقرب الناس إليك حقًا هما والداك.",e:"﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾ [الإسراء: 23]",w:"هل يسمع والداك منك الكلام الطيب؟",f:"بادر بالسؤال عنهما، اخفض صوتك، وادعُ لهما.",r:"لا تؤجّل الإحسان إليهما."},{t:"حفظ الأمانة",a:"الأمانة ليست مالًا فقط؛ الأسرار والوعود والمسؤوليات أمانات.",e:"﴿إِنَّ اللَّهَ يَأْمُرُكُمْ أَن تُؤَدُّوا الْأَمَانَاتِ﴾ [النساء: 58]",w:"هل تحفظ أسرار من وثق فيك؟",f:"أدِّ الحقوق، احفظ الأسرار، التزم بوعودك.",r:"الأمانات حقوق، فلا تلقَ الله وقد ضيّعتها."},{t:"هجر القرآن",a:"القرآن ليس كتابًا على الرف؛ هو كتاب هداية نحتاجه كل يوم.",e:"﴿اتَّخَذُوا هَٰذَا الْقُرْآنَ مَهْجُورًا﴾ [الفرقان: 30]",w:"متى آخر مرة فتحت المصحف بتدبّر؟",f:"خصّص وقتًا يوميًا ولو قليلًا.",r:"اجعل للقرآن نصيبًا من عمرك."},{t:"شكر النعم",a:"قد نعتاد النعم حتى ننسى قيمتها: الصحة والأمان والأهل والوقت.",e:"﴿لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ﴾ [إبراهيم: 7]",w:"كم نعمة تعيشها اليوم ولم تشكر الله عليها؟",f:"احمد الله بقلبك ولسانك.",r:"لا تجعل أيامك تمرّ في عدّ ما ينقصك."}];
var quotes=[{m:"القليل الدائم خيرٌ من الكثير المنقطع.",s:"خذ من يومك لحظةً للذكر، ولو كانت قصيرة."},{m:"﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾",s:"الرعد · ٢٨ — اجعل لقلبك سكناً في الذكر."},{m:"﴿ فَاذْكُرُونِي أَذْكُرْكُمْ ﴾",s:"البقرة · ١٥٢ — اذكره، يذكرك."},{m:"﴿ وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ﴾",s:"الطلاق · ٢ — للضيق مخرج."},{m:"﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾",s:"الشرح · ٥ — بعد كل ضيقٍ سعة."},{m:"﴿ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ ﴾",s:"البقرة · ١٥٣ — اصبر، فأنت لست وحدك."},{m:"﴿ حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴾",s:"آل عمران · ١٧٣ — فوّض أمرك."},{m:"﴿ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾",s:"غافر · ٦٠ — بابٌ لم يُغلق."},{m:"«أحبّ الأعمال إلى الله أدومها وإن قلّ.»",s:"متفق عليه — الاستمرار سرّ القبول."},{m:"«الكلمة الطيبة صدقة.»",s:"متفق عليه — لا تحتقر شيئاً من الخير."}];
var BADGES=[["📖","أول قراءة","حفظت علامة في القرآن",function(){return !!localStorage.getItem("minaas-bm");}],["📿","٣٣ تسبيحة","أتممت 33 تسبيحة",function(){return count>=33;}],["💯","١٠٠ تسبيحة","أتممت 100 تسبيحة",function(){return count>=100;}],["🌙","أيام الصيام","سجّلت 3 أيام صيام",function(){return fastLog.size>=3;}],["🎧","مستمع خاشع","استمعت لسورة كاملة",function(){return !!localStorage.getItem("minaas-listened-surah");}],["🛡️","حصن المسلم","أتممت ذكرًا كامل العدد",function(){return !!localStorage.getItem("minaas-adhkar-done");}]];

/* ── حالة ── */
var surahs=[],curSurah=0,curAyah=0,tafsirMap={},prayerTimings=null,fastLog=new Set(JSON.parse(localStorage.getItem("minaas-fast")||"[]"));
var qBearing=0,actx=null,osc=null,gn=null,pn=null,qSound=true,deferredPrompt=null;
var built={};

/* ── التنقل ── */
var BUILD={},INIT={};
function makeSection(id){var s=document.createElement("section");s.className="view";s.id=id;var a=document.getElementById("favorites");if(a)a.parentNode.insertBefore(s,a);else document.querySelector(".main").appendChild(s);return s;}
function setView(name){
 var sec=document.getElementById(name);
 if(!sec&&BUILD[name])sec=makeSection(name);
 if(!sec)return;
 if(BUILD[name]&&!built[name]){sec.innerHTML=BUILD[name]();built[name]=true;}
 $$(".view").forEach(function(v){v.classList.toggle("active",v.id===name);});
 $$("[data-view]").forEach(function(b){b.classList.toggle("active",b.dataset.view===name);});
 window.scrollTo({top:0,behavior:"instant"});
 if(INIT[name])INIT[name]();
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-view]");if(b)setView(b.dataset.view);});

/* ── الأذكار ── */
BUILD.adhkar=function(){return '<div class="page-intro"><span class="eyebrow">وِردك بين يديك</span><h1>الأذكار</h1><p>اختر وِردك، واقرأه على مهل.</p></div><div class="adhkar-tabs">'+[["morning","☀️ الصباح"],["evening","🌙 المساء"],["daily","✨ يومية"],["study","📚 الدراسة"],["leaving","🚪 الخروج"],["travel","✈️ السفر"],["mosque","🕌 المسجد"],["food","🍽️ الطعام"],["sleep","😴 النوم"]].map(function(t,i){return '<button class="adhkar-tab '+(i===0?"active":"")+'" data-kind="'+t[0]+'">'+t[1]+'</button>';}).join("")+'</div><div class="adhkar-list" id="adhkarList"></div>';};
INIT.adhkar=function(){
 $$(".adhkar-tab").forEach(function(tab){tab.onclick=function(){$$(".adhkar-tab").forEach(function(t){t.classList.remove("active");});tab.classList.add("active");currentKind=tab.dataset.kind;renderAdhkar();};});
 renderAdhkar();
};
function renderAdhkar(){
 var list=$("#adhkarList");if(!list)return;
 list.innerHTML=(dhikrData[currentKind]||[]).map(function(d,i){return '<article class="adhkar-card"><div class="adhkar-header"><span class="adhkar-num">'+AR(i+1)+'</span><span class="adhkar-count">التكرار: '+AR(d.count)+'</span></div><div class="adhkar-text">'+d.text+'</div><div class="adhkar-actions"><button class="adhkar-btn copy-btn" data-text="'+d.text+'">📋 نسخ</button><button class="adhkar-btn count-btn" data-max="'+d.count+'"><span class="count-display">٠</span> / '+AR(d.count)+'</button><button class="adhkar-btn fav-btn '+(favorites.indexOf(d.id)!==-1?"saved":"")+'" data-id="'+d.id+'">'+(favorites.indexOf(d.id)!==-1?"♥":"♡")+'</button></div></article>';}).join("");
 $$(".copy-btn").forEach(function(b){b.onclick=function(){navigator.clipboard.writeText(b.dataset.text);showToast("تم النسخ 📋");};});
 $$(".fav-btn").forEach(function(b){b.onclick=function(){var id=b.dataset.id;favorites=favorites.indexOf(id)!==-1?favorites.filter(function(x){return x!==id;}):favorites.concat(id);localStorage.setItem("minaas-favs",JSON.stringify(favorites));renderAdhkar();showToast(favorites.indexOf(id)!==-1?"حُفظ ♥":"أُزيل");};});
 $$(".count-btn").forEach(function(btn){var cur=0,max=parseInt(btn.dataset.max),disp=btn.querySelector(".count-display");btn.onclick=function(){if(cur>=max)return;cur++;disp.textContent=AR(cur);buzz(15);if(cur===max){btn.style.background="#1c594c";btn.style.color="#fff";showToast("✓ أتممت هذا الذكر");localStorage.setItem("minaas-adhkar-done","yes");checkBadges();}};});
}
BUILD.favorites=function(){return '<div class="page-intro"><span class="eyebrow">ما يلامس قلبك</span><h1>محفوظاتي</h1></div><div class="dhikr-list" id="favoriteList"></div>';};
INIT.favorites=function(){
 var all=[];Object.keys(dhikrData).forEach(function(k){all=all.concat(dhikrData[k]);});
 var items=all.filter(function(d){return favorites.indexOf(d.id)!==-1;});
 $("#favoriteList").innerHTML=items.length?items.map(function(d){return '<article class="dhikr-card"><div class="dhikr-text">'+d.text+'</div><div class="dhikr-meta"><span>التكرار: '+d.count+'</span><button class="small-action saved" data-fav="'+d.id+'">إزالة ♥</button></div></article>';}).join(""):'<div class="empty-state">لم تحفظ أي ذكر بعد.</div>';
 $$("#favoriteList [data-fav]").forEach(function(b){b.onclick=function(){favorites=favorites.filter(function(x){return x!==b.dataset.fav;});localStorage.setItem("minaas-favs",JSON.stringify(favorites));INIT.favorites();};});
};

/* ── القرآن ── */
BUILD.quran=function(){return '<div class="page-intro"><span class="eyebrow">نورٌ يُتلى</span><h1>القرآن الكريم</h1><p>اجعل للقرآن نصيباً من يومك.</p></div><div id="bmBanner" class="bm-banner" hidden><span id="bmText"></span><button class="soft-btn bm-go" id="bmGo">متابعة القراءة ←</button></div><div id="qMain"><input type="text" id="qSearch" placeholder="🔍 اكتب اسم السورة أو رقمها..."><div class="surah-grid" id="qList">جاري تحميل السور...</div></div><div id="qReader" hidden><div class="reader-bar"><button class="soft-btn" id="qBack">→ قائمة السور</button><strong id="qTitle"></strong><span class="reader-hint">المس الآية ← خيارات</span></div><div class="rprog"><div class="rprog-fill" id="rProg"></div></div><article class="dhikr-card mushaf"><div id="qBasmala"></div><div id="qText"></div></article></div><div id="qSheet" class="sheet-back" hidden><div class="sheet"><div class="sheet-head"><strong id="shTitle"></strong><button id="shClose">✕</button></div><p id="shAyah" class="sheet-ayah"></p><div class="sheet-row"><button class="chip" id="shBookmark">🔖 علامة وقوف</button><button class="chip" id="shCopy">⧉ نسخ</button></div><div class="sheet-label">لوّن الآية:</div><div class="sheet-row sheet-dots"><button class="dot" data-c="blue" style="background:#93c5fd"></button><button class="dot" data-c="green" style="background:#6ee7b7"></button><button class="dot" data-c="pink" style="background:#f9a8d4"></button><button class="dot" data-c="yellow" style="background:#fde047"></button><button class="dot dot-x" data-c="clear">✕</button></div><div class="tafsir-box"><small>التفسير الميسر</small><p id="shTafsir">جاري جلب التفسير...</p></div></div></div>';};
INIT.quran=function(){
 if($("#qBack")&&!$("#qBack").dataset._b){
  $("#qBack").dataset._b="1";
  $("#qBack").onclick=function(){$("#qReader").hidden=true;$("#qMain").hidden=false;showBanner();};
  $("#shClose").onclick=function(){$("#qSheet").hidden=true;};
  $("#qSheet").addEventListener("click",function(e){if(e.target.id==="qSheet")e.target.hidden=true;});
  $("#qSearch").addEventListener("input",function(e){var q=e.target.value.trim();drawList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1||String(s.number)===q;}));});
  $("#bmGo").onclick=resumeRead;
  $$(".dot").forEach(function(d){d.onclick=function(){paint(d.dataset.c);};});
  $("#shBookmark").onclick=saveBookmark;
  $("#shCopy").onclick=function(){navigator.clipboard.writeText($("#shAyah").textContent);showToast("تم النسخ ⧉");};
 }
 if(surahs.length){drawList(surahs);showBanner();return;}
 fetch(QAPI+"/surah").then(function(r){return r.json();}).then(function(j){surahs=j.data;drawList(surahs);showBanner();}).catch(function(){$("#qList").innerHTML='<div class="empty-state">تعذّر تحميل السور — تحقّق من الإنترنت.</div>';});
};
function drawList(list){$("#qList").innerHTML=list.map(function(s){return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span><span class="sc-sub">'+(s.revelationType==="Meccan"?"مكية":"مدنية")+' · '+AR(s.numberOfAyahs)+' آية</span></button>';}).join("");$$(".surah-chip").forEach(function(b){b.onclick=function(){openSurah(+b.dataset.n);};});}
function openSurah(n){curSurah=n;var s=surahs.find(function(x){return x.number===n;});$("#qMain").hidden=true;$("#bmBanner").hidden=true;$("#qReader").hidden=false;$("#qTitle").textContent=s.name;$("#qBasmala").innerHTML=(n!==1&&n!==9)?'<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>':"";$("#qText").innerHTML='<div class="empty-state">جاري تحميل الآيات والتفسير...</div>';window.scrollTo({top:0});return fetch(QAPI+"/surah/"+n+"/editions/quran-uthmani,ar.muyassar").then(function(r){return r.json();}).then(function(j){var ayahs=j.data[0].ayahs,tafs=j.data[1].ayahs;tafsirMap={};$("#qText").innerHTML=ayahs.map(function(a){tafsirMap[a.numberInSurah]=tafs[a.numberInSurah-1].text;var txt=a.text;if(a.numberInSurah===1&&n!==1&&n!==9)txt=txt.replace(/^بِسْمِ\s+اللَّهِ[\s\S]*?الرَّحِيمِ\s*/,"");return '<span class="ayah" data-a="'+a.numberInSurah+'">'+txt+'<span class="an">'+AR(a.numberInSurah)+'</span></span> ';}).join("");$$(".ayah").forEach(function(el){el.onclick=function(){openSheet(+el.dataset.a);};});applyPaint();}).catch(function(){$("#qText").innerHTML='<div class="empty-state">فشل تحميل السورة.</div>';});}
function openSheet(a){curAyah=a;var el=$('.ayah[data-a="'+a+'"]');$("#shTitle").textContent="الآية "+AR(a);$("#shAyah").textContent=el.textContent.replace(/\d+$/,"").trim();$("#shTafsir").textContent=tafsirMap[a]||"جاري جلب التفسير...";if(!tafsirMap[a])fetch(QAPI+"/ayah/"+curSurah+":"+a+"/ar.muyassar").then(function(r){return r.json();}).then(function(j){$("#shTafsir").textContent=j.data.text;});var bm=JSON.parse(localStorage.getItem("minaas-bm")||"null");$("#shBookmark").textContent=(bm&&bm.s===curSurah&&bm.a===a)?"✓ علامة محفوظة":"🔖 علامة وقوف";$("#qSheet").hidden=false;buzz(12);}
var CN={blue:"بالأزرق",green:"بالأخضر",pink:"بالوردي",yellow:"بالأصفر"};
function paint(c){var el=$('.ayah[data-a="'+curAyah+'"]'),k="minaas-hl-"+curSurah+"-"+curAyah;el.classList.remove("hl-blue","hl-green","hl-pink","hl-yellow");if(c==="clear"){localStorage.removeItem(k);showToast("أُزيل التلوين");}else{localStorage.setItem(k,c);el.classList.add("hl-"+c);showToast("تم التلوين "+CN[c]);}buzz(15);$("#qSheet").hidden=true;}
function applyPaint(){for(var i=0;i<localStorage.length;i++){var m=localStorage.key(i).match(/^minaas-hl-(\d+)-(\d+)$/);if(m&&+m[1]===curSurah){var el=$('.ayah[data-a="'+m[2]+'"]');if(el)el.classList.add("hl-"+localStorage.getItem(localStorage.key(i)));}}}
function saveBookmark(){localStorage.setItem("minaas-bm",JSON.stringify({s:curSurah,a:curAyah,t:Date.now()}));$("#shBookmark").textContent="✓ علامة محفوظة";showToast("تم حفظ الموضع 🔖");$("#qSheet").hidden=true;showBanner();checkBadges();}
function showBanner(){var bm=JSON.parse(localStorage.getItem("minaas-bm")||"null");if(!bm||!surahs.length)return;var s=surahs.find(function(x){return x.number===bm.s;});if(!s)return;$("#bmText").innerHTML='🔖 توقفت عند <b>'+s.name+'</b> — الآية '+AR(bm.a);$("#bmBanner").hidden=false;}
function resumeRead(){var bm=JSON.parse(localStorage.getItem("minaas-bm"));if(!bm)return;openSurah(bm.s).then(function(){setTimeout(function(){var el=$('.ayah[data-a="'+bm.a+'"]');if(!el)return;el.scrollIntoView({behavior:"smooth",block:"center"});el.classList.add("flash");setTimeout(function(){el.classList.remove("flash");applyPaint();},2200);},700);});}
window.addEventListener("scroll",function(){var p=$("#rProg");if(!p||!$("#qReader")||$("#qReader").hidden)return;var h=document.documentElement.scrollHeight-innerHeight;p.style.width=Math.min(100,(scrollY/(h||1))*100)+"%";},{passive:true});

/* ── المواقيت (تصميم حِصنك) ── */
BUILD.prayer=function(){return '<div class="page-intro"><span class="eyebrow">حان وقت الصلاة</span><h1>المواقيت والأذان</h1><p>بتوقيت ليبيا وبأصوات مؤذنين تختارها.</p></div><div class="prayer-card"><div class="prayer-head"><select id="citySel" class="adhan-select">'+Object.keys(LIBYA_CITIES).map(function(c){return '<option value="'+c+'">'+c+'</option>';}).join("")+'</select><button class="soft-btn" id="geoBtn">📍 موقعي</button></div><div class="ptable" id="ptable"></div><div class="ptcount" id="ptCount">—</div><p class="ptnote">أوقات تقريبية، وستُضبط على جدول رسمي.</p></div><div class="adhan-panel"><div class="adhan-title">🎙️ صوت الأذان</div><select id="adhanSelect" class="adhan-select"><option value="https://www.islamcan.com/audio/adhan/azan2.mp3">الشيخ علي ملا — المسجد الحرام</option><option value="https://www.islamcan.com/audio/adhan/azan1.mp3">الشيخ عبد الباسط — المسجد النبوي</option><option value="https://www.islamcan.com/audio/adhan/azan3.mp3">الشيخ رفعت</option><option value="https://www.islamcan.com/audio/adhan/azan4.mp3">الشيخ الطبلاوي</option></select><div class="adhan-controls"><button class="soft-btn" id="adhanPlay">▶ تشغيل</button><button class="soft-btn" id="adhanStop">⏹ إيقاف</button></div><audio id="adhanAudio" preload="none"></audio></div>';};
INIT.prayer=function(){
 if($("#adhanPlay").dataset._b)return;$("#adhanPlay").dataset._b="1";
 $("#adhanPlay").onclick=function(){var a=$("#adhanAudio");a.src=$("#adhanSelect").value;a.play().catch(function(){showToast("اضغط مرة أخرى");});};
 $("#adhanStop").onclick=function(){var a=$("#adhanAudio");a.pause();a.currentTime=0;};
 $("#adhanSelect").onchange=function(e){localStorage.setItem("minaas-adhan",e.target.value);};
 var saved=localStorage.getItem("minaas-adhan");if(saved)$("#adhanSelect").value=saved;
 $("#citySel").onchange=function(){loadPrayer(LIBYA_CITIES[this.value][0],LIBYA_CITIES[this.value][1],this.value);};
 $("#geoBtn").onclick=function(){if(!navigator.geolocation)return showToast("الموقع غير مدعوم");navigator.geolocation.getCurrentPosition(function(p){loadPrayer(p.coords.latitude,p.coords.longitude,"موقعي");},function(){showToast("تعذّر تحديد الموقع");},{timeout:6000});};
 var c=localStorage.getItem("minaas-city");if(c&&LIBYA_CITIES[c])$("#citySel").value=c;
 loadPrayer(LIBYA_CITIES[$("#citySel").value][0],LIBYA_CITIES[$("#citySel").value][1],$("#citySel").value);
};
function loadPrayer(lat,lng,city){localStorage.setItem("minaas-city",city);var d=new Date();var dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();fetch(ADHAN_API+"/timings/"+dd+"-"+mm+"-"+yy+"?latitude="+lat+"&longitude="+lng+"&method=5").then(function(r){return r.json();}).then(function(j){prayerTimings=j.data.timings;localStorage.setItem("minaas-prayer-timings",JSON.stringify(prayerTimings));renderPrayer();}).catch(function(){$("#ptable").innerHTML='<div class="empty-state">تعذّر جلب المواقيت</div>';});}
function renderPrayer(){var names={Fajr:"الفجر",Sunrise:"الشروق",Dhuhr:"الظهر",Asr:"العصر",Maghrib:"المغرب",Isha:"العشاء"};var now=new Date(),cur=now.getHours()*60+now.getMinutes();var toM=function(t){var p=t.split(":");return +p[0]*60+ +p[1];};var nextP=null,minD=Infinity;Object.keys(names).forEach(function(k){var df=toM(prayerTimings[k])-cur;if(df>=0&&df<minD){minD=df;nextP=k;}});if(!nextP){nextP="Fajr";minD=(24*60-cur)+toM(prayerTimings.Fajr);}$("#ptable").innerHTML=Object.keys(names).map(function(k){return '<div class="ptrow '+(k===nextP?"active":"")+'"><span>'+names[k]+'</span><b>'+AR(prayerTimings[k].slice(0,5))+(toM(prayerTimings[k])>=720?" م":" ص")+'</b></div>';}).join("");var sec=Math.floor(minD*60);clearInterval(window.__pt);window.__pt=setInterval(function(){if(sec<=0){$("#ptCount").textContent="حان وقت "+names[nextP];sendNotification("🕌 حان وقت "+names[nextP],"الله أكبر — حيّ على الصلاة");return;}var h=Math.floor(sec/3600),m=Math.floor((sec%3600)/60),s=sec%60;$("#ptCount").textContent="باقي على "+names[nextP]+" "+AR(String(h).padStart(2,"0"))+":"+AR(String(m).padStart(2,"0"))+":"+AR(String(s).padStart(2,"0"));sec--;},1000);}

/* ── القبلة ── */
BUILD.qibla=function(){return '<div class="page-intro"><span class="eyebrow">اتجاهك إلى البيت الحرام</span><h1>القبلة الصوتية</h1><p>لا تنظر للشاشة… <b>أصغِ للصوت</b>. كلما اقتربت من القبلة صار الصوت أوضح.</p></div><div class="qibla-stage"><div class="qibla-dial" id="qiblaDial"><div class="qibla-ring"></div><div class="qibla-ring inner"></div><div class="qibla-needle" id="qiblaNeedle"><span>🕋</span></div><div class="qibla-center" id="qiblaCenter">؟</div></div><div class="qibla-degree" id="qiblaDegree">—</div><div class="qibla-status" id="qiblaStatus">اضغط «ابدأ» وحدّد موقعك</div><div class="qibla-actions"><button class="primary-btn" id="qiblaStart">ابدأ تحديد القبلة</button><button class="soft-btn" id="qiblaSound">🔊 الصوت: مفعّل</button></div><p class="qibla-note">💡 على الآيفون: حرّك هاتفك على شكل ∞ لمعايرة البوصلة.</p></div>';};
INIT.qibla=function(){
 if($("#qiblaStart").dataset._b)return;$("#qiblaStart").dataset._b="1";
 $("#qiblaStart").onclick=function(){
  if(!actx){actx=new(window.AudioContext||window.webkitAudioContext)();osc=actx.createOscillator();gn=actx.createGain();pn=actx.createStereoPanner();osc.type="sine";osc.frequency.value=528;gn.gain.value=0;osc.connect(gn);gn.connect(pn);pn.connect(actx.destination);osc.start();}
  actx.resume();
  navigator.geolocation.getCurrentPosition(function(p){var d2r=Math.PI/180,f1=p.coords.latitude*d2r,f2=KAABA.lat*d2r,dl=(KAABA.lng-p.coords.longitude)*d2r;qBearing=(Math.atan2(Math.sin(dl),Math.cos(f1)*Math.tan(f2)-Math.sin(f1)*Math.cos(dl))*180/Math.PI+360)%360;showToast("اتجاه القبلة "+AR(Math.round(qBearing))+"°");var handler=function(e){var h=e.webkitCompassHeading!==undefined?e.webkitCompassHeading:(e.alpha!==null?360-e.alpha:null);if(h===null)return;var err=((qBearing-h+540)%360)-180;$("#qiblaNeedle").style.transform="rotate("+(qBearing-h)+"deg)";$("#qiblaDegree").textContent=AR(Math.round(qBearing))+"° من الشمال";if(actx&&qSound){var acc=Math.max(0,1-Math.abs(err)/45);gn.gain.setTargetAtTime(0.015+acc*0.09,actx.currentTime,0.06);pn.pan.setTargetAtTime(Math.max(-1,Math.min(1,err/45)),actx.currentTime,0.06);osc.frequency.setTargetAtTime(528-acc*118,actx.currentTime,0.12);}var near=Math.abs(err)<6;$("#qiblaCenter").textContent=near?"🕋":"…";$("#qiblaDial").classList.toggle("locked",near);$("#qiblaStatus").textContent=near?"أنت الآن مواجه للقبلة 🕋":(err>0?"استدر "+AR(Math.round(Math.abs(err)))+"° يميناً":"استدر "+AR(Math.round(Math.abs(err)))+"° يساراً");if(near)buzz([80,60,80]);};if(window.DeviceOrientationEvent&&window.DeviceOrientationEvent.requestPermission){DeviceOrientationEvent.requestPermission().then(function(r){addEventListener(r==="granted"?"deviceorientationabsolute":"deviceorientation",handler);});}else{addEventListener("deviceorientationabsolute",handler,true);addEventListener("deviceorientation",handler,true);}};},function(){showToast("يجب السماح بالوصول للموقع");},{enableHighAccuracy:true});
 };
 $("#qiblaSound").onclick=function(e){qSound=!qSound;e.target.textContent=qSound?"🔊 الصوت: مفعّل":"🔇 متوقف";if(!qSound&&gn)gn.gain.setTargetAtTime(0,actx.currentTime,0.05);};
};

/* ── الصيام ── */
BUILD.fasting=function(){return '<div class="page-intro"><span class="eyebrow">الاثنين والخميس والأيام البيض</span><h1>سجّل صيامك</h1></div><div class="fast-stats"><div class="fast-stat"><b id="fastStreak">٠</b><small>متتالية</small></div><div class="fast-stat"><b id="fastMonth">٠</b><small>هذا الشهر</small></div><div class="fast-stat"><b id="fastTotal">٠</b><small>الإجمالي</small></div></div><div class="hijri-card"><div class="hijri-date" id="hijriDate">...</div><div class="hijri-tip" id="hijriTip"></div><button class="primary-btn" id="fastToggle">سجّلت صيام اليوم ✓</button></div><div class="fast-month-grid" id="fastMonthGrid"></div>';};
INIT.fasting=function(){
 var now=new Date(),dd=String(now.getDate()).padStart(2,"0"),mm=String(now.getMonth()+1).padStart(2,"0"),yy=now.getFullYear();
 fetch(ADHAN_API+"/gToH?date="+dd+"-"+mm+"-"+yy).then(function(r){return r.json();}).then(function(d){var h=d.data.hijri;$("#hijriDate").textContent=AR(h.day)+" "+h.month.ar+" "+AR(h.year)+" هـ";if([13,14,15].indexOf(+h.day)!==-1)$("#hijriTip").innerHTML="⭐ اليوم من <b>الأيام البيض</b> — صيامه كصيام الدهر";else if([1,4].indexOf(now.getDay())!==-1)$("#hijriTip").innerHTML="🌿 اليوم من أيام <b>الاثنين أو الخميس</b>";else $("#hijriTip").innerHTML="يُسَنّ صيام الاثنين والخميس والأيام البيض.";}).catch(function(){$("#hijriDate").textContent="تعذّر جلب التاريخ";});
 var today=dateKey(now),done=fastLog.has(today);$("#fastToggle").textContent=done?"✓ مسجّل — إلغاء":"سجّلت صيام اليوم ✓";$("#fastToggle").classList.toggle("done",done);$("#fastTotal").textContent=AR(fastLog.size);$("#fastMonth").textContent=AR([].slice.call(fastLog).filter(function(d){return d.slice(5,7)===mm;}).length);var st=0,t=new Date(now);while(fastLog.has(dateKey(t))){st++;t.setDate(t.getDate()-1);}$("#fastStreak").textContent=AR(st);var days=new Date(yy,now.getMonth()+1,0).getDate();$("#fastMonthGrid").innerHTML=Array.from({length:days},function(_,i){var d=new Date(yy,now.getMonth(),i+1);return '<div class="fast-day '+(fastLog.has(dateKey(d))?"fasted":"")+' '+([1,4].indexOf(d.getDay())!==-1?"suggested":"")+'">'+AR(i+1)+'</div>';}).join("");
 if(!$("#fastToggle").dataset._b){$("#fastToggle").dataset._b="1";$("#fastToggle").onclick=function(){var k=dateKey(new Date());if(fastLog.has(k))fastLog.delete(k);else fastLog.add(k);localStorage.setItem("minaas-fast",JSON.stringify([].slice.call(fastLog)));buzz(25);INIT.fasting();checkBadges();showToast(fastLog.has(k)?"تقبّل الله 🌙":"أُلغِي");};}
};

/* ── المهام ── */
var DEFAULT_TASKS=["قراءة وِرد القرآن","أذكار الصباح","أذكار المساء","٣٣ تسبيحة","صلاة الضحى","دعاء قبل النوم"];
function getTasks(){var today=dateKey(new Date());var tasks=JSON.parse(localStorage.getItem("minaas-tasks")||"{}");if(!tasks[today]){tasks[today]=DEFAULT_TASKS.map(function(t){return {text:t,done:false};});localStorage.setItem("minaas-tasks",JSON.stringify(tasks));}return {tasks:tasks,today:today};}
BUILD.tasks=function(){return '<div class="page-intro"><span class="eyebrow">وردك اليومي</span><h1>مهام اليوم</h1></div><div class="task-ring-wrap"><svg class="task-ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="ring-bg"></circle><circle cx="60" cy="60" r="52" class="ring-fg" id="taskRing"></circle></svg><div class="task-ring-label"><b id="taskPct">٠٪</b><small id="taskCount">٠ من ٠</small></div></div><div class="task-add"><input type="text" id="taskInput" placeholder="أضف مهمة…"><button class="soft-btn" id="taskAddBtn">إضافة</button></div><div class="task-list" id="taskList"></div>';};
INIT.tasks=function(){
 var data=getTasks(),list=data.tasks[data.today];
 $("#taskList").innerHTML=list.map(function(t,i){return '<div class="task-item '+(t.done?"done":"")+'" data-i="'+i+'"><span class="task-check">'+(t.done?"✓":"")+'</span><span class="task-text">'+t.text+'</span><button class="task-delete">✕</button></div>';}).join("")||'<div class="empty-state">لا مهام — أضف أول مهمة 🌱</div>';
 var done=list.filter(function(t){return t.done;}).length,pct=list.length?Math.round(done/list.length*100):0;$("#taskPct").textContent=AR(pct)+"٪";$("#taskCount").textContent=AR(done)+" من "+AR(list.length);var C=2*Math.PI*52;$("#taskRing").style.strokeDasharray=C;$("#taskRing").style.strokeDashoffset=C-C*pct/100;
 $$(".task-item").forEach(function(el){el.onclick=function(e){var i=+el.dataset.i;if(e.target.classList.contains("task-delete"))list.splice(i,1);else{list[i].done=!list[i].done;if(list[i].done){buzz(20);showToast("أحسنت 🌿");}}data.tasks[data.today]=list;localStorage.setItem("minaas-tasks",JSON.stringify(data.tasks));INIT.tasks();checkBadges();};});
 if(!$("#taskAddBtn").dataset._b){$("#taskAddBtn").dataset._b="1";$("#taskAddBtn").onclick=function(){var inp=$("#taskInput"),v=inp.value.trim();if(!v)return;list.push({text:v,done:false});data.tasks[data.today]=list;localStorage.setItem("minaas-tasks",JSON.stringify(data.tasks));inp.value="";INIT.tasks();};$("#taskInput").onkeydown=function(e){if(e.key==="Enter")$("#taskAddBtn").click();};}
};

/* ── السنن ── */
BUILD["dyn-sunan"]=function(){return '<div class="page-intro"><span class="eyebrow">السنن والآداب</span><h1>سنن النبي ﷺ</h1><p>مع بيان المصادر.</p></div><div class="sunan-tabs">'+[["rawatib","الرواتب"],["jumua","الجمعة"],["white","الأيام البيض"],["eid","العيد"],["witr","الوتر"],["duha","الضحى"],["qiyam","قيام الليل"]].map(function(t,i){return '<button class="sunan-tab '+(i===0?"active":"")+'" data-s="'+t[0]+'">'+t[1]+'</button>';}).join("")+'</div><div class="sunan-list" id="sunanList"></div>';};
INIT["dyn-sunan"]=function(){var render=function(kind){$("#sunanList").innerHTML=SUNAN[kind].map(function(s,i){return '<article class="sunan-card"><div class="sunan-head"><span class="sunan-num">'+AR(i+1)+'</span><h3>'+s[0]+'</h3></div><p class="sunan-text">'+s[1]+'</p><div class="sunan-source">📚 '+s[2]+'</div></article>';}).join("");};$$(".sunan-tab").forEach(function(t){t.onclick=function(){$$(".sunan-tab").forEach(function(x){x.classList.remove("active");});t.classList.add("active");render(t.dataset.s);};});render("rawatib");};

/* ── الأدعية ── */
BUILD["dyn-duaa"]=function(){return '<div class="page-intro"><span class="eyebrow">أدعية من القرآن والسنة</span><h1>ادعُ بما علّمك الله</h1></div><div class="duaa-list">'+DUAA.map(function(d,i){return '<article class="duaa-card"><div class="duaa-head"><span class="duaa-num">'+AR(i+1)+'</span><h3>'+d[0]+'</h3></div><p class="duaa-text">'+d[1]+'</p><div class="duaa-source">📖 '+d[2]+'</div><button class="duaa-copy" data-t="'+d[1]+'">📋 نسخ</button></article>';}).join("")+'</div>';};
INIT["dyn-duaa"]=function(){$$(".duaa-copy").forEach(function(b){b.onclick=function(){navigator.clipboard.writeText(b.dataset.t);showToast("تم النسخ 📋");};});};

/* ── المصادر ── */
BUILD["dyn-sources"]=function(){return '<div class="page-intro"><span class="eyebrow">المصادر والتوثيق</span><h1>مصادر مِئناس</h1></div><div class="sources-list"><article class="source-card"><h3>📖 القرآن الكريم</h3><p>النص والتفسير من <b>مجمع الملك فهد</b> — AlQuran Cloud API</p></article><article class="source-card"><h3>🕌 المواقيت</h3><p>من <b>Aladhan API</b> — طريقة <b>الأوقاف ليبيا</b></p></article><article class="source-card"><h3>📿 الأذكار</h3><p>من <b>حصن المسلم</b> — القحطاني، بتخريج البخاري ومسلم</p></article><article class="source-card"><h3>🎙️ التلاوات</h3><p>من <b>islamic.network</b> — 10 قرّاء</p></article></div>';};
INIT["dyn-sources"]=function(){};

/* ── الإنجازات ── */
BUILD["badges-page"]=function(){var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");return '<div class="page-intro"><span class="eyebrow">إنجازاتك الإيمانية</span><h1>🏆 إنجازاتي</h1><p>كل طاعة تقربك من الله.</p></div><div class="badges-grid">'+BADGES.map(function(b){var got=b[3]()||earned.indexOf(b[1])!==-1;return '<div class="badge-card '+(got?"earned":"locked")+'"><div class="badge-icon">'+b[0]+'</div><h3>'+b[1]+'</h3><p>'+b[2]+'</p><span class="badge-status">'+(got?"✓ مكتسبة":"🔒 مقفلة")+'</span></div>';}).join("")+'</div>';};
INIT["badges-page"]=function(){};
function checkBadges(){var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");BADGES.forEach(function(b){if(earned.indexOf(b[1])===-1&&b[3]()){earned.push(b[1]);localStorage.setItem("minaas-badges",JSON.stringify(earned));showBadgeReward(b[0],b[1],b[2]);}});}
function showBadgeReward(ic,nm,ds){var m=document.createElement("div");m.className="badge-modal";m.innerHTML='<div class="badge-content"><div class="badge-icon">'+ic+'</div><h2>مبروك! 🎉</h2><h3>'+nm+'</h3><p>'+ds+'</p><button class="primary-btn" id="closeBadge">الحمد لله ✓</button></div>';document.body.appendChild(m);$("#closeBadge").onclick=function(){m.remove();};m.onclick=function(e){if(e.target===m)m.remove();};buzz([100,50,100,50,200]);for(var i=0;i<40;i++){var c=document.createElement("div");c.className="confetti";c.style.cssText="position:fixed;width:10px;height:10px;background:"+["#3b82f6","#ec4899","#fbbf24","#10b981","#8b5cf6"][i%5]+";left:"+Math.random()*100+"vw;top:-10px;border-radius:50%;z-index:9999;pointer-events:none;animation:confettiFall "+(2+Math.random()*2)+"s linear forwards";document.body.appendChild(c);setTimeout(function(cc){return function(){cc.remove();};}(c),4000);}}

/* ── المسبحة + الثيم + التاريخ ── */
function updateCounter(){if(!$("#counter"))return;$("#counter").textContent=AR(String(count).padStart(2,"0"));$("#tasbihPhrase").textContent=phrases[phraseIndex];localStorage.setItem("minaas-count",count);}
function toggleTheme(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));}

/* ── بطاقات الرئيسية ── */
function buildHomeExtras(){
 var home=$("#home");if(!home||$("#zadCard"))return;
 var anchor=home.querySelector(".daily-quote");if(!anchor)return;
 var zi=Math.floor((Date.now()+7200000)/86400000)%ZAD.length,z=ZAD[zi];
 var zad=document.createElement("div");zad.className="zad-card";zad.id="zadCard";
 zad.innerHTML='<h2>🌿 زاد اليوم | '+z.t+'</h2><p class="zad-p">'+z.a+'</p><div class="zad-box"><b>الدليل</b><p>'+z.e+'</p></div><div class="zad-box"><b>وقفة مع نفسك</b><p>'+z.w+'</p></div><div class="zad-box"><b>كيف تصلح ذلك؟</b><p>'+z.f+'</p></div><div class="zad-box zad-r"><b>تذكّر أنك راحل..</b><p>'+z.r+'</p></div>';
 anchor.insertAdjacentElement("afterend",zad);
 var q=quotes[Math.floor((Date.now())/86400000)%quotes.length],box=$(".daily-quote");if(box){box.querySelector("p").textContent=q.m;box.querySelector("small").textContent=q.s;}
 var ay=document.createElement("div");ay.className="zad-card";ay.id="minaasAyah";ay.innerHTML='<h2>🔊 آية اليوم</h2><p class="ma-ayah" id="maText">جاري التحميل...</p><div class="zad-nav"><button class="primary-btn" id="maPlay">▶ استماع</button><button class="soft-btn" id="maNext">🔁 آية أخرى</button></div>';zad.insertAdjacentElement("afterend",ay);
 var audio=new Audio(),curNum=0;
 var loadAyah=function(){var n=1+Math.floor(Math.random()*6236);fetch(QAPI+"/ayah/"+n+"/editions/quran-uthmani,ar.muyassar").then(function(r){return r.json();}).then(function(j){if(!j.data)return;curNum=n;var a=j.data[0];$("#maText").innerHTML=a.text+' <span class="ma-ref">[سورة '+a.surah.name+' · '+AR(a.numberInSurah)+']</span>';$("#maPlay").textContent="▶ استماع";}).catch(function(){$("#maText").textContent="تعذّر التحميل.";});};
 loadAyah();$("#maNext").onclick=loadAyah;$("#maPlay").onclick=function(){if(!curNum)return;if(audio.paused){audio.src="https://cdn.islamic.network/quran/audio/128/ar.alafasy/"+curNum+".mp3";audio.play().catch(function(){showToast("تعذّر التشغيل");});this.textContent="⏸ إيقاف";}else{audio.pause();this.textContent="▶ استماع";}};
 var h=new Date().getHours(),sug=(h>=4&&h<11)?{k:"morning",ar:"أذكار الصباح",ic:"☀️"}:(h<18?{k:"evening",ar:"أذكار المساء",ic:"🌤️"}:(h<21?{k:"evening",ar:"أذكار المساء",ic:"🌙"}:{k:"sleep",ar:"أذكار النوم",ic:"😴"}));
 var sc=document.createElement("div");sc.className="suggest-card";sc.id="minaasSuggest";sc.innerHTML='<span class="sg-ic">'+sug.ic+'</span><div><b>وِردك الآن: '+sug.ar+'</b><small>اقتراح بحسب وقت جهازك</small></div><button class="primary-btn" id="sgGo">ابدأ ←</button>';
 home.querySelector(".feature-grid").insertAdjacentElement("afterend",sc);
 $("#sgGo").onclick=function(){setView("adhkar");setTimeout(function(){var tab=$('.adhkar-tab[data-kind="'+sug.k+'"]');if(tab)tab.click();},150);};
 var au=document.createElement("section");au.className="zad-card";au.id="minaasAudioSection";au.innerHTML='<h2>🎙️ استمع للقرآن الكريم</h2><p style="font-size:14px;color:var(--muted);margin-bottom:14px">كل السور الـ ١١٤ بأصوات ١٠ قرّاء</p><div class="audio-controls"><select id="audioSurah" class="audio-select">'+SURAHS.map(function(n,i){return '<option value="'+(i+1)+'">'+AR(i+1)+'. '+n+'</option>';}).join("")+'</select><select id="audioReciter" class="audio-select">'+Object.keys(RECITERS).map(function(k){return '<option value="'+k+'">'+RECITERS[k][0]+'</option>';}).join("")+'</select></div><button class="primary-btn" id="audioPlay" style="width:100%;margin-top:10px">▶ تشغيل السورة كاملة</button><audio id="audioPlayer" controls style="width:100%;margin-top:14px;border-radius:12px"></audio>';
 sc.insertAdjacentElement("afterend",au);
 var sr=localStorage.getItem("minaas-reciter");if(sr&&RECITERS[sr])$("#audioReciter").value=sr;
 var ss=localStorage.getItem("minaas-last-surah");if(ss)$("#audioSurah").value=ss;
 $("#audioPlay").onclick=function(){var s=$("#audioSurah").value,r=$("#audioReciter").value;localStorage.setItem("minaas-reciter",r);localStorage.setItem("minaas-last-surah",s);var p=$("#audioPlayer");p.src="https://cdn.islamic.network/quran/audio-surah/128/"+RECITERS[r][1]+"/"+s+".mp3";p.play().catch(function(){showToast("تعذّر التشغيل");});showToast("▶ "+RECITERS[r][0]+" — "+SURAHS[s-1]);};
 $("#audioPlayer").addEventListener("ended",function(){localStorage.setItem("minaas-listened-surah","yes");checkBadges();});
}

/* ── أزرار التنقل ── */
function addNavButtons(){
 var side=$(".side-nav"),mob=$(".mobile-nav");if(!side)return;
 [["prayer","🕌","المواقيت"],["qibla","🕋","القبلة"],["fasting","🌙","الصيام"],["tasks","✓","مهامي"],["dyn-sunan","📚","السنن"],["dyn-duaa","🤲","أدعية"],["badges-page","🏆","إنجازاتي"],["dyn-sources","📋","المصادر"]].forEach(function(n){
  if(!side.querySelector('[data-view="'+n[0]+'"]')){var b=document.createElement("button");b.className="nav-item";b.dataset.view=n[0];b.innerHTML='<span>'+n[1]+'</span> '+n[2];side.appendChild(b);}
  if(mob&&!mob.querySelector('[data-view="'+n[0]+'"]')){var m=document.createElement("button");m.dataset.view=n[0];m.innerHTML='<span>'+n[1]+'</span>'+n[2];mob.appendChild(m);}
 });
}

/* ── الإشعارات + PWA ── */
function initNotifications(){var btn=$("#notifyBtn");if(!btn||btn.dataset._b)return;btn.dataset._b="1";btn.onclick=function(){if(!("Notification"in window))return alert("متصفحك لا يدعم الإشعارات");Notification.requestPermission().then(function(p){if(p==="granted"){showToast("تم تفعيل الإشعارات 🔔");sendNotification("🔔 مِئناس","الإشعارات مفعّلة!");}else showToast("تم رفض الإشعارات");});};}
window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();deferredPrompt=e;var btn=$("#installBtn");if(btn){btn.hidden=false;btn.onclick=doInstall;}});
function doInstall(){if(!deferredPrompt)return showToast("جرّب من Chrome");deferredPrompt.prompt();deferredPrompt.userChoice.then(function(r){if(r.outcome==="accepted")showToast("🎉 تم التثبيت!");deferredPrompt=null;});}
window.addEventListener("appinstalled",function(){var b=$("#installBtn");if(b)b.hidden=true;});

/* ── التهيئة ── */
addNavButtons();
initNotifications();
buildHomeExtras();
updateCounter();
if($("#countBtn"))$("#countBtn").onclick=function(){count++;buzz(18);updateCounter();if(count%33===0)showToast("تقبّل الله ذكرك 🌿");checkBadges();};
if($("#resetCount"))$("#resetCount").onclick=function(){count=0;updateCounter();showToast("تمت إعادة العدّ");};
if($("#nextPhrase"))$("#nextPhrase").onclick=function(){phraseIndex=(phraseIndex+1)%phrases.length;updateCounter();};
if($("#themeToggle"))$("#themeToggle").onclick=toggleTheme;
if($("#themeTop"))$("#themeTop").onclick=toggleTheme;
if(localStorage.getItem("minaas-dark")==="true")document.body.classList.add("dark");
if($("#todayDate"))$("#todayDate").textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
if("serviceWorker"in navigator&&location.protocol==="https:"){window.addEventListener("load",function(){navigator.serviceWorker.register("./sw.js").catch(function(e){console.error("SW:",e);});});}
setInterval(checkBadges,30000);
console.log("✅ مِئناس: الملف الكامل شغال");
})();
