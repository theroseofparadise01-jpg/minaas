/* ═══ مِئناس — الملف الكامل النهائي (minaas2 - مستقر) ═══ */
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
function notify(ti,bo){if(!("Notification"in window)||Notification.permission!=="granted")return;try{new Notification(ti,{body:bo,icon:"icon-192.png",vibrate:[200,100,200],tag:"minaas"});}catch(e){}}

/* ── البيانات ── */
var dhikrData={
 morning:[{id:"m1",text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},{id:"m2",text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ.",count:1},{id:"m3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",count:3},{id:"m4",text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.",count:3},{id:"m5",text:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",count:1},{id:"m6",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",count:100}],
 evening:[{id:"e1",text:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},{id:"e2",text:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.",count:3},{id:"e3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",count:3},{id:"e4",text:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.",count:7}],
 study:[{id:"s1",text:"رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي.",count:1},{id:"s2",text:"اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي، وَعَلِّمْنِي مَا يَنْفَعُنِي، وَزِدْنِي عِلْمًا.",count:1},{id:"s3",text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا.",count:1}],
 leaving:[{id:"l1",text:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:1},{id:"l2",text:"اللَّهُمَّ إِنِّي أَعُوذُ بِكَ أَنْ أَضِلَّ أَوْ أُضَلَّ، أَوْ أَزِلَّ أَوْ أُزَلَّ، أَوْ أَظْلِمَ أَوْ أُظْلَمَ، أَوْ أَجْهَلَ أَوْ يُجْهَلَ عَلَيَّ.",count:1}],
 mosque:[{id:"mo1",text:"بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا.",count:1},{id:"mo2",text:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.",count:1},{id:"mo3",text:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ.",count:1}],
 sleep:[{id:"sl1",text:"بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.",count:1},{id:"sl2",text:"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.",count:3},{id:"sl3",text:"آيَةُ الْكُرْسِيِّ.",count:1}],
 jumua:[{id:"j1",text:"اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.",count:10},{id:"j2",text:"قراءة سورة الكهف — نورٌ ما بين الجمعتين.",count:1},{id:"j3",text:"أَسْتَغْفِرُ اللَّهَ.",count:100}],
 daily:[{id:"d1",text:"سُبْحَانَ اللَّهِ.",count:33},{id:"d2",text:"الْحَمْدُ لِلَّهِ.",count:33},{id:"d3",text:"اللَّهُ أَكْبَرُ.",count:34},{id:"d4",text:"لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.",count:10},{id:"d5",text:"أَسْتَغْفِرُ اللَّهَ.",count:100}]
};
var phrases=["سُبْحَانَ اللَّهِ","الْحَمْدُ لِلَّهِ","اللَّهُ أَكْبَرُ","أَسْتَغْفِرُ اللَّهَ","لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ"];
var count=Number(localStorage.getItem("minaas-count")||0),pi=0;
var favs=JSON.parse(localStorage.getItem("minaas-favs")||"[]");
var kind="morning";

/* ── القراء: روابط mp3quran المباشرة (تشتغل 100%) ── */
var RECITERS={
 alafasy:["مشاري العفاسي","https://server8.mp3quran.net/afs/","Alafasy_128kbps"],
 mahermuaiqly:["ماهر المعيقلي","https://server12.mp3quran.net/maher/","MaherAlMuaiqly_128kbps"],
 yasser:["ياسر الدوسري","https://server11.mp3quran.net/yasser/","Yasser_Ad-Dussary_128kbps"],
 haidan:["محمد اللحيدان","https://server16.mp3quran.net/haidan/","Hani_Rifai_192kbps"]
};

var SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];

var CITIES={"طرابلس":[32.8872,13.1913],"بنغازي":[32.1167,20.0667],"مصراتة":[32.3754,15.0925],"الزاوية":[32.7522,12.7278],"سرت":[31.2089,16.5887],"سبها":[27.0377,14.4283]};

var SUNAN={
 rawatib:[["ركعتان قبل الفجر","خيرٌ من الدنيا وما فيها","رواه مسلم"],["أربع ركعات قبل الظهر","بنى الله له بيتًا في الجنة","رواه الترمذي"],["ركعتان بعد المغرب","لم يكن يدعهما حضراً ولا سفراً","متفق عليه"],["ركعتان بعد العشاء","من سنن النبي ﷺ","رواه الترمذي"]],
 jumua:[["الاغتسال","«غسل يوم الجمعة واجب على كل محتلم»","متفق عليه"],["التطيب ولبس أحسن الثياب","من كمال يوم الجمعة","رواه أبو داود"],["السواك","من سنن التنظيف يوم الجمعة","متفق عليه"],["التبكير إلى المسجد","«من بكّر فابتكر...»","رواه الترمذي"],["قراءة سورة الكهف","«أضاء له من النور ما بين الجمعتين»","صححه الألباني"],["الإكثار من الصلاة على النبي ﷺ","«أكثروا عليّ من الصلاة يوم الجمعة»","رواه أبو داود"],["تحري ساعة الإجابة","«فيها ساعة لا يوافقها عبد مسلم يسأل الله شيئًا إلا أعطاه»","متفق عليه"],["الإنصات للخطبة","«إذا قلت لصاحبك أنصت... فقد لغوت»","متفق عليه"]],
 white:[["صيام الأيام البيض (13، 14، 15)","«كصيام الدهر»","متفق عليه"],["صيام الاثنين والخميس","«تُعرض الأعمال فيهما»","رواه أبو داود"],["قيام الليل في ليالي البيض","من أعظم العبادات","رواه مسلم"]]
};

var DUAA=[["دعاء آدم","رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ","الأعراف 23"],["دعاء موسى","رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي","طه 25"],["دعاء يونس","لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","الأنبياء 87"],["دعاء الحفظ","حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران 173"]];
var ZAD=[{t:"محاسبة النفس",a:"اعترف بغلطك وبادر بإصلاحه.",e:"﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾",w:"ما تؤجّل إصلاحه؟",f:"راجع نفسك كل يوم.",r:"لا تؤجّل التوبة."},{t:"الغيبة",a:"ذكرك شخصًا بما يكره غيبة.",e:"﴿وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾",w:"هل ترضى عنك؟",f:"اذكر الناس بالخير.",r:"لا تضيعي حسناتك."}];
var quotes=[{m:"القليل الدائم خيرٌ من الكثير المنقطع.",s:"خذ من يومك لحظةً للذكر، ولو كانت قصيرة."},{m:"﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾",s:"الرعد · ٢٨"}];
var BADGES=[["📖","أول قراءة",function(){return !!localStorage.getItem("minaas-bm");}],["📿","33 تسبيحة",function(){return count>=33;}],["💯","100 تسبيحة",function(){return count>=100;}]];

var surahs=[],prayerT=null,fastLog=new Set(JSON.parse(localStorage.getItem("minaas-fast")||"[]"));
var qB=0,built={};
var ayahColors=JSON.parse(localStorage.getItem("minaas-ayah-colors")||"{}");
var lastAyahEl=null;

/* ── التنقل ── */
var BUILD={},INIT={};
function mk(id){var s=document.createElement("section");s.className="view";s.id=id;var a=$("#favorites");if(a)a.parentNode.insertBefore(s,a);else $(".main").appendChild(s);return s;}
function setView(name){var sec=document.getElementById(name);if(!sec&&BUILD[name])sec=mk(name);if(!sec)return;if(BUILD[name]&&!built[name]){sec.innerHTML=BUILD[name]();built[name]=true;}$$(".view").forEach(function(v){v.classList.toggle("active",v.id===name);});$$("[data-view]").forEach(function(b){b.classList.toggle("active",b.dataset.view===name);});window.scrollTo({top:0,behavior:"instant"});if(INIT[name])INIT[name]();}
document.addEventListener("click",function(e){var b=e.target.closest("[data-view]");if(b)setView(b.dataset.view);});

/* ── الأذكار ── */
BUILD.adhkar=function(){
 var tabs=[["morning","☀️ الصباح"],["evening","🌙 المساء"],["study","📚 الدراسة"],["leaving","🚪 الخروج"],["mosque","🕌 المسجد"],["sleep","😴 النوم"],["jumua","🕌 الجمعة"],["daily","✨ يومية"]];
 return '<div class="page-intro"><h1>الأذكار</h1></div><div class="adhkar-tabs">'+tabs.map(function(t,i){
  return '<button class="adhkar-tab '+(i===0?"active":"")+'" data-kind="'+t[0]+'">'+t[1]+'</button>';
 }).join("")+'</div><div class="adhkar-list" id="adhkarList"></div>';
};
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

/* ═══ القرآن الكريم — كامل: قراءة + تفسير + علامات + تلوين + نسخ ═══ */
/* ملاحظة: المحتوى موجود أصلاً في index.html، هنا نربط الأحداث فقط */
BUILD.quran=function(){return null;}; /* لا نستبدل الـ HTML الموجود */
INIT.quran=function(){
 if($("#backToSurahs")&&!$("#backToSurahs").dataset._b){
  $("#backToSurahs").dataset._b="1";
  $("#backToSurahs").onclick=function(){$("#surahReader").hidden=true;$("#quranMainView").hidden=false;checkBookmark();};
  $("#surahSearch").addEventListener("input",function(e){
   var q=e.target.value.trim();
   drawList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1;}));
  });
  $("#closeAyahModal").onclick=function(){$("#ayahModal").hidden=true;};
 }
 checkBookmark();
 if(surahs.length){drawList(surahs);return;}
 fetch(QAPI+"/surah?t="+Date.now()).then(function(r){return r.json();}).then(function(j){surahs=j.data;drawList(surahs);}).catch(function(){$("#surahList").innerHTML='<div class="empty-state">تعذّر التحميل.</div>';});
};

