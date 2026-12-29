/* ═══ مِئناس — الملف الكامل المتوافق مع index.html ═══ */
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

/* ── البيانات ── */
var dhikrData={
 morning:[{id:"m1",text:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ.",count:1},{id:"m2",text:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.",count:1},{id:"m3",text:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.",count:3},{id:"m4",text:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.",count:3},{id:"m5",text:"يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.",count:1},{id:"m6",text:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.",count:100}],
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

var RECITERS={
 alafasy:["مشاري العفاسي","https://server8.mp3quran.net/afs/","Alafasy_128kbps"],
 mahermuaiqly:["ماهر المعيقلي","https://server12.mp3quran.net/maher/","MaherAlMuaiqly_128kbps"],
 yasser:["ياسر الدوسري","https://server11.mp3quran.net/yasser/","Yasser_Ad-Dussary_128kbps"],
 haidan:["محمد اللحيدان","https://server16.mp3quran.net/haidan/","Hani_Rifai_192kbps"]
};

var SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];

var CITIES={"طرابلس":[32.8872,13.1913],"بنغازي":[32.1167,20.0667],"مصراتة":[32.3754,15.0925],"الزاوية":[32.7522,12.7278],"سرت":[31.2089,16.5887],"سبها":[27.0377,14.4283]};
var currentCity="طرابلس";

var SUNAN={
 rawatib:[["ركعتان قبل الفجر","خيرٌ من الدنيا وما فيها","رواه مسلم"],["أربع ركعات قبل الظهر","بنى الله له بيتًا في الجنة","رواه الترمذي"],["ركعتان بعد المغرب","لم يكن يدعهما حضراً ولا سفراً","متفق عليه"],["ركعتان بعد العشاء","من سنن النبي ﷺ","رواه الترمذي"]],
 jumua:[["الاغتسال","«غسل يوم الجمعة واجب على كل محتلم»","متفق عليه"],["التطيب ولبس أحسن الثياب","من كمال يوم الجمعة","رواه أبو داود"],["السواك","من سنن التنظيف يوم الجمعة","متفق عليه"],["التبكير إلى المسجد","«من بكّر فابتكر...»","رواه الترمذي"],["قراءة سورة الكهف","«أضاء له من النور ما بين الجمعتين»","صححه الألباني"],["الإكثار من الصلاة على النبي ﷺ","«أكثروا عليّ من الصلاة يوم الجمعة»","رواه أبو داود"],["تحري ساعة الإجابة","«فيها ساعة لا يوافقها عبد مسلم يسأل الله شيئًا إلا أعطاه»","متفق عليه"],["الإنصات للخطبة","«إذا قلت لصاحبك أنصت... فقد لغوت»","متفق عليه"]],
 white:[["صيام الأيام البيض (13، 14، 15)","«كصيام الدهر»","متفق عليه"],["صيام الاثنين والخميس","«تُعرض الأعمال فيهما»","رواه أبو داود"],["قيام الليل في ليالي البيض","من أعظم العبادات","رواه مسلم"]]
};

var DUAA=[["دعاء آدم","رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ","الأعراف 23"],["دعاء موسى","رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي","طه 25"],["دعاء يونس","لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ","الأنبياء 87"],["دعاء الحفظ","حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ","آل عمران 173"]];
var ZAD=[{t:"محاسبة النفس",a:"اعترف بغلطك وبادر بإصلاحه.",e:"﴿وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا﴾",w:"ما تؤجّل إصلاحه؟",f:"راجع نفسك كل يوم.",r:"لا تؤجّل التوبة."},{t:"الغيبة",a:"ذكرك شخصًا بما يكره غيبة.",e:"﴿وَلَا يَغْتَب بَّعْضُكُم بَعْضًا﴾",w:"هل ترضى عنك؟",f:"اذكر الناس بالخير.",r:"لا تضيعي حسناتك."}];
var quotes=[
  {m:"القليل الدائم خيرٌ من الكثير المنقطع.",s:"خذ من يومك لحظةً للذكر، ولو كانت قصيرة."},
  {m:"﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾",s:"الرعد · ٢٨"},
  {m:"من توكل على الله كفاه.",s:"اجعل قلبك متوكلاً على الله في كل أمر."},
  {m:"الدعاء سلاح المؤمن.",s:"لا تنسَ أن تدعو الله في كل وقت."},
  {m:"الصبر مفتاح الفرج.",s:"اصبر فإن بعد العسر يسراً."},
  {m:"القرآن شفاء للصدور.",s:"اقرأ وتدبّر، فالقرآن نور لقلبك."},
  {m:"الذكر يطمئن القلوب.",s:"واذكر ربك إذا نسيت."},
  {m:"الله يحب التوابين.",s:"تب إلى الله فإنه يقبل التوبة."}
];
 var BADGES=[["📖","أول قراءة",function(){return !!localStorage.getItem("minaas-bm");}],["📿","33 تسبيحة",function(){return count>=33;}],["💯","100 تسبيحة",function(){return count>=100;}]];

var surahs=[],prayerT=null,fastLog=new Set(JSON.parse(localStorage.getItem("minaas-fast")||"[]"));
var qB=0;
var ayahColors=JSON.parse(localStorage.getItem("minaas-ayah-colors")||"{}");
var lastAyahEl=null;

/* ═══ التنقل ═══ */
function setView(name){
  var sec=document.getElementById(name);
  if(!sec)return;
  $$(".view").forEach(function(v){v.classList.toggle("active",v.id===name);});
  $$("[data-view]").forEach(function(b){b.classList.toggle("active",b.dataset.view===name);});
  window.scrollTo({top:0,behavior:"instant"});
  if(name==="quran"&&!surahs.length)loadSurahs();
  if(name==="prayer")loadPrayer();
  if(name==="fasting")loadHijri();
  if(name==="tasks")renderTasks();
  if(name==="adhkar")renderAdhkar();
}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-view]");
  if(b){e.preventDefault();setView(b.dataset.view);}
});

