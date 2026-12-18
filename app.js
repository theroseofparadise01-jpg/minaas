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
function sendNotification(ti,bo){if(!("Notification"in window)||Notification.permission!=="granted")return;try{new Notification(ti,{body:bo,icon:"icon-192.png",vibrate:[200,100,200],tag:"minaas"});}catch(e){}}

var dhikrData={
 morning:[{id:"m1",text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},{id:"m2",text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ.",count:1},{id:"m3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ.",count:3},{id:"m4",text:"رَضِيتُ بِاللَّهِ رَبًّا.",count:3},{id:"m5",text:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ.",count:1},{id:"m6",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",count:3}],
 evening:[{id:"e1",text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ.",count:1},{id:"e2",text:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ.",count:3},{id:"e3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ.",count:3},{id:"e4",text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ.",count:7}],
 sleep:[{id:"sl1",text:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",count:1},{id:"sl2",text:"اللَّهُمَّ قِنِي عَذَابَكَ.",count:3}],
 study:[{id:"s1",text:"رَبِّ اشْرَحْ لِي صَدْرِي.",count:1},{id:"s2",text:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي.",count:1}],
 leaving:[{id:"l1",text:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ.",count:1},{id:"l2",text:"اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ.",count:1}],
 travel:[{id:"t1",text:"سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا.",count:1}],
 mosque:[{id:"mo1",text:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.",count:1},{id:"mo2",text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.",count:1}],
 food:[{id:"f1",text:"بِسْمِ اللَّهِ.",count:1},{id:"f2",text:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي.",count:1}],
 daily:[{id:"d1",text:"سُبْحَانَ اللَّهِ.",count:33},{id:"d2",text:"الْحَمْدُ لِلَّهِ.",count:33},{id:"d3",text:"اللَّهُ أَكْبَرُ.",count:34},{id:"d4",text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:10},{id:"d5",text:"أَسْتَغْفِرُ اللَّهَ.",count:100}]
};
var phrases=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","أَسْتَغْفِرُ اللَّهَ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"];
var count=Number(localStorage.getItem("minaas-count")||0),phraseIndex=0;
var favorites=JSON.parse(localStorage.getItem("minaas-favs")||"[]");
var currentKind="morning";
var RECITERS={alafasy:["مشاري العفاسي","ar.alafasy"],mahermuaiqly:["ماهر المعيقلي","ar.mahermuaiqly"],yasser:["ياسر الدوسري","ar.yasseraldossari"],haidan:["محمد اللحيدان","ar.mohammedalhaidan"],bukhatir:["صلاح بوخاطير","ar.salahbukhatir"],abdulbasit:["عبد الباسط","ar.abdulbasitmurattal"]};
var SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];
var LIBYA_CITIES={"طرابلس":[32.8872,13.1913],"بنغازي":[32.1167,20.0667],"مصراتة":[32.3754,15.0925],"الزاوية":[32.7522,12.7278],"سرت":[31.2089,16.5887],"سبها":[27.0377,14.4283]};
var SUNAN={rawatib:[["ركعتان قبل الفجر","خير من الدنيا","رواه مسلم"],["4 ركعات قبل الظهر","بنى الله له بيتًا","رواه الترمذي"]],jumua:[["الاغتسال","واجب","متفق عليه"],["قراءة الكهف","نور ما بين الجمعتين","صححه الألباني"]],white:[["صيام 13-15","كصيام الدهر","متفق عليه"]],eid:[["التكبير","سنة","—"],["التهنئة","تقبل الله","أثر"]],witr:[["الوتر","سنة مؤكدة","متفق عليه"]],duha:[["الضحى","صدقة","رواه مسلم"]],qiyam:[["قيام الليل","أفضل الصلاة","رواه مسلم"]]};
var DUAA=[["دعاء آدم","رَبَّنَا ظَلَمْنَا أَنفُسَنَا","الأعراف 23"],["دعاء موسى","رَبِّ اشْرَحْ لِي صَدْرِي","طه 25"],["دعاء يونس","لَّا إِلَٰهَ إِلَّا أَنتَ","الأنبياء 87"],["دعاء الحفظ","حَسْبُنَا اللَّهُ","آل عمران 173"]];
var ZAD=[{t:"محاسبة النفس",a:"اعترف بغلطك وبادر بإصلاحه.",e:"﴿وَالَّذِينَ جَاهَدُوا فِينَا﴾",w:"ما تؤجّل إصلاحه؟",f:"راجع نفسك كل يوم.",r:"لا تؤجّل التوبة."},{t:"الغيبة",a:"ذكرك شخصًا بما يكره غيبة.",e:"﴿وَلَا يَغْتَب﴾",w:"هل ترضى عنك؟",f:"اذكر الناس بالخير.",r:"لا تضيعي حسناتك."}];
var quotes=[{m:"القليل الدائم خيرٌ من الكثير.",s:"خذ لحظة للذكر."},{m:"﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾",s:"الرعد 28"}];
var BADGES=[["📖","أول قراءة",function(){return !!localStorage.getItem("minaas-bm");}],["📿","33 تسبيحة",function(){return count>=33;}],["💯","100 تسبيحة",function(){return count>=100;}]];

var surahs=[],curSurah=0,curAyah=0,tafsirMap={},prayerTimings=null,fastLog=new Set(JSON.parse(localStorage.getItem("minaas-fast")||"[]"));
var qBearing=0,actx=null,osc=null,gn=null,pn=null,qSound=true,built={};

function makeSection(id){var s=document.createElement("section");s.className="view";s.id=id;var a=document.getElementById("favorites");if(a)a.parentNode.insertBefore(s,a);else document.querySelector(".main").appendChild(s);return s;}
var BUILD={},INIT={};
function setView(name){var sec=document.getElementById(name);if(!sec&&BUILD[name])sec=makeSection(name);if(!sec)return;if(BUILD[name]&&!built[name]){sec.innerHTML=BUILD[name]();built[name]=true;}$$(".view").forEach(function(v){v.classList.toggle("active",v.id===name);});$$("[data-view]").forEach(function(b){b.classList.toggle("active",b.dataset.view===name);});window.scrollTo({top:0,behavior:"instant"});if(INIT[name])INIT[name]();}
document.addEventListener("click",function(e){var b=e.target.closest("[data-view]");if(b)setView(b.dataset.view);});

BUILD.adhkar=function(){return '<div class="page-intro"><h1>الأذكار</h1></div><div class="adhkar-tabs">'+[["morning","☀️ الصباح"],["evening","🌙 المساء"],["daily","✨ يومية"],["study","📚 الدراسة"],["leaving","🚪 الخروج"],["sleep","😴 النوم"]].map(function(t,i){return '<button class="adhkar-tab '+(i===0?"active":"")+'" data-kind="'+t[0]+'">'+t[1]+'</button>';}).join("")+'</div><div class="adhkar-list" id="adhkarList"></div>';};
INIT.adhkar=function(){$$(".adhkar-tab").forEach(function(tab){tab.onclick=function(){$$(".adhkar-tab").forEach(function(t){t.classList.remove("active");});tab.classList.add("active");currentKind=tab.dataset.kind;renderAdhkar();};});renderAdhkar();};
function renderAdhkar(){var list=$("#adhkarList");if(!list)return;list.innerHTML=(dhikrData[currentKind]||[]).map(function(d,i){return '<article class="adhkar-card"><div class="adhkar-text">'+d.text+'</div><div class="adhkar-actions"><button class="adhkar-btn count-btn" data-max="'+d.count+'"><span class="count-display">٠</span> / '+AR(d.count)+'</button></div></article>';}).join("");$$(".count-btn").forEach(function(btn){var cur=0,max=parseInt(btn.dataset.max),disp=btn.querySelector(".count-display");btn.onclick=function(){if(cur>=max)return;cur++;disp.textContent=AR(cur);buzz(15);if(cur===max){btn.style.background="#1c594c";btn.style.color="#fff";showToast("✓ أتممت");}};});}

BUILD.favorites=function(){return '<div class="page-intro"><h1>محفوظاتي</h1></div><div class="dhikr-list" id="favoriteList"></div>';};
INIT.favorites=function(){var all=[];Object.keys(dhikrData).forEach(function(k){all=all.concat(dhikrData[k]);});var items=all.filter(function(d){return favorites.indexOf(d.id)!==-1;});$("#favoriteList").innerHTML=items.length?items.map(function(d){return '<article class="dhikr-card"><div class="dhikr-text">'+d.text+'</div></article>';}).join(""):'<div class="empty-state">لم تحفظي أي ذكر.</div>';};

BUILD.quran=function(){return '<div class="page-intro"><h1>القرآن الكريم</h1></div><div id="qMain"><input type="text" id="qSearch" placeholder="🔍 ابحث..."><div class="surah-grid" id="qList">جاري التحميل...</div></div><div id="qReader" hidden><div class="reader-bar"><button class="soft-btn" id="qBack">→ رجوع</button><strong id="qTitle"></strong></div><article class="dhikr-card mushaf"><div id="qText"></div></article></div>';};
INIT.quran=function(){if($("#qBack")&&!$("#qBack").dataset._b){$("#qBack").dataset._b="1";$("#qBack").onclick=function(){$("#qReader").hidden=true;$("#qMain").hidden=false;};$("#qSearch").addEventListener("input",function(e){var q=e.target.value.trim();drawList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1;}));});}if(surahs.length){drawList(surahs);return;}fetch(QAPI+"/surah?t="+Date.now()).then(function(r){return r.json();}).then(function(j){surahs=j.data;drawList(surahs);}).catch(function(){$("#qList").innerHTML='<div class="empty-state">تعذّر التحميل.</div>';});};
function drawList(list){$("#qList").innerHTML=list.map(function(s){return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span></button>';}).join("");$$(".surah-chip").forEach(function(b){b.onclick=function(){openSurah(+b.dataset.n);};});}
function openSurah(n){curSurah=n;var s=surahs.find(function(x){return x.number===n;});$("#qMain").hidden=true;$("#qReader").hidden=false;$("#qTitle").textContent=s.name;$("#qText").innerHTML='<div class="empty-state">جاري التحميل...</div>';fetch(QAPI+"/surah/"+n+"/quran-uthmani?t="+Date.now()).then(function(r){return r.json();}).then(function(j){$("#qText").innerHTML=j.data.ayahs.map(function(a){return '<span class="ayah">'+a.text+'</span> ';}).join("");}).catch(function(){$("#qText").innerHTML='<div class="empty-state">فشل التحميل.</div>';});}

BUILD.prayer=function(){return '<div class="page-intro"><h1>المواقيت</h1></div><div class="prayer-card"><select id="citySel" class="adhan-select">'+Object.keys(LIBYA_CITIES).map(function(c){return '<option value="'+c+'">'+c+'</option>';}).join("")+'</select><div class="ptable" id="ptable"></div><div class="ptcount" id="ptCount">—</div></div>';};
INIT.prayer=function(){if($("#citySel").dataset._b)return;$("#citySel").dataset._b="1";$("#citySel").onchange=function(){loadPrayer(LIBYA_CITIES[this.value][0],LIBYA_CITIES[this.value][1],this.value);};loadPrayer(LIBYA_CITIES[$("#citySel").value][0],LIBYA_CITIES[$("#citySel").value][1],$("#citySel").value);};
function loadPrayer(lat,lng,city){var d=new Date();var dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();fetch(ADHAN_API+"/timings/"+dd+"-"+mm+"-"+yy+"?latitude="+lat+"&longitude="+lng+&method=5&_t="+Date.now()).then(function(r){return r.json();}).then(function(j){prayerTimings=j.data.timings;renderPrayer();}).catch(function(){$("#ptable").innerHTML='<div class="empty-state">تعذّر</div>';});}
function renderPrayer(){var names={Fajr:"الفجر",Dhuhr:"الظهر",Asr:"العصر",Maghrib:"المغرب",Isha:"العشاء"};var now=new Date(),cur=now.getHours()*60+now.getMinutes();var toM=function(t){var p=t.split(":");return +p[0]*60+ +p[1];};var nextP=null,minD=Infinity;Object.keys(names).forEach(function(k){var df=toM(prayerTimings[k])-cur;if(df>=0&&df<minD){minD=df;nextP=k;}});$("#ptable").innerHTML=Object.keys(names).map(function(k){return '<div class="ptrow '+(k===nextP?"active":"")+'"><span>'+names[k]+'</span><b>'+AR(prayerTimings[k].slice(0,5))+'</b></div>';}).join("");}

BUILD.qibla=function(){return '<div class="page-intro"><h1>القبلة</h1></div><div class="qibla-stage"><div class="qibla-dial"><div class="qibla-center">🕋</div></div><div class="qibla-status" id="qiblaStatus">اضغط ابدأ</div><div class="qibla-actions"><button class="primary-btn" id="qiblaStart">ابدأ</button></div></div>';};
INIT.qibla=function(){if($("#qiblaStart").dataset._b)return;$("#qiblaStart").dataset._b="1";$("#qiblaStart").onclick=function(){navigator.geolocation.getCurrentPosition(function(p){var d2r=Math.PI/180,f1=p.coords.latitude*d2r,f2=KAABA.lat*d2r,dl=(KAABA.lng-p.coords.longitude)*d2r;qBearing=(Math.atan2(Math.sin(dl),Math.cos(f1)*Math.tan(f2)-Math.sin(f1)*Math.cos(dl))*180/Math.PI+360)%360;$("#qiblaStatus").textContent="اتجاه القبلة: "+AR(Math.round(qBearing))+"°";},function(){showToast("يجب السماح بالموقع");});};};

BUILD.fasting=function(){return '<div class="page-intro"><h1>الصيام</h1></div><div class="hijri-card"><div class="hijri-date" id="hijriDate">...</div><button class="primary-btn" id="fastToggle">سجّل صيام اليوم</button></div>';};
INIT.fasting=function(){var now=new Date(),dd=String(now.getDate()).padStart(2,"0"),mm=String(now.getMonth()+1).padStart(2,"0"),yy=now.getFullYear();fetch(ADHAN_API+"/gToH?date="+dd+"-"+mm+"-"+yy+"&_t="+Date.now()).then(function(r){return r.json();}).then(function(d){var h=d.data.hijri;$("#hijriDate").textContent=AR(h.day)+" "+h.month.ar+" "+AR(h.year)+" هـ";}).catch(function(){$("#hijriDate").textContent="تعذّر";});if(!$("#fastToggle").dataset._b){$("#fastToggle").dataset._b="1";$("#fastToggle").onclick=function(){var k=dateKey(new Date());if(fastLog.has(k))fastLog.delete(k);else fastLog.add(k);localStorage.setItem("minaas-fast",JSON.stringify([].slice.call(fastLog)));showToast(fastLog.has(k)?"تقبّل الله 🌙":"أُلغِي");};}};

var DEFAULT_TASKS=["قراءة القرآن","أذكار الصباح","أذكار المساء","33 تسبيحة"];
function getTasks(){var today=dateKey(new Date());var tasks=JSON.parse(localStorage.getItem("minaas-tasks")||"{}");if(!tasks[today]){tasks[today]=DEFAULT_TASKS.map(function(t){return {text:t,done:false};});localStorage.setItem("minaas-tasks",JSON.stringify(tasks));}return {tasks:tasks,today:today};}
BUILD.tasks=function(){return '<div class="page-intro"><h1>مهام اليوم</h1></div><div class="task-list" id="taskList"></div>';};
INIT.tasks=function(){var data=getTasks(),list=data.tasks[data.today];$("#taskList").innerHTML=list.map(function(t,i){return '<div class="task-item '+(t.done?"done":"")+'" data-i="'+i+'"><span class="task-check">'+(t.done?"✓":"")+'</span><span class="task-text">'+t.text+'</span></div>';}).join("");$$(".task-item").forEach(function(el){el.onclick=function(){var i=+el.dataset.i;list[i].done=!list[i].done;data.tasks[data.today]=list;localStorage.setItem("minaas-tasks",JSON.stringify(data.tasks));INIT.tasks();};});};

BUILD["dyn-sunan"]=function(){return '<div class="page-intro"><h1>السنن</h1></div><div class="sunan-tabs"><button class="sunan-tab active" data-s="rawatib">الرواتب</button><button class="sunan-tab" data-s="jumua">الجمعة</button><button class="sunan-tab" data-s="white">الأيام البيض</button></div><div class="sunan-list" id="sunanList"></div>';};
INIT["dyn-sunan"]=function(){var render=function(kind){$("#sunanList").innerHTML=SUNAN[kind].map(function(s,i){return '<article class="sunan-card"><h3>'+s[0]+'</h3><p>'+s[1]+'</p><div class="sunan-source">'+s[2]+'</div></article>';}).join("");};$$(".sunan-tab").forEach(function(t){t.onclick=function(){$$(".sunan-tab").forEach(function(x){x.classList.remove("active");});t.classList.add("active");render(t.dataset.s);};});render("rawatib");};

BUILD["dyn-duaa"]=function(){return '<div class="page-intro"><h1>أدعية</h1></div><div class="duaa-list">'+DUAA.map(function(d,i){return '<article class="duaa-card"><h3>'+d[0]+'</h3><p class="duaa-text">'+d[1]+'</p><div class="duaa-source">'+d[2]+'</div></article>';}).join("")+'</div>';};
INIT["dyn-duaa"]=function(){};

BUILD["badges-page"]=function(){var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");return '<div class="page-intro"><h1>🏆 إنجازاتي</h1></div><div class="badges-grid">'+BADGES.map(function(b){var got=b[2]();return '<div class="badge-card '+(got?"earned":"locked")+'"><div class="badge-icon">'+b[0]+'</div><h3>'+b[1]+'</h3></div>';}).join("")+'</div>';};
INIT["badges-page"]=function(){};

function checkBadges(){var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");BADGES.forEach(function(b){if(earned.indexOf(b[1])===-1&&b[2]()){earned.push(b[1]);localStorage.setItem("minaas-badges",JSON.stringify(earned));showToast("🎉 "+b[1]);}});}

function updateCounter(){if(!$("#counter"))return;$("#counter").textContent=AR(String(count).padStart(2,"0"));$("#tasbihPhrase").textContent=phrases[phraseIndex];localStorage.setItem("minaas-count",count);}
function toggleTheme(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));}

function addNavButtons(){var side=$(".side-nav"),mob=$(".mobile-nav");if(!side)return;[["prayer","🕌","المواقيت"],["qibla","🕋","القبلة"],["fasting","🌙","الصيام"],["tasks","✓","مهامي"],["dyn-sunan","📚","السنن"],["dyn-duaa","🤲","أدعية"],["badges-page","🏆","إنجازاتي"]].forEach(function(n){if(!side.querySelector('[data-view="'+n[0]+'"]')){var b=document.createElement("button");b.className="nav-item";b.dataset.view=n[0];b.innerHTML='<span>'+n[1]+'</span> '+n[2];side.appendChild(b);}if(mob&&!mob.querySelector('[data-view="'+n[0]+'"]')){var m=document.createElement("button");m.dataset.view=n[0];m.innerHTML='<span>'+n[1]+'</span>'+n[2];mob.appendChild(m);}});}

addNavButtons();updateCounter();
if($("#countBtn"))$("#countBtn").onclick=function(){count++;buzz(18);updateCounter();if(count%33===0)showToast("تقبّل الله 🌿");checkBadges();};
if($("#resetCount"))$("#resetCount").onclick=function(){count=0;updateCounter();};
if($("#nextPhrase"))$("#nextPhrase").onclick=function(){phraseIndex=(phraseIndex+1)%phrases.length;updateCounter();};
if($("#themeToggle"))$("#themeToggle").onclick=toggleTheme;
if($("#themeTop"))$("#themeTop").onclick=toggleTheme;
if(localStorage.getItem("minaas-dark")==="true")document.body.classList.add("dark");
if($("#todayDate"))$("#todayDate").textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
console.log("✅ مِئناس شغال");
})();
/* ═══ سنن الجمعة + دعاء الجمعة + دعاء يومي ═══ */
(function(){
"use strict";
var $=function(s){return document.querySelector(s);};
var $$=function(s){return document.querySelectorAll(s);};
var AR=function(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d];});};

/* ── 1) سنن الجمعة الكاملة (متفق عليها) ── */
var JUMUA_SUNAN=[
 ["الاغتسال","«غسل يوم الجمعة واجب على كل محتلم»","متفق عليه — البخاري ومسلم"],
 ["التنظف والتطيب","«من اغتسل يوم الجمعة ومسّ من طيب أهله إن كان عنده»","رواه أبو داود"],
 ["لبس أحسن الثياب","«ما على أحدكم لو اشترى ثوبين ليوم الجمعة»","رواه أبو داود"],
 ["السواك","من سنن التنظيف يوم الجمعة","متفق عليه"],
 ["التبكير إلى المسجد","«من اغتسل ثم بكّر فابتكر ومشى ولم يركب ودنا من الإمام فاستمع ولم يلغُ كان له بكل خطوة عمل سنة»","رواه الترمذي وصححه الألباني"],
 ["قراءة سورة الكهف","«من قرأ سورة الكهف في يوم الجمعة أضاء له من النور ما بين الجمعتين»","رواه الحاكم وصححه الألباني"],
 ["الإكثار من الصلاة على النبي ﷺ","«أكثروا عليّ من الصلاة يوم الجمعة»","رواه أبو داود"],
 ["تحري ساعة الإجابة","«فيها ساعة لا يوافقها عبد مسلم يسأل الله شيئًا إلا أعطاه»","متفق عليه"],
 ["الإنصات للخطبة","«إذا قلت لصاحبك أنصت يوم الجمعة والإمام يخطب فقد لغوت»","متفق عليه"],
 ["صلاة ركعتين بعد الجمعة","«كان النبي ﷺ يصلي بعد الجمعة ركعتين»","متفق عليه"],
 ["قراءة سورة السجدة في الفجر","كان يقرأ في فجر الجمعة السجدة والإنسان","رواه البخاري ومسلم"],
 ["قراءة سورة الجمعة في الفجر","السنة في الركعة الثانية","رواه البخاري ومسلم"]
];

/* ── 2) أدعية الجمعة (واحد لكل جمعة) ── */
var FRIDAY_DUAA=[
 "اللهم اجعل هذا اليوم يوم خير وبركة، واكتب لي فيه رضاك والجنة.",
 "اللهم إني أسألك في يوم الجمعة أن تفتح لي أبواب رحمتك، وتغلق عني أبواب النار.",
 "اللهم اجعل قلوبنا عامرة بذكرك، وألسنتنا رطبة بشكرك.",
 "اللهم اجعلنا من عتقاء هذا اليوم من النار.",
 "اللهم ارزقنا توبة نصوحًا قبل الموت، وشهادة عند الموت.",
 "اللهم اجعل آخر كلامنا من الدنيا لا إله إلا الله.",
 "اللهم إنا نسألك الجنة وما قرّب إليها من قول أو عمل.",
 "اللهم أصلح قلوبنا وأعمالنا، واغفر لنا ولوالدينا وللمسلمين.",
 "اللهم اجعلنا من الذين يستمعون القول فيتبعون أحسنه.",
 "اللهم بارك لنا في أيامنا، واجعل كل يوم خيرًا من سابقه.",
 "اللهم إنا نعوذ بك من زوال نعمتك، وتحوّل عافيتك، وفجاءة نقمتك.",
 "اللهم اجعلنا ممن يُنادَون يوم القيامة: ادخلوا الجنة بسلام آمنين.",
 "اللهم ارحم موتانا وموتى المسلمين، واغفر لهم وارحمهم.",
 "اللهم اهدنا واهدِ بنا، واجعلنا سببًا لمن اهتدى.",
 "اللهم إنا نسألك حبك، وحب من يحبّك، وحب عمل يقرّبنا إلى حبك.",
 "اللهم اجعل القرآن ربيع قلوبنا، ونور صدورنا، وجلاء أحزاننا.",
 "اللهم تقبّل منا صيامنا وقيامنا وركوعنا وسجودنا.",
 "اللهم اجعلنا من أهل القرآن الذين هم أهلك وخاصتك.",
 "اللهم إنا نسألك العفو والعافية في الدنيا والآخرة.",
 "اللهم اجعل آخرتنا خيرًا من دنيانا، واجعل يومنا هذا خير يوم مرّ علينا."
];

/* ── 3) أدعية يومية (واحد لكل يوم) ── */
var DAILY_DUAA=[
 "اللهم إني أسألك علمًا نافعًا، ورزقًا طيبًا، وعملًا متقبّلًا.",
 "اللهم اجعلني مِمّن يستمعون القول فيتّبعون أحسنه.",
 "اللهم بارك لي في ما أعطيتني، وقِني شر ما قضيت.",
 "اللهم إني أعوذ بك من الهم والحزن، والعجز والكسل.",
 "اللهم اجعلني من التوابين، واجعلني من المتطهرين.",
 "اللهم اجعل في قلبي نورًا، وفي بصري نورًا، وفي سمعي نورًا.",
 "اللهم إني أسألك الهدى والتقى والعفاف والغنى.",
 "اللهم اجعلني شاكرًا لنعمك، ذاكرك في كل حين.",
 "اللهم إني أعوذ بك من شر نفسي، ومن شر كل دابة أنت آخذ بناصيتها.",
 "اللهم اجعلني من عبادك الصالحين.",
 "اللهم اغفر لي ذنبي كلّه، دقّه وجلّه، وأوله وآخره.",
 "اللهم اجعلني من الذين يُحبّون فيك، ويُعطون فيك، ويمنعون فيك.",
 "اللهم إني أسألك رضاك والجنة، وأعوذ بك من سخطك والنار.",
 "اللهم اجعلني ممّن إذا أحسن استبشر، وإذا أساء استغفر.",
 "اللهم اجعلني من أهل الذِّكر، وأهل الشكر، وأهل الصبر.",
 "اللهم إني أعوذ بك من قلب لا يخشع، ودعاء لا يُسمع.",
 "اللهم اجعلني من الذين يستمعون القول فيتّبعون أحسنه.",
 "اللهم اجعلني من عبادك الذين لا خوف عليهم ولا هم يحزنون.",
 "اللهم اجعلني من أهل الجنة، واجعل الجنة مستقرّي ومقري.",
 "اللهم اجعلني من الذين يُنادَون: يا أيّتها النفس المطمئنّة، ارجعي إلى ربّك راضية مرضيّة.",
 "اللهم إني أسألك خير هذا اليوم: فتحه، ونصره، ونوره، وبركته، وهداه.",
 "اللهم اجعلني من الذين تتلقّاهم الملائكة بالبشرى.",
 "اللهم اجعلني من أهل التقوى وأهل المغفرة.",
 "اللهم اجعلني من الذين يُعطَون كتابهم بيمينهم.",
 "اللهم اجعلني من الذين يدخلون الجنة من باب الريّان.",
 "اللهم اجعلني من الذين يُقال لهم: ادخلوا الجنة بما كنتم تعملون.",
 "اللهم اجعلني من الذين يُنادَون: هذه الجنة أورثتموها بما كنتم تعملون.",
 "اللهم اجعلني من الذين يُقال لهم: سلام عليكم طبتم فادخلوها خالدين.",
 "اللهم اجعلني من الذين يُنادَون: أن ادخلوا الجنة أنتم وأزواجكم تُحبرون.",
 "اللهم اجعلني من الذين يُقال لهم: كلوا واشربوا هنيئًا بما أسلفتم في الأيام الخالية.",
 "اللهم اجعلني من الذين يُنادَون: يا عبادي لا خوف عليكم اليوم ولا أنتم تحزنون."
];

/* ── 4) بناء صفحة سنن الجمعة ── */
function buildJumuaPage(){
 var main=document.querySelector(".main");
 if(!main||document.getElementById("jumuaSection"))return;
 var sec=document.createElement("section");
 sec.className="view";
 sec.id="jumuaSection";
 sec.innerHTML='<div class="page-intro"><span class="eyebrow">يوم مبارك</span><h1>🕌 سنن يوم الجمعة</h1><p>اثنتا عشرة سنة متفق عليها ومأثورة عن النبي ﷺ.</p></div><div class="jumua-list" id="jumuaList"></div>';
 main.appendChild(sec);
 $("#jumuaList").innerHTML=JUMUA_SUNAN.map(function(s,i){
  return '<article class="sunan-card"><div class="sunan-head"><span class="sunan-num">'+AR(i+1)+'</span><h3>'+s[0]+'</h3></div><p class="sunan-text">'+s[1]+'</p><div class="sunan-source">📚 '+s[2]+'</div></article>';
 }).join("");
}

/* ── 5) دعاء الجمعة (يتغير كل جمعة) ── */
function setFridayDuaa(){
 var today=new Date();
 if(today.getDay()!==5 && today.getDay()!==6)return;
 var weekNum=Math.floor((today-new Date(today.getFullYear(),0,1))/604800000);
 var dua=FRIDAY_DUAA[weekNum%FRIDAY_DUAA.length];
 var home=$("#home");
 if(!home)return;
 var old=document.getElementById("fridayDuaaCard");
 if(old)old.remove();
 var card=document.createElement("div");
 card.className="zad-card friday-card";
 card.id="fridayDuaaCard";
 card.innerHTML='<h2>🌸 دعاء الجمعة</h2><p class="friday-duaa-text">'+dua+'</p><small style="color:var(--muted);font-size:12px">دعاء يتجدد كل جمعة — شاركه مع من تحب 🤍</small>';
 var target=home.querySelector(".daily-quote")||home.querySelector("#zadCard")||home.querySelector(".page-intro")||home.firstElementChild;
 if(target)target.insertAdjacentElement("afterend",card);
 else home.insertBefore(card,home.firstChild);
}

/* ── 6) دعاء يومي في الصفحة الرئيسية ── */
function setDailyDuaa(){
 var today=new Date();
 var dayNum=Math.floor((today-new Date(today.getFullYear(),0,0))/86400000);
 var dua=DAILY_DUAA[dayNum%DAILY_DUAA.length];
 var home=$("#home");
 if(!home)return;
 var old=document.getElementById("dailyDuaaCard");
 if(old)old.remove();
 var card=document.createElement("div");
 card.className="zad-card daily-duaa-card";
 card.id="dailyDuaaCard";
 card.innerHTML='<h2>🤲 دعاء اليوم</h2><p class="daily-duaa-text">'+dua+'</p><small style="color:var(--muted);font-size:12px">دعاء يتجدد كل يوم — شاركه مع من تحب 🤍</small>';
 var target=home.querySelector("#zadCard")||home.querySelector(".daily-quote")||home.querySelector(".page-intro")||home.firstElementChild;
 if(target)target.insertAdjacentElement("afterend",card);
 else home.insertBefore(card,home.firstChild);
}

/* ── 7) إضافة الأزرار للقائمة ── */
function addJumuaButton(){
 var side=$(".side-nav"),mob=$(".mobile-nav");
 if(!side||document.querySelector('[data-view="jumua"]'))return;
 var b=document.createElement("button");
 b.className="nav-item";
 b.dataset.view="jumua";
 b.innerHTML='<span>🕌</span> سنن الجمعة';
 side.appendChild(b);
 if(mob){var m=document.createElement("button");m.dataset.view="jumua";m.innerHTML='<span>🕌</span>الجمعة';mob.appendChild(m);}
 b.onclick=function(){buildJumuaPage();setView("jumua");};
}

/* ── تشغيل ── */
function init(){
 addJumuaButton();
 setFridayDuaa();
 setDailyDuaa();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();

/* ═══ تحديث Service Worker تلقائياً ═══ */
if('serviceWorker' in navigator){
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('./sw.js').then(function(reg){
      reg.addEventListener('updatefound', function(){
        var newWorker=reg.installing;
        newWorker.addEventListener('statechange', function(){
          if(newWorker.state==='installed' && navigator.serviceWorker.controller){
            if(confirm('يوجد تحديث جديد للموقع. هل تريد التحديث الآن؟')){
              newWorker.postMessage('SKIP_WAITING');
              window.location.reload();
            }
          }
        });
      });
    }).catch(function(e){
      console.log('SW registration failed:', e);
    });
  });
}
 /* ═══ آية اليوم + استمع للقرآن + زاد اليوم ═══ */
function addHomePageFeatures(){
  var home=$("#home");
  if(!home) return;

  /* ── 1) آية اليوم ── */
  if(!document.getElementById("dailyAyahCard")){
    var ayahCard=document.createElement("div");
    ayahCard.id="dailyAyahCard";
    ayahCard.className="zad-card ayah-card";
    ayahCard.innerHTML='<h2>🎧 آية اليوم</h2><div class="ayah-text" id="dailyAyahText">جاري التحميل...</div><div class="ayah-source" id="dailyAyahSource"></div><div class="ayah-actions"><button class="primary-btn" id="playAyahBtn">▶ استماع</button><button class="soft-btn" id="nextAyahBtn">🔄 آية أخرى</button></div><audio id="ayahAudio" controls hidden></audio>';
    home.appendChild(ayahCard);
    loadDailyAyah();
    $("#nextAyahBtn").onclick=loadDailyAyah;
    $("#playAyahBtn").onclick=playDailyAyah;
  }

  /* ── 2) استمع للقرآن الكريم ── */
  if(!document.getElementById("listenQuranCard")){
    var listenCard=document.createElement("div");
    listenCard.id="listenQuranCard";
    listenCard.className="zad-card listen-card";
    listenCard.innerHTML='<h2>🎙 استمع للقرآن الكريم</h2><p class="listen-sub">كل السور الـ ١١٤ بأصوات قرّاء متعددين</p><select id="listenSurah" class="adhan-select"></select><select id="listenReciter" class="adhan-select"></select><button class="primary-btn" id="playSurahBtn">▶ تشغيل السورة كاملة</button><audio id="surahAudio" controls style="width:100%;margin-top:10px"></audio>';
    home.appendChild(listenCard);
    populateListenSelects();
    $("#playSurahBtn").onclick=playFullSurah;
  }

  /* ── 3) زاد اليوم ── */
  if(!document.getElementById("zadCard")){
    var zadCard=document.createElement("div");
    zadCard.id="zadCard";
    zadCard.className="zad-card";
    var today=new Date();
    var dayNum=Math.floor((today-new Date(today.getFullYear(),0,0))/86400000);
    var zad=ZAD[dayNum%ZAD.length];
    zadCard.innerHTML='<h2>🌿 زاد اليوم | '+zad.t+'</h2><p class="zad-intro">'+zad.a+'</p>'+
      '<div class="zad-item"><strong>الدليل</strong><span>'+zad.e+'</span></div>'+
      '<div class="zad-item"><strong>وقفة مع نفسك</strong><span>'+zad.w+'</span></div>'+
      '<div class="zad-item"><strong>كيف تصلح ذلك؟</strong><span>'+zad.f+'</span></div>'+
      '<div class="zad-item"><strong>تذكّر أنك راحل..</strong><span>'+zad.r+'</span></div>';
    var quoteAnchor=home.querySelector(".daily-quote");
    if(quoteAnchor)quoteAnchor.insertAdjacentElement("afterend",zadCard);
    else home.appendChild(zadCard);
  }
}

/* ── دوال آية اليوم ── */
var currentAyahData=null;
function loadDailyAyah(){
  var today=new Date();
  var dayNum=Math.floor((today-new Date(today.getFullYear(),0,0))/86400000);
  // رقم آية ثابت لكل يوم (من أصل 6236 آية)
  var ayahNumber=(dayNum*47)%6236+1;
  fetch(QAPI+"/ayah/"+ayahNumber+"/quran-uthmani").then(function(r){return r.json();})
  .then(function(j){
    currentAyahData=j.data;
    $("#dailyAyahText").innerHTML='"'+j.data.text+'"';
    $("#dailyAyahSource").textContent='سورة '+j.data.surah.name+' | الآية '+j.data.numberInSurah;
  }).catch(function(){$("#dailyAyahText").textContent='تعذّر التحميل';});
}
function playDailyAyah(){
  if(!currentAyahData) return;
  var reciterId=$("#listenReciter") ? $("#listenReciter").value : "ar.alafasy";
  var audioUrl="https://cdn.islamic.network/quran/audio/128/"+reciterId+"/"+currentAyahData.number+".mp3";
  var audio=$("#ayahAudio");
  audio.src=audioUrl;
  audio.hidden=false;
  audio.play();
}

/* ── دوال استمع للقرآن ── */
function populateListenSelects(){
  var surahSel=$("#listenSurah");
  var recSel=$("#listenReciter");
  // املأ السور من المتغير SURAHS
  surahSel.innerHTML=SURAHS.map(function(s,i){return '<option value="'+(i+1)+'">'+AR(i+1)+'. '+s+'</option>';}).join("");
  // املأ القراء من RECITERS
  recSel.innerHTML=Object.keys(RECITERS).map(function(k){return '<option value="'+RECITERS[k][1]+'">'+RECITERS[k][0]+'</option>';}).join("");
}
function playFullSurah(){
  var surahNum=$("#listenSurah").value;
  var reciterId=$("#listenReciter").value;
  var audio=$("#surahAudio");
  // رابط السورة كاملة من cdn.islamic.network
  audio.src="https://cdn.islamic.network/quran/audio-surah/128/"+reciterId+"/"+surahNum+".mp3";
  audio.hidden=false;
  audio.play();
}

/* ── تشغيل الميزات ── */
addHomePageFeatures();
})();