function checkBookmark(){
 var bm=JSON.parse(localStorage.getItem("minaas-bookmark")||"null");
 var banner=$("#bookmarkBanner");
 if(!banner)return;
 if(bm){
  banner.hidden=false;
  $("#bookmarkText").textContent="🔖 توقفت عند سورةُ "+bm.surah+" — الآية "+AR(bm.ayah);
  $("#resumeBookmarkBtn").onclick=function(){openSurah(bm.surahNum,bm.ayah);};
 }else{banner.hidden=true;}
}

function drawList(list){
 var el=$("#surahList");if(!el)return;
 el.innerHTML=list.map(function(s){
  return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span></button>';
 }).join("");
 $$(".surah-chip").forEach(function(b){b.onclick=function(){openSurah(+b.dataset.n);};});
}

function openSurah(n,highlightAyah){
 var s=surahs.find(function(x){return x.number===n;});
 if(!s)return;
 $("#quranMainView").hidden=true;$("#surahReader").hidden=false;
 $("#surahTitle").textContent=s.name;
 $("#surahText").innerHTML='<div class="empty-state">جاري التحميل...</div>';
 fetch(QAPI+"/surah/"+n+"/editions/quran-uthmani,ar.muyassar?t="+Date.now()).then(function(r){return r.json();}).then(function(j){
  var textData=j.data[0].ayahs,tafsirData=j.data[1].ayahs;
  $("#surahText").innerHTML=textData.map(function(a,i){
   var key=n+":"+a.numberInSurah;
   var savedColor=ayahColors[key]?'style="background:'+ayahColors[key]+';padding:2px 4px;border-radius:4px;"':'';
   var hl=(highlightAyah&&a.numberInSurah===highlightAyah)?'style="background:#fef08a;padding:2px 4px;border-radius:4px;"':'';
   return '<span class="ayah" data-surah="'+n+'" data-ayah="'+a.numberInSurah+'" data-text="'+a.text.replace(/"/g,'&quot;')+'" data-tafsir="'+tafsirData[i].text.replace(/"/g,'&quot;')+'" '+savedColor+' onclick="showAyahModal(this)">'+a.text+' </span>';
  }).join("");
  if(highlightAyah){setTimeout(function(){var el=document.querySelector('.ayah[data-ayah="'+highlightAyah+'"]');if(el)el.scrollIntoView({behavior:"smooth",block:"center"});},400);}
  localStorage.setItem("minaas-bm","1");
 }).catch(function(){$("#surahText").innerHTML='<div class="empty-state">فشل التحميل.</div>';});
}