/* ═══ الأذكار ═══ */
function initAdhkar(){
  var tabsEl=$("#adhkarTabs");
  if(tabsEl){
    tabsEl.className="adhkar-tabs";
    tabsEl.innerHTML=[["morning","☀️ الصباح"],["evening","🌙 المساء"],["study","📚 الدراسة"],["leaving","🚪 الخروج"],["mosque","🕌 المسجد"],["sleep","😴 النوم"],["jumua","🕌 الجمعة"],["daily","✨ يومية"]].map(function(t,i){
      return '<button class="adhkar-tab '+(i===0?"active":"")+'" data-kind="'+t[0]+'">'+t[1]+'</button>';
    }).join("");
    tabsEl.querySelectorAll(".adhkar-tab").forEach(function(tab){
      tab.onclick=function(){
        tabsEl.querySelectorAll(".adhkar-tab").forEach(function(t){t.classList.remove("active");});
        tab.classList.add("active");kind=tab.dataset.kind;renderAdhkar();
      };
    });
  }
  renderAdhkar();
}
function renderAdhkar(){
  var list=$("#dhikrList");if(!list)return;
  list.className="adhkar-list";
  list.innerHTML=(dhikrData[kind]||[]).map(function(d){
    return '<article class="adhkar-card"><div class="adhkar-text">'+d.text+'</div><div class="adhkar-actions"><button class="adhkar-btn count-btn" data-max="'+d.count+'"><span class="count-display">٠</span> / '+AR(d.count)+'</button></div></article>';
  }).join("");
  list.querySelectorAll(".count-btn").forEach(function(btn){
    var c=0,mx=parseInt(btn.dataset.max),dp=btn.querySelector(".count-display");
    btn.onclick=function(){if(c>=mx)return;c++;dp.textContent=AR(c);buzz(15);if(c===mx){btn.style.background="#1c594c";btn.style.color="#fff";toast("✓ أتممت");}};
  });
}

/* ═══ المسبحة ═══ */
function initTasbih(){
  var cb=$("#countBtn");
  if(cb)cb.onclick=function(){count++;buzz(18);var c=$("#counter");if(c)c.textContent=AR(String(count).padStart(2,"0"));var p=$("#tasbihPhrase");if(p)p.textContent=phrases[pi];localStorage.setItem("minaas-count",count);if(count%33===0)toast("تقبّل الله 🌿");checkBadges();};
  var rc=$("#resetCount");
  if(rc)rc.onclick=function(){count=0;var c=$("#counter");if(c)c.textContent="٠٠";toast("تمت إعادة العدّ");};
  var np=$("#nextPhrase");
  if(np)np.onclick=function(){pi=(pi+1)%phrases.length;var p=$("#tasbihPhrase");if(p)p.textContent=phrases[pi];};
  var c=$("#counter");if(c)c.textContent=AR(String(count).padStart(2,"0"));
  var p=$("#tasbihPhrase");if(p)p.textContent=phrases[pi];
}

