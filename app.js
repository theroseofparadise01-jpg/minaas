const dhikrData = {
 morning: [
  {id:"m1",text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:"مرة واحدة"},
  {id:"m2",text:"اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ.",count:"مرة واحدة"},
  {id:"m3",text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",count:"ثلاث مرات"}
 ],
 evening: [
  {id:"e1",text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:"مرة واحدة"},
  {id:"e2",text:"اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.",count:"مرة واحدة"},
  {id:"e3",text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا.",count:"ثلاث مرات"}
 ],
 general: [
  {id:"g1",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",count:"مئة مرة"},
  {id:"g2",text:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ.",count:"كرّرها ما استطعت"},
  {id:"g3",text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:"من كنوز الجنة"}
 ]
};
const phrases=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","أَسْتَغْفِرُ اللَّهَ"];
let count=Number(localStorage.getItem("minaas-count")||0), phraseIndex=0, currentKind="morning";
let favorites=JSON.parse(localStorage.getItem("minaas-favs")||"[]");
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
function showToast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2100)}
function setView(name){$$(".view").forEach(v=>v.classList.toggle("active",v.id===name));$$("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));window.scrollTo({top:0,behavior:"smooth"});if(name==="favorites")renderFavorites()}
$$("[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
function renderDhikr(){const list=$("#dhikrList");list.innerHTML=dhikrData[currentKind].map(d=>`<article class="dhikr-card"><div class="dhikr-text">${d.text}</div><div class="dhikr-meta"><span>العدد المستحب: ${d.count}</span><div class="dhikr-actions"><button class="small-action ${favorites.includes(d.id)?"saved":""}" data-fav="${d.id}">${favorites.includes(d.id)?"♥ محفوظ":"♡ حفظ"}</button><button class="small-action" data-copy="${d.id}">نسخ النص</button></div></div></article>`).join("");bindCardActions()}
function allDhikr(){return Object.values(dhikrData).flat()}
function bindCardActions(){$$("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];localStorage.setItem("minaas-favs",JSON.stringify(favorites));renderDhikr();showToast(favorites.includes(id)?"أُضيف إلى محفوظاتك":"أُزيل من محفوظاتك")});$$("[data-copy]").forEach(b=>b.onclick=async()=>{const d=allDhikr().find(x=>x.id===b.dataset.copy);try{await navigator.clipboard.writeText(d.text);showToast("تم نسخ الذكر")}catch(e){showToast("تعذّر النسخ في هذا المتصفح")}})}
$("#adhkarTabs").addEventListener("click",e=>{const b=e.target.closest("[data-kind]");if(!b)return;currentKind=b.dataset.kind;$$(".tab").forEach(x=>x.classList.toggle("active",x===b));renderDhikr()});
function renderFavorites(){const list=$("#favoriteList"),items=allDhikr().filter(d=>favorites.includes(d.id));list.innerHTML=items.length?items.map(d=>`<article class="dhikr-card"><div class="dhikr-text">${d.text}</div><div class="dhikr-meta"><span>${d.count}</span><button class="small-action saved" data-fav="${d.id}">إزالة ♥</button></div></article>`).join(""):'<div class="empty-state">لم تحفظ أي ذكر بعد.<br>يمكنك الضغط على ♡ بجانب الذكر لإضافته هنا.</div>';$$("[data-fav]").forEach(b=>b.onclick=()=>{favorites=favorites.filter(x=>x!==b.dataset.fav);localStorage.setItem("minaas-favs",JSON.stringify(favorites));renderFavorites();showToast("أُزيل من محفوظاتك")})}
function updateCounter(){const n=String(count).padStart(2,"0").replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);$("#counter").textContent=n;$("#tasbihPhrase").textContent=phrases[phraseIndex];localStorage.setItem("minaas-count",count)}
$("#countBtn").onclick=()=>{count++;updateCounter();if(count%33===0&&count!==0)showToast("تقبّل الله ذكرك 🌿")};
$("#resetCount").onclick=()=>{count=0;updateCounter();showToast("تمت إعادة العدّ")};
$("#nextPhrase").onclick=()=>{phraseIndex=(phraseIndex+1)%phrases.length;updateCounter()};
function toggleTheme(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"))}
$("#themeToggle").onclick=toggleTheme;$("#themeTop").onclick=toggleTheme;
if(localStorage.getItem("minaas-dark")==="true")document.body.classList.add("dark");
const date=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());$("#todayDate").textContent=date;
renderDhikr();updateCounter();
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("#installBtn").hidden=false});
$("#installBtn").onclick=async()=>{if(!deferredPrompt){showToast("من قائمة المتصفح اختَر «إضافة إلى الشاشة الرئيسية»");return}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("#installBtn").hidden=true};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));


let allSurahs = [];
const quranApi = "https://" + "api.alquran.cloud/v1/surah";

function checkBookmark() {
  const saved = JSON.parse(localStorage.getItem("minaas_bookmark") || "null");
  const banner = $("#bookmarkBanner");
  if (saved && banner) {
    banner.hidden = false;
    $("#bookmarkText").textContent = `🔖 توقفت عند: ${saved.name} - آية (${saved.ayah})`;
    $("#resumeBookmarkBtn").onclick = () => openSurah(saved.num, saved.name, saved.ayah);
  }
}

window.saveBookmark = (num, name, ayah) => {
  localStorage.setItem("minaas_bookmark", JSON.stringify({ num, name, ayah }));
  checkBookmark();
  alert(`✅ تم حفظ العلامة عند ${name} - الآية رقم ${ayah}`);
};

async function initQuran() {
  const listEl = $("#surahList");
  if (!listEl) return;
  checkBookmark();
  try {
    const res = await fetch(quranApi);
    const data = await res.json();
    allSurahs = data.data;
    renderSurahList(allSurahs);
  } catch (e) {
    listEl.innerHTML = "<p>تعذّر تحميل السور، يرجى التأكد من الاتصال بالإنترنت.</p>";
  }
}

function renderSurahList(surahs) {
  const listEl = $("#surahList");
  listEl.innerHTML = surahs.map(s => `
    <button class="feature-card green-card" onclick="openSurah(${s.number}, '${s.name}')">
      <span class="feature-icon">${s.number}</span>
      <span class="feature-title">${s.name}</span>
      <span class="feature-desc">${s.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} · ${s.numberOfAyahs} آية</span>
      <span class="card-arrow">←</span>
    </button>
  `).join("");
}

window.openSurah = async (num, name, targetAyah = null) => {
  $("#surahList").hidden = true;
  $("#surahSearch").parentElement.hidden = true;
  if ($("#bookmarkBanner")) $("#bookmarkBanner").hidden = true;
  $("#surahReader").hidden = false;
  $("#surahTitle").textContent = name;
  $("#surahText").innerHTML = "جاري تحميل الآيات...";
  if (!targetAyah) window.scrollTo({ top: 0, behavior: "smooth" });
  try {
    const res = await fetch(`${quranApi}/${num}`);
    const data = await res.json();
    const ayahs = data.data.ayahs.map(a => 
      `<span id="ayah-${a.numberInSurah}">${a.text} <button onclick="saveBookmark(${num}, '${name}', ${a.numberInSurah})" title="اضغط لحفظ العلامة هنا" style="background:none;border:none;cursor:pointer;color:var(--accent,#2e7d6b);font-size:18px;font-family:inherit;">﴿${a.numberInSurah}﴾</button></span>`
    ).join(" ");
    $("#surahText").innerHTML = ayahs;
    if (targetAyah) {
      const el = $(`#ayah-${targetAyah}`);
      if (el) {
        el.style.backgroundColor = "rgba(46, 125, 107, 0.15)";
        el.style.borderRadius = "6px";
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  } catch (e) {
    $("#surahText").innerHTML = "تعذّر تحميل الآيات.";
  }
};

if ($("#backToSurahs")) {
  $("#backToSurahs").onclick = () => {
    $("#surahReader").hidden = true;
    $("#surahList").hidden = false;
    $("#surahSearch").parentElement.hidden = false;
    checkBookmark();
  };
}

if ($("#surahSearch")) {
  $("#surahSearch").oninput = (e) => {
    const q = e.target.value.trim();
    renderSurahList(allSurahs.filter(s => s.name.includes(q)));
  };
}

initQuran();