window.showAyahModal=function(el){
 lastAyahEl=el;
 var surahNum=el.dataset.surah,ayahNum=el.dataset.ayah,tafsir=el.dataset.tafsir;
 var sName=surahs.find(function(x){return x.number==surahNum}).name;
 $("#modalAyahTitle").textContent="الآية "+AR(ayahNum);
 $("#modalTafsirText").textContent=tafsir;
 $("#ayahModal").hidden=false;
 $("#modalBookmarkBtn").onclick=function(){
  localStorage.setItem("minaas-bookmark",JSON.stringify({surah:sName.replace("سُورَةُ ",""),ayah:ayahNum,surahNum:surahNum}));
  toast("🔖 تم حفظ علامة الوقوف");
  $("#ayahModal").hidden=true;
  checkBookmark();
 };
};

window.setAyahColor=function(color){
 if(!lastAyahEl){toast("افتح آية أولاً");return;}
 var key=lastAyahEl.dataset.surah+":"+lastAyahEl.dataset.ayah;
 if(color){ayahColors[key]=color;lastAyahEl.style.background=color;lastAyahEl.style.padding="2px 4px";lastAyahEl.style.borderRadius="4px";}
 else{delete ayahColors[key];lastAyahEl.style.background="";lastAyahEl.style.padding="";lastAyahEl.style.borderRadius="";}
 localStorage.setItem("minaas-ayah-colors",JSON.stringify(ayahColors));
 $("#ayahModal").hidden=true;
 toast(color?"🎨 تم تلوين الآية":"أُزيل اللون");
};