/* ═══ القرآن الكريم ═══ */
function loadSurahs(){
  if(surahs.length){drawSurahList(surahs);return;}
  var el=$("#surahList");if(!el)return;
  el.innerHTML='<div class="empty-state">جاري التحميل...</div>';
  fetch(QAPI+"/surah?t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    surahs=j.data;drawSurahList(surahs);
  }).catch(function(){el.innerHTML='<div class="empty-state">تعذّر التحميل.</div>';});
}
function drawSurahList(list){
  var el=$("#surahList");if(!el)return;
  el.className="surah-grid";
  el.innerHTML=list.map(function(s){
    return '<button class="surah-chip" data-n="'+s.number+'"><span class="sc-num">'+AR(s.number)+'</span><span class="sc-name">'+s.name.replace("سُورَةُ ","")+'</span></button>';
  }).join("");
  el.querySelectorAll(".surah-chip").forEach(function(b){
    b.onclick=function(){openSurah(+b.dataset.n);};
  });
}
function initQuran(){
  var sb=$("#surahSearch");
  if(sb)sb.addEventListener("input",function(e){
    var q=e.target.value.trim();
    drawSurahList(!q?surahs:surahs.filter(function(s){return s.name.indexOf(q)!==-1;}));
  });
  var bb=$("#backToSurahs");
  if(bb)bb.onclick=function(){$("#surahReader").hidden=true;$("#quranMainView").hidden=false;checkBookmark();};
  var cm=$("#closeAyahModal");
  if(cm)cm.onclick=function(){$("#ayahModal").hidden=true;};
  checkBookmark();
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
      return '<span class="ayah" data-surah="'+n+'" data-ayah="'+a.numberInSurah+'" data-text="'+a.text.replace(/"/g,'&quot;')+'" data-tafsir="'+tafsirData[i].text.replace(/"/g,'&quot;')+'" '+savedColor+hl+' onclick="showAyahModal(this)">'+a.text+' </span>';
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

/* ═══ المواقيت ═══ */
function initPrayer(){
  var list=$("#prayerTimesList");
  if(!list)return;
  if(!$("#citySel")){
    var sel=document.createElement("select");
    sel.id="citySel";sel.className="adhan-select";
    sel.style.cssText="width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--cream);color:var(--ink);font-family:inherit;margin-bottom:12px;";
    sel.innerHTML=Object.keys(CITIES).map(function(c){return '<option value="'+c+'">'+c+'</option>';}).join("");
    list.parentNode.insertBefore(sel,list);
    sel.onchange=function(){currentCity=sel.value;loadPrayer();};
  }
  var ap=$("#adhanPlay");
  if(ap)ap.onclick=function(){
    var a=$("#adhanAudio");
    if(a){a.src=$("#adhanSelect").value;a.play().catch(function(){toast("تعذّر تشغيل الأذان");});}
  };
  var as=$("#adhanStop");
  if(as)as.onclick=function(){var a=$("#adhanAudio");if(a){a.pause();a.currentTime=0;}};
  loadPrayer();
  setInterval(function(){if(prayerT)renderPrayer();},30000);
}
function loadPrayer(){
  var d=new Date();
  var dd=String(d.getDate()).padStart(2,"0"),mm=String(d.getMonth()+1).padStart(2,"0"),yy=d.getFullYear();
  var c=CITIES[currentCity];
  fetch(ADHAN+"/timings/"+dd+"-"+mm+"-"+yy+"?latitude="+c[0]+"&longitude="+c[1]+"&method=5&_t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    prayerT=j.data.timings;renderPrayer();
  }).catch(function(){var el=$("#prayerTimesList");if(el)el.innerHTML='<div class="empty-state">تعذّر جلب المواقيت</div>';});
}
function renderPrayer(){
  if(!prayerT)return;
  var names={Fajr:"الفجر",Dhuhr:"الظهر",Asr:"العصر",Maghrib:"المغرب",Isha:"العشاء"};
  var now=new Date(),cur=now.getHours()*60+now.getMinutes();
  var toM=function(t){var p=t.split(":");return +p[0]*60+ +p[1];};
  var nx=null,md=Infinity;
  Object.keys(names).forEach(function(k){var df=toM(prayerT[k])-cur;if(df>=0&&df<md){md=df;nx=k;}});
  if(!nx){nx="Fajr";md=(24*60-cur)+toM(prayerT.Fajr);}
  var el=$("#prayerTimesList");
  if(el){
    el.innerHTML=Object.keys(names).map(function(k){
      return '<div class="prayer-time '+(k===nx?"next":"")+'"><span class="prayer-name">'+names[k]+'</span><b class="prayer-time-val">'+AR(prayerT[k].slice(0,5))+'</b></div>';
    }).join("");
  }
  var np=$("#nextPrayerName");if(np)np.textContent=names[nx];
  var nc=$("#nextPrayerCount");if(nc){var h=Math.floor(md/60),m=md%60;nc.textContent=AR(String(h).padStart(2,"0"))+":"+AR(String(m).padStart(2,"0"));}
  var cn=$("#cityName");if(cn)cn.textContent=currentCity;
}

/* ═══ القبلة ═══ */
function initQibla(){
  var qs=$("#qiblaStart");
  if(qs)qs.onclick=function(){
    navigator.geolocation.getCurrentPosition(function(p){
      var d2r=Math.PI/180,f1=p.coords.latitude*d2r,f2=KAABA.lat*d2r,dl=(KAABA.lng-p.coords.longitude)*d2r;
      qB=(Math.atan2(Math.sin(dl),Math.cos(f1)*Math.tan(f2)-Math.sin(f1)*Math.cos(dl))*180/Math.PI+360)%360;
      var st=$("#qiblaStatus");if(st)st.textContent="اتجاه القبلة: "+AR(Math.round(qB))+"°";
      var dg=$("#qiblaDegree");if(dg)dg.textContent=AR(Math.round(qB))+"°";
      var nd=$("#qiblaNeedle");if(nd)nd.style.transform="rotate("+qB+"deg)";
      var ct=$("#qiblaCenter");if(ct)ct.textContent="🕋";
      var dl=$("#qiblaDial");if(dl)dl.classList.add("locked");
     updateQiblaSound(0);
    },function(){toast("يجب السماح بالموقع");});
  };
var qsb=$("#qiblaSound");
if(qsb)qsb.onclick=function(){
  qiblaSoundOn=!qiblaSoundOn;
  qsb.textContent=qiblaSoundOn?"🔊 الصوت: مفعّل":"🔇 الصوت: متوقف";
  if(!qiblaSoundOn&&qiblaOsc){try{qiblaOsc.stop();}catch(e){}qiblaOsc=null;}
};
}

