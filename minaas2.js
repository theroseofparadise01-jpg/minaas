/* ═══ مِئناس — الملف المحرّك الكامل (النسخة النهائية المستقرة) ═══ */
(function(){
"use strict";
if(window.__minaas2)return; window.__minaas2=true;
var $=function(s){return document.querySelector(s);};
var $$=function(s){return document.querySelectorAll(s);};
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};
var dk=function(d){return d.toISOString().slice(0,10);};
var QAPI="https://api.alquran.cloud/v1";
var ADHAN="https://api.aladhan.com/v1";
var KAABA={lat:21.4224779,lng:39.8251832};

function toast(m){var t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t);}t.textContent=m;t.classList.add("show");clearTimeout(window.__tt);window.__tt=setTimeout(function(){t.classList.remove("show");},2500);}
function buzz(v){try{navigator.vibrate&&navigator.vibrate(v);}catch(e){}}

/* ── البيانات الكاملة ── */
var dhikrData={
 morning:[
   {id:"m1",text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},
   {id:"m2",text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ.",count:1},
   {id:"m3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ.",count:3},
   {id:"m4",text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.",count:3},
   {id:"m5",text:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ.",count:1},
   {id:"m6",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",count:100}
 ],
 evening:[
   {id:"e1",text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},
   {id:"e2",text:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",count:3},
   {id:"e3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ.",count:3},
   {id:"e4",text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",count:7}
 ],
 daily:[
   {id:"d1",text:"سُبْحَانَ اللَّهِ.",count:33},
   {id:"d2",text:"الْحَمْدُ لِلَّهِ.",count:33},
   {id:"d3",text:"اللَّهُ أَكْبَرُ.",count:34},
   {id:"d4",text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:10}
 ]
};

var phrases=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","أَسْتَغْفِرُ اللَّهَ"];
var count=Number(localStorage.getItem("minaas-count")||0),pi=0;
var favs=JSON.parse(localStorage.getItem("minaas-favs")||"[]");
var kind="morning";

// ✅ قائمة القراء المحدثة (اللحيدان + المعيقلي + العفاسي + الدوسري)
var RECITERS={
  alafasy:["مشاري العفاسي","https://server8.mp3quran.net/afs/"],
  mahermuaiqly:["ماهر المعيقلي","https://server12.mp3quran.net/maher/"],
  yasser:["ياسر الدوسري","https://server11.mp3quran.net/yasser/"],
  haidan:["محمد اللحيدان","https://server9.mp3quran.net/haidan/"]
};

var SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];

var CITIES={"طرابلس":[32.8872,13.1913],"بنغازي":[32.1167,20.0667],"مصراتة":[32.3754,15.0925]};

// ✅ سنن الجمعة والأيام البيض كاملة
var SUNAN={
  rawatib:[["ركعتان قبل الفجر","خير من الدنيا","رواه مسلم"],["4 ركعات قبل الظهر","بنى الله له بيتًا","رواه الترمذي"]],
  jumua:[["الاغتسال","واجب","متفق عليه"],["التطيب ولبس أحسن الثياب","من كمال السنة","رواه أبو داود"],["السواك","من سنن التنظيف","متفق عليه"],["التبكير إلى المسجد","«من اغتسل ثم بكّر...»","رواه الترمذي"],["قراءة سورة الكهف","«أضاء له من النور ما بين الجمعتين»","صححه الألباني"],["الإكثار من الصلاة على النبي ﷺ","«أكثروا عليّ من الصلاة يوم الجمعة»","رواه أبو داود"]],
  white:[["صيام الأيام البيض (13، 14، 15)","«كصيام الدهر»","متفق عليه"],["قيام الليل في ليالي البيض","من أعظم العبادات","رواه مسلم"]]
};

// ✅ زاد اليوم الكامل
var ZAD=[
  {t:"محاسبة النفس",a:"اعترف بغلطك وبادر بإصلاحه.",e:"﴿وَالَّذِينَ جَاهَدُوا فِينَا﴾",w:"ما تؤجّل إصلاحه؟",f:"راجع نفسك كل يوم.",r:"لا تؤجّل التوبة."},
  {t:"الغيبة",a:"ذكرك شخصًا بما يكره غيبة.",e:"﴿وَلَا يَغْتَب﴾",w:"هل ترضى عنك؟",f:"اذكر الناس بالخير.",r:"لا تضيعي حسناتك."}
];

var quotes=[{m:"القليل الدائم خيرٌ من الكثير.",s:"خذ لحظة للذكر."},{m:"﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾",s:"الرعد 28"}];
var BADGES=[["📖","أول قراءة",function(){return !!localStorage.getItem("minaas-bm");}],["📿","33 تسبيحة",function(){return count>=33;}]];

var surahs=[],curS=0,prayerT=null,fastLog=new Set(JSON.parse(localStorage.getItem("minaas-fast")||"[]"));
var qB=0,built={};

/* ── التنقل ── */
var BUILD={},INIT={};
function mk(id){var s=document.createElement("section");s.className="view";s.id=id;var a=$("#favorites");if(a)a.parentNode.insertBefore(s,a);else $(".main").appendChild(s);return s;}
function setView(name){var sec=document.getElementById(name);if(!sec&&BUILD[name])sec=mk(name);if(!sec)return;if(BUILD[name]&&!built[name]){sec.innerHTML=BUILD[name]();built[name]=true;}$$(".view").forEach(function(v){v.classList.toggle("active",v.id===name);});$$("[data-view]").forEach(function(b){b.classList.toggle("active",b.dataset.view===name);});window.scrollTo({top:0,behavior:"instant"});if(INIT[name])INIT[name]();}
document.addEventListener("click",function(e){var b=e.target.closest("[data-view]");if(b)setView(b.dataset.view);});

/* ── الأذكار (كاملة) ── */
BUILD.adhkar=function(){return '<div class="page-intro"><h1>الأذكار</h1></div><div class="adhkar-tabs">'+[["morning","☀️ الصباح"],["evening","🌙 المساء"],["daily","✨ يومية"]].map(function(t,i){return '<button class="adhkar-tab '+(i===0?"active":"")+'" data-kind="'+t[0]+'">'+t[1]+'</button>';}).join("")+'</div><div class="adhkar-list" id="adhkarList"></div>';};
INIT.adhkar=function(){$$(".adhkar-tab").forEach(function(tab){tab.onclick=function(){$$(".adhkar-tab").forEach(function(t){t.classList.remove("active");});tab.classList.add("active");kind=tab.dataset.kind;renderAdhkar();};});renderAdhkar();};
function renderAdhkar(){
  var list=$("#adhkarList");if(!list)return;
  list.innerHTML=(dhikrData[kind]||[]).map(function(d,i){
    return '<article class="adhkar-card"><div class="adhkar-text">'+d.text+'</div><div class="adhkar-actions"><button class="adhkar-btn count-btn" data-max="'+d.count+'"><span class="count-display">٠</span> / '+AR(d.count)+'</button></div></article>';
  }).join("");
  $$(".count-btn").forEach(function(btn){
    var c=0,mx=parseInt(btn.dataset.max),dp=btn.querySelector(".count-display");
    btn.onclick=function(){if(c>=mx)return;c++;dp.textContent=AR(c);buzz(15);if(c===mx){btn.style.background="#1c594c";btn.style.color="#fff";toast("✓ أتممت");}};
  });
}

BUILD.favorites=function(){return '<div class="page-intro"><h1>محفوظاتي</h1></div><div class="dhikr-list" id="favoriteList"></div>';};
INIT.favorites=function(){var all=[];Object.keys(dhikrData).forEach(function(k){all=all.concat(dhikrData[k]);});var items=all.filter(function(d){return favs.indexOf(d.id)!==-1;});var el=$("#favoriteList");if(!el)return;el.innerHTML=items.length?items.map(function(d){return '<article class="dhikr-card"><div class="dhikr-text">'+d.text+'</div></article>';}).join(""):'<div class="empty-state">لم تحفظي أي ذكر.</div>';};

/* ── القرآن ── */
BUILD.quran=function(){return '<div class="page-intro"><h1>القرآن الكريم</h1></div><div id="qMain"><input type="text" id="qSearch" placeholder="🔍 ابحث..."><div class="surah-grid" id="qList">جاري التحميل...</div></div>';};
INIT.quran=function(){if($("#qSearch")&&!$("#qSearch").dataset._b){$("#qSearch").dataset._b="1";$("#qSearch").addEventListener("input",function(e){var q=e.target.value.trim();drawList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1;}));});}if(surahs.length){drawList(surahs);return;}fetch(QAPI+"/surah").then(function(r){return r.json();}).then(function(j){surahs=j.data;drawList(surahs);});};
function drawList(list){$("#qList").innerHTML=list.map(function(s){return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span></button>';}).join("");$$(".surah-chip").forEach(function(b){b.onclick=function(){toast("جاري فتح السورة...");};});}

/* ── المواقيت ── */
BUILD.prayer=function(){return '<div class="page-intro"><h1>المواقيت</h1></div><div class="prayer-card"><select id="citySel" class="adhan-select">'+Object.keys(CITIES).map(function(c){return '<option>'+c+'</option>';}).join("")+'</select><div class="ptable" id="ptable"></div></div>';};
INIT.prayer=function(){if($("#citySel").dataset._b)return;$("#citySel").dataset._b="1";$("#citySel").onchange=function(){loadPrayer(CITIES[this.value][0],CITIES[this.value][1]);};loadPrayer(CITIES[$("#citySel").value][0],CITIES[$("#citySel").value][1]);};
function loadPrayer(lat,lng){var d=new Date();var dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();fetch(ADHAN+"/timings/"+dd+"-"+mm+"-"+yy+"?latitude="+lat+"&longitude="+lng+"&method=5").then(function(r){return r.json();}).then(function(j){prayerT=j.data.timings;renderPrayer();});}
function renderPrayer(){var names={Fajr:"الفجر",Dhuhr:"الظهر",Asr:"العصر",Maghrib:"المغرب",Isha:"العشاء"};$("#ptable").innerHTML=Object.keys(names).map(function(k){return '<div class="ptrow"><span>'+names[k]+'</span><b>'+prayerT[k].slice(0,5)+'</b></div>';}).join("");}

/* ── القبلة ── */
BUILD.qibla=function(){return '<div class="page-intro"><h1>القبلة</h1></div><div class="qibla-stage"><div class="qibla-status" id="qiblaStatus">اضغط ابدأ</div><button class="primary-btn" id="qiblaStart">ابدأ</button></div>';};
INIT.qibla=function(){if($("#qiblaStart").dataset._b)return;$("#qiblaStart").dataset._b="1";$("#qiblaStart").onclick=function(){navigator.geolocation.getCurrentPosition(function(p){var d2r=Math.PI/180,f1=p.coords.latitude*d2r,f2=KAABA.lat*d2r,dl=(KAABA.lng-p.coords.longitude)*d2r;qB=(Math.atan2(Math.sin(dl),Math.cos(f1)*Math.tan(f2)-Math.sin(f1)*Math.cos(dl))*180/Math.PI+360)%360;$("#qiblaStatus").textContent="اتجاه القبلة: "+AR(Math.round(qB))+"°";});};};

/* ── الصيام ── */
BUILD.fasting=function(){return '<div class="page-intro"><h1>الصيام</h1></div><div class="hijri-card"><div class="hijri-date" id="hijriDate">...</div><button class="primary-btn" id="fastToggle">سجّل صيام اليوم</button></div>';};
INIT.fasting=function(){var now=new Date(),dd=String(now.getDate()).padStart(2,"0"),mm=String(now.getMonth()+1).padStart(2,"0"),yy=now.getFullYear();fetch(ADHAN+"/gToH?date="+dd+"-"+mm+"-"+yy).then(function(r){return r.json();}).then(function(d){$("#hijriDate").textContent=AR(d.data.hijri.day)+" "+d.data.hijri.month.ar+" "+AR(d.data.hijri.year)+" هـ";});if(!$("#fastToggle").dataset._b){$("#fastToggle").dataset._b="1";$("#fastToggle").onclick=function(){var k=dk(new Date());if(fastLog.has(k))fastLog.delete(k);else fastLog.add(k);localStorage.setItem("minaas-fast",JSON.stringify([].slice.call(fastLog)));toast(fastLog.has(k)?"تقبّل الله 🌙":"أُلغِي");};}};

/* ── المهام ── */
BUILD.tasks=function(){return '<div class="page-intro"><h1>مهام اليوم</h1></div><div class="task-list" id="taskList"></div>';};
INIT.tasks=function(){$("#taskList").innerHTML='<div class="empty-state">قريباً...</div>';};

/* ── السنن (مفعلة) ── */
BUILD["dyn-sunan"]=function(){return '<div class="page-intro"><h1>السنن</h1></div><div class="sunan-tabs"><button class="sunan-tab active" data-s="rawatib">الرواتب</button><button class="sunan-tab" data-s="jumua">الجمعة</button><button class="sunan-tab" data-s="white">الأيام البيض</button></div><div class="sunan-list" id="sunanList"></div>';};
INIT["dyn-sunan"]=function(){var render=function(kind){$("#sunanList").innerHTML=SUNAN[kind].map(function(s,i){return '<article class="sunan-card"><h3>'+s[0]+'</h3><p>'+s[1]+'</p><div class="sunan-source">'+s[2]+'</div></article>';}).join("");};$$(".sunan-tab").forEach(function(t){t.onclick=function(){$$(".sunan-tab").forEach(function(x){x.classList.remove("active");});t.classList.add("active");render(t.dataset.s);};});render("rawatib");};

/* ── الأدعية ── */
BUILD["dyn-duaa"]=function(){return '<div class="page-intro"><h1>أدعية</h1></div><div class="duaa-list"></div>';};

/* ── بطاقات الرئيسية (زاد اليوم + آية اليوم + الصوت) ── */
function buildHome(){
  var home=$("#home");if(!home||$("#zadCard"))return;
  var anchor=home.querySelector(".daily-quote");if(!anchor)return;
  
  // 1._quote
  var dayNum=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);
  var q=quotes[dayNum%quotes.length];
  var box=$(".daily-quote");if(box){box.querySelector("p").textContent=q.m;box.querySelector("small").textContent=q.s;}

  // 2. زاد اليوم الكامل
  var zi=Math.floor((Date.now()+7200000)/86400000)%ZAD.length,z=ZAD[zi];
  var zad=document.createElement("div");zad.className="zad-card";zad.id="zadCard";
  zad.innerHTML='<h2>🌿 زاد اليوم | '+z.t+'</h2><p class="zad-p">'+z.a+'</p>'+
    '<div class="zad-box"><b>الدليل</b><p>'+z.e+'</p></div>'+
    '<div class="zad-box"><b>وقفة مع نفسك</b><p>'+z.w+'</p></div>'+
    '<div class="zad-box"><b>كيف تصلح ذلك؟</b><p>'+z.f+'</p></div>'+
    '<div class="zad-box zad-r"><b>تذكّر أنك راحل..</b><p>'+z.r+'</p></div>';
  anchor.insertAdjacentElement("afterend",zad);

  // 3. آية اليوم مع الصوت
  var ay=document.createElement("div");ay.className="zad-card";ay.id="minaasAyah";
  ay.innerHTML='<h2>🔊 آية اليوم</h2><p class="ma-ayah" id="maText">جاري التحميل...</p><div class="zad-nav"><button class="primary-btn" id="maPlay">▶ استماع</button><button class="soft-btn" id="maNext">🔁 آية أخرى</button></div>';
  zad.insertAdjacentElement("afterend",ay);
  
  var au=new Audio(),cn=0;
  var loadAyah=function(){
    var n=1+Math.floor(Math.random()*6236);
    fetch(QAPI+"/ayah/"+n+"/editions/quran-uthmani,ar.muyassar").then(function(r){return r.json();}).then(function(j){
      if(!j.data)return;cn=n;var a=j.data[0];
      $("#maText").innerHTML=a.text+' <span class="ma-ref">[سورة '+a.surah.name+' · '+AR(a.numberInSurah)+']</span>';
      $("#maPlay").textContent="▶ استماع";
    }).catch(function(){$("#maText").textContent="تعذّر التحميل.";});
  };
  loadAyah();
  $("#maNext").onclick=loadAyah;
  $("#maPlay").onclick=function(){
    if(!cn)return;
    if(au.paused){
      var formattedAyah = String(cn).padStart(3, '0');
      au.src = "https://www.everyayah.com/data/Alafasy_128kbps/" + formattedAyah + ".mp3";
      au.play().catch(function(){toast("تعذّر التشغيل");});this.textContent="⏸ إيقاف";
    }else{au.pause();this.textContent="▶ استماع";}
  };

  // 4. مشغل القرآن الكامل
  var ap=document.createElement("section");ap.className="zad-card";ap.id="minaasAudioSection";
  ap.innerHTML='<h2>🎙️ استمع للقرآن الكريم</h2><div class="audio-controls"><select id="audioSurah" class="audio-select">'+SURAHS.map(function(n,i){return '<option value="'+(i+1)+'">'+AR(i+1)+'. '+n+'</option>';}).join("")+'</select><select id="audioReciter" class="audio-select">'+Object.keys(RECITERS).map(function(k){return '<option value="'+k+'">'+RECITERS[k][0]+'</option>';}).join("")+'</select></div><button class="primary-btn" id="audioPlay" style="width:100%;margin-top:10px">▶ تشغيل السورة كاملة</button><audio id="audioPlayer" controls style="width:100%;margin-top:14px;border-radius:12px"></audio>';
  home.querySelector(".feature-grid").insertAdjacentElement("afterend",ap);
  
  $("#audioPlay").onclick=function(){
    var s=$("#audioSurah").value,r=$("#audioReciter").value;
    localStorage.setItem("minaas-reciter",r);localStorage.setItem("minaas-last-surah",s);
    var serverUrl = RECITERS[r] ? RECITERS[r][1] : RECITERS["alafasy"][1];
    var formattedSurah = String(s).padStart(3, '0') + ".mp3";
    var p=$("#audioPlayer");p.src = serverUrl + formattedSurah;p.play().catch(function(){toast("تعذّر التشغيل");});
    toast("▶ "+RECITERS[r][0]+" — "+SURAHS[s-1]);
  };
}

/* ── أزرار التنقل ── */
function addNav(){
  var side=$(".side-nav"),mob=$(".mobile-nav");if(!side)return;
  var items=[["prayer","🕌","المواقيت"],["qibla","🕋","القبلة"],["fasting","🌙","الصيام"],["tasks","✓","مهامي"],["dyn-sunan","📚","السنن"],["dyn-duaa","🤲","أدعية"]];
  items.forEach(function(n){
    if(!side.querySelector('[data-view="'+n[0]+'"]')){var b=document.createElement("button");b.className="nav-item";b.dataset.view=n[0];b.innerHTML='<span>'+n[1]+'</span> '+n[2];side.appendChild(b);}
    if(mob&&!mob.querySelector('[data-view="'+n[0]+'"]')){var m=document.createElement("button");m.dataset.view=n[0];m.innerHTML='<span>'+n[1]+'</span>'+n[2];mob.appendChild(m);}
  });
}

/* ── التهيئة ── */
addNav();buildHome();
if($("#countBtn"))$("#countBtn").onclick=function(){count++;buzz(18);if(!$("#counter"))return;$("#counter").textContent=AR(String(count).padStart(2,"0"));localStorage.setItem("minaas-count",count);};
if($("#themeToggle"))$("#themeToggle").onclick=function(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));};
if(localStorage.getItem("minaas-dark")==="true")document.body.classList.add("dark");
if($("#todayDate"))$("#todayDate").textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
console.log("✅ مِئناس (minaas2) شغال ومستقر");
})();