window.copyAyah=function(){
 if(!lastAyahEl)return;
 var txt=lastAyahEl.dataset.text;
 if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){toast("📋 تم نسخ الآية");});}
 else{var ta=document.createElement("textarea");ta.value=txt;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove();toast("📋 تم نسخ الآية");}
};

/* ── المواقيت ── */
BUILD.prayer=function(){return '<div class="page-intro"><h1>المواقيت</h1></div><div class="prayer-card"><select id="citySel" class="adhan-select">'+Object.keys(CITIES).map(function(c){return '<option>'+c+'</option>';}).join("")+'</select><div class="ptable" id="ptable"></div><div class="ptcount" id="ptCount">—</div></div>';};
INIT.prayer=function(){if($("#citySel").dataset._b)return;$("#citySel").dataset._b="1";$("#citySel").onchange=function(){loadPrayer(CITIES[this.value][0],CITIES[this.value][1]);};loadPrayer(CITIES[$("#citySel").value][0],CITIES[$("#citySel").value][1]);};
function loadPrayer(lat,lng){var d=new Date();var dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();fetch(ADHAN+"/timings/"+dd+"-"+mm+"-"+yy+"?latitude="+lat+"&longitude="+lng+"&method=5&_t="+Date.now()).then(function(r){return r.json();}).then(function(j){prayerT=j.data.timings;renderPrayer();}).catch(function(){$("#ptable").innerHTML='<div class="empty-state">تعذّر</div>';});}
function renderPrayer(){var names={Fajr:"الفجر",Dhuhr:"الظهر",Asr:"العصر",Maghrib:"المغرب",Isha:"العشاء"};var now=new Date(),cur=now.getHours()*60+now.getMinutes();var toM=function(t){var p=t.split(":");return +p[0]*60+ +p[1];};var nx=null,md=Infinity;Object.keys(names).forEach(function(k){var df=toM(prayerT[k])-cur;if(df>=0&&df<md){md=df;nx=k;}});if(!nx){nx="Fajr";}$("#ptable").innerHTML=Object.keys(names).map(function(k){return '<div class="ptrow '+(k===nx?"active":"")+'"><span>'+names[k]+'</span><b>'+AR(prayerT[k].slice(0,5))+'</b></div>';}).join("");}

/* ── القبلة ── */
BUILD.qibla=function(){return '<div class="page-intro"><h1>القبلة</h1></div><div class="qibla-stage"><div class="qibla-dial"><div class="qibla-center">🕋</div></div><div class="qibla-status" id="qiblaStatus">اضغط ابدأ</div><div class="qibla-actions"><button class="primary-btn" id="qiblaStart">ابدأ</button></div></div>';};
INIT.qibla=function(){if($("#qiblaStart").dataset._b)return;$("#qiblaStart").dataset._b="1";$("#qiblaStart").onclick=function(){navigator.geolocation.getCurrentPosition(function(p){var d2r=Math.PI/180,f1=p.coords.latitude*d2r,f2=KAABA.lat*d2r,dl=(KAABA.lng-p.coords.longitude)*d2r;qB=(Math.atan2(Math.sin(dl),Math.cos(f1)*Math.tan(f2)-Math.sin(f1)*Math.cos(dl))*180/Math.PI+360)%360;$("#qiblaStatus").textContent="اتجاه القبلة: "+AR(Math.round(qB))+"°";},function(){toast("يجب السماح بالموقع");});};};