/* ═══ الصيام ═══ */
function initFasting(){
  var ft=$("#fastToggle");
  if(ft)ft.onclick=function(){
    var k=dk(new Date());
    if(fastLog.has(k))fastLog.delete(k);else fastLog.add(k);
    localStorage.setItem("minaas-fast",JSON.stringify([].slice.call(fastLog)));
    toast(fastLog.has(k)?"تقبّل الله 🌙":"أُلغِي");
    renderFastStats();
  };
  loadHijri();renderFastStats();
}
function loadHijri(){
  var now=new Date(),dd=String(now.getDate()).padStart(2,"0"),mm=String(now.getMonth()+1).padStart(2,"0"),yy=now.getFullYear();
  fetch(ADHAN+"/gToH?date="+dd+"-"+mm+"-"+yy+"&_t="+Date.now()).then(function(r){return r.json();}).then(function(d){
    var h=d.data.hijri;
    var hd=$("#hijriDate");if(hd)hd.textContent=AR(h.day)+" "+h.month.ar+" "+AR(h.year)+" هـ";
    var ht=$("#hijriTip");if(ht){var day=+h.day;ht.textContent=(day>=13&&day<=15)?"🌕 اليوم من الأيام البيض — صيامه كصيام الدهر":(now.getDay()===1||now.getDay()===5)?"🌙 اليوم من سنن الصيام (الاثنين/الخميس)":"💡 استحضِر النية، القليل الدائم خير من الكثير المنقطع";}
  }).catch(function(){var hd=$("#hijriDate");if(hd)hd.textContent="تعذّر";});
}
function renderFastStats(){
  var total=fastLog.size;
  var today=new Date();
  var streak=0;
  for(var i=0;i<60;i++){var d=new Date(today);d.setDate(d.getDate()-i);if(fastLog.has(dk(d)))streak++;else if(i>0)break;}
  var month=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0");
  var monthCount=0;fastLog.forEach(function(k){if(k.indexOf(month)===0)monthCount++;});
  var fs=$("#fastStreak");if(fs)fs.textContent=AR(streak);
  var fm=$("#fastMonth");if(fm)fm.textContent=AR(monthCount);
  var ft=$("#fastTotal");if(ft)ft.textContent=AR(total);
  var grid=$("#fastMonthGrid");
  if(grid){
    var daysInMonth=new Date(today.getFullYear(),today.getMonth()+1,0).getDate();
    grid.innerHTML="";
    for(var d=1;d<=daysInMonth;d++){
      var date=new Date(today.getFullYear(),today.getMonth(),d);
      var key=dk(date);
      var cls="fast-day";
      if(fastLog.has(key))cls+=" fasted";
      else if(d>=13&&d<=15)cls+=" suggested";
      var cell=document.createElement("div");cell.className=cls;cell.textContent=AR(d);grid.appendChild(cell);
    }
  }
}

/* ═══ المهام ═══ */
var DEF_TASKS=["قراءة القرآن","أذكار الصباح","أذكار المساء","33 تسبيحة"];
function getTasks(){
  var td=dk(new Date());
  var ts=JSON.parse(localStorage.getItem("minaas-tasks")||"{}");
  if(!ts[td]){ts[td]=DEF_TASKS.map(function(t){return {text:t,done:false};});localStorage.setItem("minaas-tasks",JSON.stringify(ts));}
  return {tasks:ts,today:td};
}
function initTasks(){
  var ab=$("#taskAddBtn");
  if(ab)ab.onclick=function(){
    var inp=$("#taskInput");
    if(!inp||!inp.value.trim())return;
    var data=getTasks();
    data.tasks[data.today].push({text:inp.value.trim(),done:false});
    localStorage.setItem("minaas-tasks",JSON.stringify(data.tasks));
    inp.value="";renderTasks();
  };
  renderTasks();
}
function renderTasks(){
  var data=getTasks(),list=data.tasks[data.today];
  var el=$("#taskList");if(!el)return;
  el.innerHTML=list.map(function(t,i){
    return '<div class="task-item '+(t.done?"done":"")+'" data-i="'+i+'"><span class="task-check">'+(t.done?"✓":"")+'</span><span class="task-text">'+t.text+'</span><button class="task-delete" data-del="'+i+'">✕</button></div>';
  }).join("");
  el.querySelectorAll(".task-item").forEach(function(item){
    item.onclick=function(e){
      if(e.target.dataset.del!==undefined){var di=+e.target.dataset.del;list.splice(di,1);data.tasks[data.today]=list;localStorage.setItem("minaas-tasks",JSON.stringify(data.tasks));renderTasks();return;}
      var i=+item.dataset.i;list[i].done=!list[i].done;data.tasks[data.today]=list;localStorage.setItem("minaas-tasks",JSON.stringify(data.tasks));renderTasks();
    };
  });
  var done=list.filter(function(t){return t.done;}).length;
  var pct=list.length?Math.round(done/list.length*100):0;
  var tp=$("#taskPct");if(tp)tp.textContent=AR(pct)+"٪";
  var tc=$("#taskCount");if(tc)tc.textContent=AR(done)+" من "+AR(list.length);
  var ring=$("#taskRing");
  if(ring){var c=2*Math.PI*52;ring.style.strokeDasharray=c;ring.style.strokeDashoffset=c*(1-pct/100);}
}

/* ═══ الإنجازات ═══ */
function checkBadges(){
  var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");
  BADGES.forEach(function(b){if(earned.indexOf(b[1])===-1&&b[2]()){earned.push(b[1]);localStorage.setItem("minaas-badges",JSON.stringify(earned));toast("🎉 "+b[1]);}});
}

function buildNoorCard() {
  var messages = [
    "قلبك يحتاج إلى ذكر الله كما يحتاج الجسد إلى الهواء.",
    "لا تحزن، فالله معك، والله يكفيك.",
    "كل ذنب اغتفره الله، فلا تيأس من رحمته.",
    "الصبر مفتاح الفرج، والذكر مفتاح القلب.",
    "إذا ضاقت بك الدنيا، فابكِ إلى الله.",
    "الله يحب أن يُسأل، فاسأله كل شيء.",
    "القلب الذي يذكر الله، قلبٌ حيّ.",
    "لا تقنط من رحمة الله، فإن الله غفور رحيم.",
    "الدنيا فانية، والآخرة باقية، فاختر الباقية.",
    "كل نفس ذائقة الموت، فاستعد للقاء الله.",
    "العلم نور، والجهل ظلام، فاطلب العلم.",
    "الصلاة عماد الدين، فمن أقامها فقد أقام الدين.",
    "القرآن شفاء للصدور، فاقرأه وتدبّره.",
    "الصدقة تطفئ غضب الرب، فتصدّق.",
    "البركة في البكور، فابكر في عملك.",
    "من توكل على الله، كفاه.",
    "الراحة في الطاعة، والتعب في المعصية.",
    "الله يحب التوابين، فتب إليه.",
    "الجنة تحت أقدام الأمهات، فبرّ أمك.",
    "الأخوة في الله، من أعظم النعم.",
    "الصديق من صدقك في الشدة.",
    "الوقت كالسيف، إن لم تقطعه قطعك.",
    "العمل الصالح لا يضيع عند الله.",
    "الدعاء سلاح المؤمن، فادعُ الله.",
    "التوكل على الله، من أعظم العبادات.",
    "الشكر يزيد النعم، فاشكر الله.",
    "الصبر على البلاء، يرفع الدرجات.",
    "الذكر يطمئن القلوب، فاذكر الله.",
    "القرآن نور، فاستضئ به.",
    "السنة هدي، فاتبعها."
  ];
  
  var dayNum = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
  var msg = messages[dayNum % messages.length];
  
  var card = document.createElement("div");
  card.className = "zad-card";
  card.id = "noorCard";
  card.innerHTML = '<h2>💌 رسالة إلى قلبك</h2>' +
    '<div class="noor-message">' +
      '<p style="font-size:18px;line-height:2;text-align:center;color:#3d5575;font-family:\'Amiri\',serif;">' + msg + '</p>' +
    '</div>';
  
  return card;
}
/* ═══ بطاقات الرئيسية ═══ */
/* ═══ بطاقات الرئيسية ═══ */
function buildHome(){
  var home=$("#home");if(!home)return;
  var anchor=home.querySelector(".daily-quote");
  if(anchor){
    var dayNum=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);
var q=quotes[Math.floor(dayNum/2)%quotes.length];
   var pm=anchor.querySelector("p");if(pm)pm.textContent=q.m;
    var ps=anchor.querySelector("small");if(ps)ps.textContent=q.s;
  }
  if(!$("#noorCard")){
    var noorCard = buildNoorCard();
    if(anchor)anchor.insertAdjacentElement("afterend", noorCard);
    else home.appendChild(noorCard);
  }
  if(!$("#minaasAyah")){
    var ay=document.createElement("div");ay.className="zad-card";ay.id="minaasAyah";
    ay.innerHTML='<h2>🔊 آية اليوم</h2><p class="ma-ayah" id="maText">جاري التحميل...</p><div class="zad-nav"><button class="primary-btn" id="maPlay">▶ استماع</button><button class="soft-btn" id="maNext">🔁 آية أخرى</button></div>';
    var nc=$("#noorCard");if(nc)nc.insertAdjacentElement("afterend",ay);else home.appendChild(ay);
    var au=new Audio(),cn=0;
    var loadAyah=function(){var n=1+Math.floor(Math.random()*6236);fetch(QAPI+"/ayah/"+n+"/editions/quran-uthmani,ar.muyassar?t="+Date.now()).then(function(r){return r.json();}).then(function(j){if(!j.data)return;cn=n;var a=j.data[0];$("#maText").innerHTML=a.text+' <span class="ma-ref">[سورة '+a.surah.name+' · '+AR(a.numberInSurah)+']</span>';$("#maPlay").textContent="▶ استماع";}).catch(function(){$("#maText").textContent="تعذّر التحميل.";});};
    loadAyah();
    var mn=$("#maNext");if(mn)mn.onclick=loadAyah;
    var mp=$("#maPlay");if(mp)mp.onclick=function(){if(!cn)return;if(au.paused){au.src="https://cdn.islamic.network/quran/audio/128/ar.alafasy/"+cn+".mp3";au.play().catch(function(){toast("تعذّر التشغيل");});this.textContent="⏸ إيقاف";}else{au.pause();this.textContent="▶ استماع";}};
  }
  if(!$("#minaasSuggest")){
    var h=new Date().getHours(),sug=(h>=4&&h<11)?{k:"morning",ar:"أذكار الصباح",ic:"☀️"}:(h<18?{k:"evening",ar:"أذكار المساء",ic:"🌤️"}:(h<21?{k:"evening",ar:"أذكار المساء",ic:"🌙"}:{k:"sleep",ar:"أذكار النوم",ic:"😴"}));
    var sc=document.createElement("div");sc.className="suggest-card";sc.id="minaasSuggest";
    sc.innerHTML='<span class="sg-ic">'+sug.ic+'</span><div><b>وِردك الآن: '+sug.ar+'</b><small>اقتراح بحسب وقت جهازك</small></div><button class="primary-btn" id="sgGo">ابدأ ←</button>';
    var fg=home.querySelector(".feature-grid");if(fg)fg.insertAdjacentElement("afterend",sc);
    var sg=$("#sgGo");if(sg)sg.onclick=function(){setView("adhkar");setTimeout(function(){var tab=$('.adhkar-tab[data-kind="'+sug.k+'"]');if(tab)tab.click();},150);};
  }
  if(!$("#minaasAudioSection")){
    var ap=document.createElement("section");ap.className="zad-card";ap.id="minaasAudioSection";
    ap.innerHTML='<h2>🎙️ استمع للقرآن الكريم</h2><p style="font-size:14px;color:var(--muted);margin-bottom:14px">كل السور الـ ١١٤ بأصوات قرّاء متعددين</p><div class="audio-controls"><select id="audioSurah" class="audio-select">'+SURAHS.map(function(n,i){return '<option value="'+(i+1)+'">'+AR(i+1)+'. '+n+'</option>';}).join("")+'</select><select id="audioReciter" class="audio-select">'+Object.keys(RECITERS).map(function(k){return '<option value="'+k+'">'+RECITERS[k][0]+'</option>';}).join("")+'</select></div><button class="primary-btn" id="audioPlay" style="width:100%;margin-top:10px">▶ تشغيل السورة كاملة</button><audio id="audioPlayer" controls style="width:100%;margin-top:14px;border-radius:12px"></audio>';
    var sc2=$("#minaasSuggest");if(sc2)sc2.insertAdjacentElement("afterend",ap);else home.appendChild(ap);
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
}