/* ── الصيام ── */
BUILD.fasting=function(){return '<div class="page-intro"><h1>الصيام</h1></div><div class="hijri-card"><div class="hijri-date" id="hijriDate">...</div><button class="primary-btn" id="fastToggle">سجّل صيام اليوم</button></div>';};
INIT.fasting=function(){var now=new Date(),dd=String(now.getDate()).padStart(2,"0"),mm=String(now.getMonth()+1).padStart(2,"0"),yy=now.getFullYear();fetch(ADHAN+"/gToH?date="+dd+"-"+mm+"-"+yy+"&_t="+Date.now()).then(function(r){return r.json();}).then(function(d){var h=d.data.hijri;$("#hijriDate").textContent=AR(h.day)+" "+h.month.ar+" "+AR(h.year)+" هـ";}).catch(function(){$("#hijriDate").textContent="تعذّر";});if(!$("#fastToggle").dataset._b){$("#fastToggle").dataset._b="1";$("#fastToggle").onclick=function(){var k=dk(new Date());if(fastLog.has(k))fastLog.delete(k);else fastLog.add(k);localStorage.setItem("minaas-fast",JSON.stringify([].slice.call(fastLog)));toast(fastLog.has(k)?"تقبّل الله 🌙":"أُلغِي");};}};

/* ── المهام ── */
var DEF_TASKS=["قراءة القرآن","أذكار الصباح","أذكار المساء","33 تسبيحة"];
function getTasks(){var td=dk(new Date());var ts=JSON.parse(localStorage.getItem("minaas-tasks")||"{}");if(!ts[td]){ts[td]=DEF_TASKS.map(function(t){return {text:t,done:false};});localStorage.setItem("minaas-tasks",JSON.stringify(ts));}return {tasks:ts,today:td};}
BUILD.tasks=function(){return '<div class="page-intro"><h1>مهام اليوم</h1></div><div class="task-list" id="taskList"></div>';};
INIT.tasks=function(){var data=getTasks(),list=data.tasks[data.today];$("#taskList").innerHTML=list.map(function(t,i){return '<div class="task-item '+(t.done?"done":"")+'" data-i="'+i+'"><span class="task-check">'+(t.done?"✓":"")+'</span><span class="task-text">'+t.text+'</span></div>';}).join("");$$(".task-item").forEach(function(el){el.onclick=function(){var i=+el.dataset.i;list[i].done=!list[i].done;data.tasks[data.today]=list;localStorage.setItem("minaas-tasks",JSON.stringify(data.tasks));INIT.tasks();};});};

/* ── السنن ── */
BUILD["dyn-sunan"]=function(){return '<div class="page-intro"><h1>السنن</h1></div><div class="sunan-tabs"><button class="sunan-tab active" data-s="rawatib">الرواتب</button><button class="sunan-tab" data-s="jumua">الجمعة</button><button class="sunan-tab" data-s="white">الأيام البيض</button></div><div class="sunan-list" id="sunanList"></div>';};
INIT["dyn-sunan"]=function(){var render=function(k){$("#sunanList").innerHTML=SUNAN[k].map(function(s,i){return '<article class="sunan-card"><h3>'+s[0]+'</h3><p>'+s[1]+'</p><div class="sunan-source">'+s[2]+'</div></article>';}).join("");};$$(".sunan-tab").forEach(function(t){t.onclick=function(){$$(".sunan-tab").forEach(function(x){x.classList.remove("active");});t.classList.add("active");render(t.dataset.s);};});render("rawatib");};

/* ── الأدعية ── */
BUILD["dyn-duaa"]=function(){return '<div class="page-intro"><h1>أدعية</h1></div><div class="duaa-list">'+DUAA.map(function(d,i){return '<article class="duaa-card"><h3>'+d[0]+'</h3><p class="duaa-text">'+d[1]+'</p><div class="duaa-source">'+d[2]+'</div></article>';}).join("")+'</div>';};
INIT["dyn-duaa"]=function(){};