/* ═══ أزرار التنقل الجديدة (السنن، الأدعية، الإنجازات) ═══ */
function addNewSections(){
  var main=$(".main");if(!main)return;
  if(!$("#dyn-sunan")){
    var s=document.createElement("section");s.className="view";s.id="dyn-sunan";
    s.innerHTML='<div class="page-intro"><h1>السنن</h1></div><div class="sunan-tabs"><button class="sunan-tab active" data-s="rawatib">الرواتب</button><button class="sunan-tab" data-s="jumua">الجمعة</button><button class="sunan-tab" data-s="white">الأيام البيض</button></div><div class="sunan-list" id="sunanList"></div>';
    main.appendChild(s);
    var render=function(k){$("#sunanList").innerHTML=SUNAN[k].map(function(x){return '<article class="sunan-card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p><div class="sunan-source">'+x[2]+'</div></article>';}).join("");};
    s.querySelectorAll(".sunan-tab").forEach(function(t){t.onclick=function(){s.querySelectorAll(".sunan-tab").forEach(function(x){x.classList.remove("active");});t.classList.add("active");render(t.dataset.s);};});
    render("rawatib");
  }
  if(!$("#dyn-duaa")){
    var d=document.createElement("section");d.className="view";d.id="dyn-duaa";
    d.innerHTML='<div class="page-intro"><h1>أدعية</h1></div><div class="duaa-list">'+DUAA.map(function(x){return '<article class="duaa-card"><h3>'+x[0]+'</h3><p class="duaa-text">'+x[1]+'</p><div class="duaa-source">'+x[2]+'</div></article>';}).join("")+'</div>';
    main.appendChild(d);
  }
  if(!$("#badges-page")){
    var b=document.createElement("section");b.className="view";b.id="badges-page";
    var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");
    b.innerHTML='<div class="page-intro"><h1>🏆 إنجازاتي</h1></div><div class="badges-grid">'+BADGES.map(function(x){var got=x[2]()||earned.indexOf(x[1])!==-1;return '<div class="badge-card '+(got?"earned":"locked")+'"><div class="badge-icon">'+x[0]+'</div><h3>'+x[1]+'</h3></div>';}).join("")+'</div>';
    main.appendChild(b);
  }
}
function addNavButtons(){
  var side=$(".side-nav"),mob=$(".mobile-nav");if(!side)return;
  [["prayer","🕌","المواقيت"],["qibla","🕋","القبلة"],["fasting","🌙","الصيام"],["tasks","✓","مهامي"],["dyn-sunan","📚","السنن"],["dyn-duaa","🤲","أدعية"],["badges-page","🏆","إنجازاتي"]].forEach(function(n){
    if(!side.querySelector('[data-view="'+n[0]+'"]')){var b=document.createElement("button");b.className="nav-item";b.dataset.view=n[0];b.innerHTML='<span>'+n[1]+'</span> '+n[2];side.appendChild(b);}
    if(mob&&!mob.querySelector('[data-view="'+n[0]+'"]')){var m=document.createElement("button");m.dataset.view=n[0];m.innerHTML='<span>'+n[1]+'</span>'+n[2];mob.appendChild(m);}
  });
}

 /* ═══ نظام الإشعارات ═══ */
function requestNotifPermission(){
  if('Notification' in window && Notification.permission==='default'){
    Notification.requestPermission().then(function(p){
      if(p==='granted'){toast("✅ تم تفعيل التنبيهات");scheduleNotifs();}
      else{toast("تم رفض التنبيهات");}
    });
  }else if('Notification' in window && Notification.permission==='granted'){
    toast("✅ التنبيهات مفعّلة");scheduleNotifs();
  }else{
    toast("⚠️ التنبيهات مرفوضة من إعدادات المتصفح");
  }
}

function msUntil(h,m){
  var now=new Date(),target=new Date();
  target.setHours(h,m,0,0);
  if(target<now)target.setDate(target.getDate()+1);
  return target-now;
}

function scheduleNotifs(){
  if(!('Notification' in window)||Notification.permission!=='granted')return;
  setTimeout(function(){new Notification("☀️ أذكار الصباح",{body:"ابدأ يومك بذكر الله",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(6,0));
  setTimeout(function(){new Notification("🌙 أذكار المساء",{body:"حصّن نفسك بذكر الله",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(18,0));
  setTimeout(function(){new Notification("📖 آية اليوم",{body:"تدبّر آية من كتاب الله",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(8,0));
  setTimeout(function(){new Notification("💌 رسالة لقلبك",{body:"كلمة تلامس قلبك",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(12,0));
  setTimeout(function(){new Notification("📿 وردك اليومي",{body:"لا تنسَ وِردك من الذكر",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(21,0));
  var now=new Date(),day=now.getDate();
  if(day>=13&&day<=15){
    setTimeout(function(){new Notification("🌕 الأيام البيض",{body:"اليوم من الأيام البيض — صيامه كصيام الدهر",icon:"icon-192.png",badge:"icon-192.png"});},msUntil(7,0));
  }
}

/* ═══ القبلة بالصوت ═══ */
var qiblaAudioCtx=null,qiblaOsc=null,qiblaGain=null,qiblaSoundOn=true;
function updateQiblaSound(currentBearing){
  if(!qiblaSoundOn)return;
  try{
    if(!qiblaAudioCtx){qiblaAudioCtx=new (window.AudioContext||window.webkitAudioContext)();}
    if(qiblaOsc){try{qiblaOsc.stop();}catch(e){}}
    qiblaOsc=qiblaAudioCtx.createOscillator();
    qiblaGain=qiblaAudioCtx.createGain();
    qiblaOsc.connect(qiblaGain);
    qiblaGain.connect(qiblaAudioCtx.destination);
    var diff=Math.abs(currentBearing-qB);
    if(diff>180)diff=360-diff;
    var freq=200+(1-diff/180)*800;
    var vol=(1-diff/180)*0.3;
    qiblaOsc.frequency.value=freq;
    qiblaGain.gain.value=vol;
    qiblaOsc.start();
  }catch(e){}
}
/* ═══ التهيئة ═══ */
function init(){
  addNewSections();addNavButtons();
  initAdhkar();initTasbih();initQuran();initPrayer();initQibla();initFasting();initTasks();buildHome();
  var tt=$("#themeToggle");if(tt)tt.onclick=function(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));};
  var ttop=$("#themeTop");if(ttop)ttop.onclick=function(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));};
  if(localStorage.getItem("minaas-dark")==="true")document.body.classList.add("dark");
  var td=$("#todayDate");if(td)td.textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
  setInterval(checkBadges,30000);
  console.log("✅ مِئناس شغال");
   var nb=$("#notifyBtn");
  if(nb)nb.onclick=requestNotifPermission;
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();

/* ═══ تثبيت التطبيق (PWA Install Prompt) ═══ */
var deferredPrompt;
var installBtn=document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();
  deferredPrompt=e;
  if(installBtn){
    installBtn.style.display='flex';
    installBtn.onclick=function(){
      if(deferredPrompt){
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function(choiceResult){
          if(choiceResult.outcome==='accepted'){toast('✅ تم إضافة مِئناس للشاشة الرئيسية!');}
          else{toast('تم إلغاء التثبيت');}
          deferredPrompt=null;
          installBtn.style.display='none';
        });
      }
    };
  }
});

window.addEventListener('appinstalled',function(){
  if(installBtn)installBtn.style.display='none';
  toast('🎉 تم تثبيت مِئناس بنجاح!');
  deferredPrompt=null;
});

/* ═══ إلغاء Service Worker القديم ═══ */
if('serviceWorker' in navigator){
  navigator.serviceWorker.getRegistrations().then(function(regs){regs.forEach(function(r){r.unregister();});});
  if(window.caches)caches.keys().then(function(k){k.forEach(function(n){caches.delete(n);});});
}
})();
/* ═══ تحسينات مئناس: أرقام الآيات + الهايلايت + التفسير + عدّاد الأذكار ═══ */
(function(){
  "use strict";
  
  // ── 1. تحسين عرض أرقام الآيات في القرآن ──
  function enhanceAyahNumbers(){
    var ayahs = document.querySelectorAll('.ayah');
    ayahs.forEach(function(ayah){
      // إضافة حدث الضغط للهايلايت والتفسير
      ayah.addEventListener('click', function(e){
        e.stopPropagation();
        openAyahOptions(this);
      });
    });
  }
  
  // ── 2. فتح خيارات الآية (هايلايت + تفسير) ──
  function openAyahOptions(ayahEl){
    // إزالة الهايلايت القديم
    ayahEl.classList.remove('highlighted-yellow','highlighted-green','highlighted-pink');
    
    // إنشاء نافذة الخيارات
    var modal = document.createElement('div');
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.6);z-index:9999;display:flex;align-items:center;justify-content:center;padding:20px;';
    
    var box = document.createElement('div');
    box.style.cssText = 'background:var(--paper,#13241e);border-radius:20px;padding:24px;max-width:400px;width:100%;max-height:80vh;overflow-y:auto;border:1px solid var(--gold,#d4af37);';
    
    var title = document.createElement('h3');
    title.textContent = 'خيارات الآية';
    title.style.cssText = 'color:var(--gold,#d4af37);font-family:Amiri,serif;margin-bottom:16px;text-align:center;';
    box.appendChild(title);
    
    // أزرار التلوين
    var colors = [
      {name:'أصفر', color:'#fef08a', cls:'highlighted-yellow'},
      {name:'أخضر', color:'#d1fae5', cls:'highlighted-green'},
      {name:'وردي', color:'#fce7f3', cls:'highlighted-pink'},
      {name:'إزالة اللون', color:'', cls:''}
    ];
    
    colors.forEach(function(c){
      var btn = document.createElement('button');
      btn.textContent = c.name;
      btn.style.cssText = 'display:block;width:100%;padding:12px;margin:6px 0;border-radius:12px;border:1px solid var(--line,#1f3a30);background:'+(c.color||'var(--paper,#13241e)')+';color:'+(c.color?'#35465f':'var(--ink,#e8f0ec)')+';cursor:pointer;font-family:inherit;font-size:14px;';
      btn.onclick = function(){
        if(c.cls){
          ayahEl.classList.add(c.cls);
        }
        // حفظ في localStorage
        var key = 'minaas-ayah-color-'+ayahEl.dataset.ayah;
        if(c.cls) localStorage.setItem(key, c.cls);
        else localStorage.removeItem(key);
        modal.remove();
      };
      box.appendChild(btn);
    });
    
    // زر التفسير
    var tafsirBtn = document.createElement('button');
    tafsirBtn.textContent = '📖 عرض التفسير';
    tafsirBtn.style.cssText = 'display:block;width:100%;padding:12px;margin:12px 0 6px;border-radius:12px;border:1px solid var(--gold,#d4af37);background:var(--green-d,#0d3b2e);color:#fff;cursor:pointer;font-family:inherit;font-size:14px;font-weight:700;';
    tafsirBtn.onclick = function(){
      showTafsir(ayahEl, box);
    };
    box.appendChild(tafsirBtn);
    
    // زر الإغلاق
    var closeBtn = document.createElement('button');
    closeBtn.textContent = '✕ إغلاق';
    closeBtn.style.cssText = 'display:block;width:100%;padding:10px;margin-top:12px;border-radius:12px;border:0;background:var(--line,#1f3a30);color:var(--ink,#e8f0ec);cursor:pointer;font-family:inherit;';
    closeBtn.onclick = function(){ modal.remove(); };
    box.appendChild(closeBtn);
    
    modal.appendChild(box);
    modal.onclick = function(e){ if(e.target===modal) modal.remove(); };
    document.body.appendChild(modal);
  }
  
  // ── 3. عرض التفسير ──
  function showTafsir(ayahEl, parentBox){
    var ayahNum = ayahEl.dataset.ayah;
    var surahNum = ayahEl.dataset.surah || currentSurahGlobal;
    if(!ayahNum){
      var msg = document.createElement('p');
      msg.textContent = 'التفسير غير متوفر لهذه الآية';
      msg.style.cssText = 'color:var(--muted,#8fa89c);text-align:center;margin-top:12px;';
      parentBox.appendChild(msg);
      return;
    }
    
    var loading = document.createElement('p');
    loading.textContent = 'جاري جلب التفسير...';
    loading.style.cssText = 'color:var(--gold,#d4af37);text-align:center;margin-top:12px;';
    parentBox.appendChild(loading);
    
    // استخدام API التفسير الميسر
    fetch('https://api.alquran.cloud/v1/ayah/'+surahNum+':'+ayahNum+'/ar.muyassar')
      .then(function(r){ return r.json(); })
      .then(function(data){
        loading.remove();
        if(data && data.data && data.data.text){
          var tafsirText = document.createElement('div');
          tafsirText.style.cssText = 'background:var(--cream,#0f1a16);padding:14px;border-radius:12px;margin-top:12px;border:1px solid var(--line,#1f3a30);';
          tafsirText.innerHTML = '<small style="color:var(--gold,#d4af37);font-weight:700;display:block;margin-bottom:6px;">التفسير الميسر:</small><p style="font-size:14px;line-height:1.8;margin:0;color:var(--ink,#e8f0ec);">'+data.data.text+'</p>';
          parentBox.appendChild(tafsirText);
        }
      })
      .catch(function(){
        loading.textContent = 'تعذّر جلب التفسير. تأكد من الاتصال بالإنترنت.';
        loading.style.color = '#f87171';
      });
  }
  
  // ── 4. تحسين عدّاد الأذكار (مربع "٠/١") ──
  function enhanceAdhkarCounter(){
    var countBtns = document.querySelectorAll('.count-btn');
    countBtns.forEach(function(btn){
      var max = parseInt(btn.dataset.max || btn.getAttribute('data-max') || 1);
      var current = 0;
      
      // إنشاء مربع العداد
      var displayBox = document.createElement('span');
      displayBox.className = 'count-display-box';
      displayBox.textContent = '٠ / '+toArabicNum(max);
      
      // إعادة هيكلة الزر
      btn.innerHTML = '';
      btn.appendChild(displayBox);
      
      btn.onclick = function(){
        if(current >= max) return;
        current++;
        displayBox.textContent = toArabicNum(current)+' / '+toArabicNum(max);
        
        // اهتزاز خفيف
        if(navigator.vibrate) navigator.vibrate(15);
        
        // لما يكمل
        if(current === max){
          btn.classList.add('completed');
          displayBox.style.background = '#d4a5a5';
          displayBox.style.color = '#3d5575';
          if(window.toast) window.toast('✓ أتممت الذكر');
        }
      };
    });
  }
  
  // ── 5. تحويل الأرقام للعربية ──
  function toArabicNum(n){
    return String(n).replace(/\d/g, function(d){
      return '٠١٢٣٤٥٦٧٨٩'[d];
    });
  }
  
  // ── 6. استرجاع ألوان الآيات المحفوظة ──
  function restoreAyahColors(){
    var ayahs = document.querySelectorAll('.ayah');
    ayahs.forEach(function(ayah){
      var key = 'minaas-ayah-color-'+ayah.dataset.ayah;
      var saved = localStorage.getItem(key);
      if(saved) ayah.classList.add(saved);
    });
  }
  
  // ── 7. متغير عام لرقم السورة ──
  var currentSurahGlobal = 1;
  
  // ── 8. تشغيل التحسينات ──
  function runEnhancements(){
    enhanceAdhkarCounter();
    setTimeout(function(){
      enhanceAyahNumbers();
      restoreAyahColors();
    }, 1000);
  }
  
  // تشغيل عند تحميل الصفحة
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', runEnhancements);
  } else {
    runEnhancements();
  }
  
  // إعادة التشغيل عند تغيير القسم
  document.addEventListener('click', function(e){
    var viewBtn = e.target.closest('[data-view]');
    if(viewBtn){
      setTimeout(function(){
        if(viewBtn.dataset.view === 'quran'){
          enhanceAyahNumbers();
          restoreAyahColors();
        }
        if(viewBtn.dataset.view === 'adhkar'){
          enhanceAdhkarCounter();
        }
      }, 500);
    }
  });
  
})();