/* ── الإنجازات ── */
BUILD["badges-page"]=function(){var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");return '<div class="page-intro"><h1>🏆 إنجازاتي</h1></div><div class="badges-grid">'+BADGES.map(function(b){var got=b[2]()||earned.indexOf(b[1])!==-1;return '<div class="badge-card '+(got?"earned":"locked")+'"><div class="badge-icon">'+b[0]+'</div><h3>'+b[1]+'</h3></div>';}).join("")+'</div>';};
INIT["badges-page"]=function(){};
function checkBadges(){var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");BADGES.forEach(function(b){if(earned.indexOf(b[1])===-1&&b[2]()){earned.push(b[1]);localStorage.setItem("minaas-badges",JSON.stringify(earned));toast("🎉 "+b[1]);}});}

/* ── بطاقات الرئيسية ── */
function buildHome(){
 var home=$("#home");if(!home||$("#zadCard"))return;
 var anchor=home.querySelector(".daily-quote");if(!anchor)return;
 var dayNum=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);
 var q=quotes[dayNum%quotes.length];
 var box=$(".daily-quote");if(box){box.querySelector("p").textContent=q.m;box.querySelector("small").textContent=q.s;}
 var zi=Math.floor((Date.now()+7200000)/86400000)%ZAD.length,z=ZAD[zi];
 var zad=document.createElement("div");zad.className="zad-card";zad.id="zadCard";
 zad.innerHTML='<h2>🌿 زاد اليوم | '+z.t+'</h2><p class="zad-p">'+z.a+'</p><div class="zad-box"><b>الدليل</b><p>'+z.e+'</p></div><div class="zad-box"><b>وقفة مع نفسك</b><p>'+z.w+'</p></div><div class="zad-box"><b>كيف تصلح ذلك؟</b><p>'+z.f+'</p></div><div class="zad-box zad-r"><b>تذكّر أنك راحل..</b><p>'+z.r+'</p></div>';
 anchor.insertAdjacentElement("afterend",zad);
 var ay=document.createElement("div");ay.className="zad-card";ay.id="minaasAyah";
 ay.innerHTML='<h2>🔊 آية اليوم</h2><p class="ma-ayah" id="maText">جاري التحميل...</p><div class="zad-nav"><button class="primary-btn" id="maPlay">▶ استماع</button><button class="soft-btn" id="maNext">🔁 آية أخرى</button></div>';
 zad.insertAdjacentElement("afterend",ay);
 var au=new Audio(),cn=0;
 var loadAyah=function(){var n=1+Math.floor(Math.random()*6236);fetch(QAPI+"/ayah/"+n+"/editions/quran-uthmani,ar.muyassar?t="+Date.now()).then(function(r){return r.json();}).then(function(j){if(!j.data)return;cn=n;var a=j.data[0];$("#maText").innerHTML=a.text+' <span class="ma-ref">[سورة '+a.surah.name+' · '+AR(a.numberInSurah)+']</span>';$("#maPlay").textContent="▶ استماع";}).catch(function(){$("#maText").textContent="تعذّر التحميل.";});};
 loadAyah();$("#maNext").onclick=loadAyah;
 $("#maPlay").onclick=function(){if(!cn)return;if(au.paused){var fa=String(cn).padStart(3,'0');au.src="https://www.everyayah.com/data/Alafasy_128kbps/"+fa+".mp3";au.play().catch(function(){toast("تعذّر التشغيل");});this.textContent="⏸ إيقاف";}else{au.pause();this.textContent="▶ استماع";}};
 var h=new Date().getHours(),sug=(h>=4&&h<11)?{k:"morning",ar:"أذكار الصباح",ic:"☀️"}:(h<18?{k:"evening",ar:"أذكار المساء",ic:"🌤️"}:(h<21?{k:"evening",ar:"أذكار المساء",ic:"🌙"}:{k:"sleep",ar:"أذكار النوم",ic:"😴"}));
 var sc=document.createElement("div");sc.className="suggest-card";sc.id="minaasSuggest";
 sc.innerHTML='<span class="sg-ic">'+sug.ic+'</span><div><b>وِردك الآن: '+sug.ar+'</b><small>اقتراح بحسب وقت جهازك</small></div><button class="primary-btn" id="sgGo">ابدأ ←</button>';
 home.querySelector(".feature-grid").insertAdjacentElement("afterend",sc);
 $("#sgGo").onclick=function(){setView("adhkar");setTimeout(function(){var tab=$('.adhkar-tab[data-kind="'+sug.k+'"]');if(tab)tab.click();},150);};
 var ap=document.createElement("section");ap.className="zad-card";ap.id="minaasAudioSection";
 ap.innerHTML='<h2>🎙️ استمع للقرآن الكريم</h2><p style="font-size:14px;color:var(--muted);margin-bottom:14px">كل السور الـ ١١٤ بأصوات قرّاء متعددين</p><div class="audio-controls"><select id="audioSurah" class="audio-select">'+SURAHS.map(function(n,i){return '<option value="'+(i+1)+'">'+AR(i+1)+'. '+n+'</option>';}).join("")+'</select><select id="audioReciter" class="audio-select">'+Object.keys(RECITERS).map(function(k){return '<option value="'+k+'">'+RECITERS[k][0]+'</option>';}).join("")+'</select></div><button class="primary-btn" id="audioPlay" style="width:100%;margin-top:10px">▶ تشغيل السورة كاملة</button><audio id="audioPlayer" controls style="width:100%;margin-top:14px;border-radius:12px"></audio>';
 sc.insertAdjacentElement("afterend",ap);
 var sr=localStorage.getItem("minaas-reciter");if(sr&&RECITERS[sr])$("#audioReciter").value=sr;
 var ss=localStorage.getItem("minaas-last-surah");if(ss)$("#audioSurah").value=ss;
 $("#audioPlay").onclick=function(){
  var s=$("#audioSurah").value,r=$("#audioReciter").value;
  localStorage.setItem("minaas-reciter",r);localStorage.setItem("minaas-last-surah",s);
  var serverUrl=RECITERS[r]?RECITERS[r][1]:RECITERS["alafasy"][1];
  var fs=String(s).padStart(3,'0')+".mp3";
  var p=$("#audioPlayer");p.src=serverUrl+fs;p.play().catch(function(){toast("تعذّر التشغيل");});
  toast("▶ "+RECITERS[r][0]+" — "+SURAHS[s-1]);
 };
}

/* ── أزرار التنقل ── */
function addNav(){
 var side=$(".side-nav"),mob=$(".mobile-nav");if(!side)return;
 [["prayer","🕌","المواقيت"],["qibla","🕋","القبلة"],["fasting","🌙","الصيام"],["tasks","✓","مهامي"],["dyn-sunan","📚","السنن"],["dyn-duaa","🤲","أدعية"],["badges-page","🏆","إنجازاتي"]].forEach(function(n){
  if(!side.querySelector('[data-view="'+n[0]+'"]')){var b=document.createElement("button");b.className="nav-item";b.dataset.view=n[0];b.innerHTML='<span>'+n[1]+'</span> '+n[2];side.appendChild(b);}
  if(mob&&!mob.querySelector('[data-view="'+n[0]+'"]')){var m=document.createElement("button");m.dataset.view=n[0];m.innerHTML='<span>'+n[1]+'</span>'+n[2];mob.appendChild(m);}
 });
}

/* ── التهيئة ── */
addNav();buildHome();
if($("#countBtn"))$("#countBtn").onclick=function(){count++;buzz(18);if(!$("#counter"))return;$("#counter").textContent=AR(String(count).padStart(2,"0"));$("#tasbihPhrase").textContent=phrases[pi];localStorage.setItem("minaas-count",count);if(count%33===0)toast("تقبّل الله 🌿");checkBadges();};
if($("#resetCount"))$("#resetCount").onclick=function(){count=0;if(!$("#counter"))return;$("#counter").textContent=AR(String(count).padStart(2,"0"));toast("تمت إعادة العدّ");};
if($("#nextPhrase"))$("#nextPhrase").onclick=function(){pi=(pi+1)%phrases.length;if(!$("#tasbihPhrase"))return;$("#tasbihPhrase").textContent=phrases[pi];};
if($("#themeToggle"))$("#themeToggle").onclick=function(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));};
if($("#themeTop"))$("#themeTop").onclick=function(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));};
if(localStorage.getItem("minaas-dark")==="true")document.body.classList.add("dark");
if($("#todayDate"))$("#todayDate").textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
setInterval(checkBadges,30000);
console.log("✅ مِئناس (minaas2) — النسخة الكاملة المستقرة");
})();

/* ═══ تحديث Service Worker ═══ */
if('serviceWorker' in navigator){
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('./sw.js').then(function(reg){
      reg.addEventListener('updatefound', function(){
        var nw=reg.installing;
        nw.addEventListener('statechange', function(){
          if(nw.state==='installed' && navigator.serviceWorker.controller){
            if(confirm('يوجد تحديث جديد. هل تريد التحديث الآن؟')){nw.postMessage('SKIP_WAITING');window.location.reload();}
          }
        });
      });
    }).catch(function(){});
  });
}
