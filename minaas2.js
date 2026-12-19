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
var quotes=[{m:"القليل الدائم خيرٌ من الكثير المنقطع.",s:"خذ من يومك لحظةً للذكر، ولو كانت قصيرة."},{m:"﴿أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ﴾",s:"الرعد · ٢٨"}];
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
    },function(){toast("يجب السماح بالموقع");});
  };
  var qsb=$("#qiblaSound");
  if(qsb)qsb.onclick=function(){toast("🔊 الصوت: مفعّل");};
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

/* ═══ نور اليوم - 99 يوم ═══ */
var NOOR_DATA = [
  // اليوم 1
  {
    story: {
      prophet: "آدم عليه السلام",
      text: "لما خلق الله آدم، علّمه الأسماء كلها، ثم عرضها على الملائكة فقال: أنبئوني بأسماء هؤلاء إن كنتم صادقين. قالوا سبحانك لا علم لنا إلا ما علمتنا.",
      lesson: "العلم فضل من الله، فاطلبه بتواضع."
    },
    name: {
      arabic: "الرَّحْمَنُ",
      meaning: "ذو الرحمة الواسعة التي وسعت كل شيء",
      dua: "يا رحمن، ارحم ضعفي واغفر ذنبي"
    }
  },
  // اليوم 2
  {
    story: {
      prophet: "نوح عليه السلام",
      text: "دعا نوح قومه 950 سنة، فلم يؤمن منهم إلا قليل. قال: رَبِّ إِنِّي دَعَوْتُ قَوْمِي لَيْلًا وَنَهَارًا.",
      lesson: "الصبر على الدعوة، وعدم اليأس من رحمة الله."
    },
    name: {
      arabic: "الْمَلِكُ",
      meaning: "المتصرف في كل شيء بسلطانه",
      dua: "يا ملك، اجعلني من عبادك الصالحين"
    }
  },
  // اليوم 3
  {
    story: {
      prophet: "إبراهيم عليه السلام",
      text: "لما أُلقى إبراهيم في النار، قال: حسبي الله ونعم الوكيل. فجعلها الله برداً وسلاماً.",
      lesson: "التوكل على الله في الشدائد."
    },
    name: {
      arabic: "السَّلَامُ",
      meaning: "الذي يسلم عباده من عذابه",
      dua: "يا سلام، سلمني من كل سوء"
    }
  },
  // اليوم 4
  {
    story: {
      prophet: "إسماعيل عليه السلام",
      text: "لما أمر الله إبراهيم بذبح ابنه، استسلم إسماعيل قائلاً: يا أبت افعل ما تؤمر.",
      lesson: "طاعة الوالدين والتسليم لأمر الله."
    },
    name: {
      arabic: "الْمُؤْمِنُ",
      meaning: "الذي صدق وعده وأمن عباده",
      dua: "يا مؤمن، أمن قلبي من الخوف"
    }
  },
  // اليوم 5
  {
    story: {
      prophet: "إسحاق عليه السلام",
      text: "بشّر الله إبراهيم بإسحاق، ففرحت زوجته سارة رغم كبر سنهما.",
      lesson: "لا شيء مستحيل على الله."
    },
    name: {
      arabic: "الْعَزِيزُ",
      meaning: "الغالب الذي لا يُقهر",
      dua: "يا عزيز، أعزني بطاعتك"
    }
  },
  // اليوم 6
  {
    story: {
      prophet: "يعقوب عليه السلام",
      text: "فقد يعقوب ابنه يوسف، فصبر وقال: إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ.",
      lesson: "الصبر الجميل والشكوى لله وحده."
    },
    name: {
      arabic: "الْجَبَّارُ",
      meaning: "الذي يجبر كسر القلوب",
      dua: "يا جبار، اجبر كسر قلبي"
    }
  },
  // اليوم 7
  {
    story: {
      prophet: "يوسف عليه السلام",
      text: "ألقاه إخوته في البئر، ثم بيع عبداً، ثم سُجن، ثم جعله الله عزيز مصر.",
      lesson: "بعد العسر يسر، والله لطيف لما يشاء."
    },
    name: {
      arabic: "الْمُتَكَبِّرُ",
      meaning: "المتعالي عن صفات الخلق",
      dua: "يا متكبّر، اكفني شر المتكبرين"
    }
  },
  // اليوم 8
  {
    story: {
      prophet: "أيوب عليه السلام",
      text: "ابتلي أيوب في ماله وأهله وجسده، فصبر فقال: مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ.",
      lesson: "الصبر على البلاء يرفع الدرجات."
    },
    name: {
      arabic: "الْخَالِقُ",
      meaning: "الموجد للأشياء من العدم",
      dua: "يا خالق، اخلق في قلبي إيماناً"
    }
  },
  // اليوم 9
  {
    story: {
      prophet: "ذو الكفل عليه السلام",
      text: "سمي ذا الكفل لأنه تكفل بعبادة الله، فوفى بما تكفل به.",
      lesson: "الوفاء بالعهد من أعظم الصفات."
    },
    name: {
      arabic: "الْبَارِئُ",
      meaning: "الذي خلق الخلق متفرقين",
      dua: "يا بارئ، ابرئني من كل داء"
    }
  },
  // اليوم 10
  {
    story: {
      prophet: "شعيب عليه السلام",
      text: "دعا شعيب قومه إلى العدل في المكيال والميزان، فكذبوه.",
      lesson: "العدل في التجارة عبادة."
    },
    name: {
      arabic: "الْمُصَوِّرُ",
      meaning: "الذي صور الخلق بأشكال مختلفة",
      dua: "يا مصوّر، حسّن خلقي وخلقي"
    }
  },
  // اليوم 11
  {
    story: {
      prophet: "موسى عليه السلام",
      text: "لما فرّ موسى من مصر، دعا: رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ.",
      lesson: "الافتقار إلى الله في كل حال."
    },
    name: {
      arabic: "الْغَفَّارُ",
      meaning: "الذي يغفر الذنوب مرة بعد مرة",
      dua: "يا غفّار، اغفر لي ما تقدم من ذنبي"
    }
  },
  // اليوم 12
  {
    story: {
      prophet: "هارون عليه السلام",
      text: "كان هارون أفصح من موسى، فأمره الله أن يكون وزيراً لأخيه.",
      lesson: "التعاون بين الإخوة في الخير."
    },
    name: {
      arabic: "الْقَهَّارُ",
      meaning: "الذي قهر كل شيء",
      dua: "يا قهّار، اقهر نفسي الأمارة بالسوء"
    }
  },
  // اليوم 13
  {
    story: {
      prophet: "داود عليه السلام",
      text: "آتى الله داود الملك والحكمة، وعلّمه صناعة الدروع.",
      lesson: "العمل بيدين شريف."
    },
    name: {
      arabic: "الْوَهَّابُ",
      meaning: "الذي يعطي بلا عوض",
      dua: "يا وهّاب، وهب لي الحكمة"
    }
  },
  // اليوم 14
  {
    story: {
      prophet: "سليمان عليه السلام",
      text: "سأل سليمان: رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ.",
      lesson: "الشكر على النعم يزيدها."
    },
    name: {
      arabic: "الرَّزَّاقُ",
      meaning: "الذي يرزق الخلق جميعاً",
      dua: "يا رزّاق، ارزقني من حيث لا أحتسب"
    }
  },
  // اليوم 15
  {
    story: {
      prophet: "إلياس عليه السلام",
      text: "دعا إلياس قومه إلى ترك عبادة بعل، فكذبوه.",
      lesson: "الثبات على الحق مهما كان الثمن."
    },
    name: {
      arabic: "الْفَتَّاحُ",
      meaning: "الذي يفتح أبواب الرزق والرحمة",
      dua: "يا فتّاح، افتح لي أبواب الخير"
    }
  },
  // اليوم 16
  {
    story: {
      prophet: "اليسع عليه السلام",
      text: "اصطفى الله اليسع وفضله على العالمين.",
      lesson: "الاختيار من الله فضل."
    },
    name: {
      arabic: "الْعَلِيمُ",
      meaning: "المحيط علمه بكل شيء",
      dua: "يا عليم، علّمني ما ينفعني"
    }
  },
  // اليوم 17
  {
    story: {
      prophet: "يونس عليه السلام",
      text: "التقم الحوت يونس، فدعا: لَا إِلَهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ.",
      lesson: "دعاء الكرب يفرج الهم."
    },
    name: {
      arabic: "الْقَابِضُ",
      meaning: "الذي يقبض الأرزاق عمن يشاء",
      dua: "يا قابض، لا تقبض عني رحمتك"
    }
  },
  // اليوم 18
  {
    story: {
      prophet: "زكريا عليه السلام",
      text: "دعا زكريا ربه: رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنتَ خَيْرُ الْوَارِثِينَ.",
      lesson: "الدعاء بصلاح الذرية."
    },
    name: {
      arabic: "الْبَاسِطُ",
      meaning: "الذي يبسط الرزق لمن يشاء",
      dua: "يا باسط، ابسط عليّ من رزقك"
    }
  },
  // اليوم 19
  {
    story: {
      prophet: "يحيى عليه السلام",
      text: "آتى الله يحيى الحكم صبياً، وحناناً من لدنه وزكاة.",
      lesson: "البركة في العمر لا في طوله."
    },
    name: {
      arabic: "الْخَافِضُ",
      meaning: "الذي يخفض الظالمين",
      dua: "يا خافض، اخفض لي كل عقبة"
    }
  },
  // اليوم 20
  {
    story: {
      prophet: "عيسى عليه السلام",
      text: "تكلم عيسى في المهد: إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا.",
      lesson: "البراءة من ادعاء الألوهية."
    },
    name: {
      arabic: "الرَّافِعُ",
      meaning: "الذي يرفع المؤمنين بالدرجات",
      dua: "يا رافع، ارفع درجتي في الجنة"
    }
  },
  // اليوم 21
  {
    story: {
      prophet: "محمد ﷺ",
      text: "لما حزن النبي ﷺ، قال له الله: مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَى.",
      lesson: "الله لا يترك عباده."
    },
    name: {
      arabic: "الْمُعِزُّ",
      meaning: "الذي يعز من يشاء",
      dua: "يا معز، أعزني بالإسلام"
    }
  },
  // اليوم 22
  {
    story: {
      prophet: "محمد ﷺ",
      text: "لما ضاقت على النبي ﷺ مكة، قال: اللهم اشدد وطأتك على مضر.",
      lesson: "الصبر على أذى القوم."
    },
    name: {
      arabic: "الْمُذِلُّ",
      meaning: "الذي يذل الكافرين",
      dua: "يا مذل، أذل أعداء الدين"
    }
  },
  // اليوم 23
  {
    story: {
      prophet: "محمد ﷺ",
      text: "لما سأل جبريل النبي ﷺ عن الإحسان، قال: أن تعبد الله كأنك تراه.",
      lesson: "مراقبة الله في كل عمل."
    },
    name: {
      arabic: "السَّمِيعُ",
      meaning: "الذي يسمع كل شيء",
      dua: "يا سميع، اسمع دعائي"
    }
  },
  // اليوم 24
  {
    story: {
      prophet: "محمد ﷺ",
      text: "لما مات ابنه إبراهيم، قال: تدمع العين ويحزن القلب، ولا نقول إلا ما يرضي الرب.",
      lesson: "الحزن المشروع دون الجزع."
    },
    name: {
      arabic: "الْبَصِيرُ",
      meaning: "الذي يرى كل شيء",
      dua: "يا بصير، بصّرني بديني"
    }
  },
  // اليوم 25
  {
    story: {
      prophet: "محمد ﷺ",
      text: "لما دخل النبي ﷺ مكة فاتحاً، قال: اذهبوا فأنتم الطلقاء.",
      lesson: "العفو عند المقدرة."
    },
    name: {
      arabic: "الْحَكَمُ",
      meaning: "الذي يحكم بين الخلق",
      dua: "يا حكم، احكم لي بالخير"
    }
  },
  // اليوم 26
  {
    story: {
      prophet: "أبو بكر الصديق",
      text: "لما مات النبي ﷺ، قال أبو بكر: من كان يعبد محمداً فإن محمداً قد مات، ومن كان يعبد الله فإن الله حي لا يموت.",
      lesson: "الثبات عند المصائب."
    },
    name: {
      arabic: "الْعَدْلُ",
      meaning: "الذي يحكم بالعدل",
      dua: "يا عدل، اعدل بيني وبين نفسي"
    }
  },
  // اليوم 27
  {
    story: {
      prophet: "عمر بن الخطاب",
      text: "لما جاءه رجل يشكو الفقر، قال عمر: متى استعبدتم الناس وقد ولدتهم أمهاتهم أحراراً؟",
      lesson: "العدل مع الرعية."
    },
    name: {
      arabic: "اللَّطِيفُ",
      meaning: "الذي يلطف بعباده",
      dua: "يا لطيف، ألطف بي في أموري"
    }
  },
  // اليوم 28
  {
    story: {
      prophet: "عثمان بن عفان",
      text: "لما جهّز عثمان جيش العسرة، قال النبي ﷺ: ما ضرّ عثمان ما عمل بعد اليوم.",
      lesson: "الإنفاق في سبيل الله."
    },
    name: {
      arabic: "الْخَبِيرُ",
      meaning: "الذي يعلم باطن الأشياء",
      dua: "يا خبير، خبّرني بحالي"
    }
  },
  // اليوم 29
  {
    story: {
      prophet: "علي بن أبي طالب",
      text: "لما نام علي في فراش النبي ﷺ ليلة الهجرة، قال: فداك أبي وأمي.",
      lesson: "التضحية من أجل الدين."
    },
    name: {
      arabic: "الْحَلِيمُ",
      meaning: "الذي لا يعجل بالعقوبة",
      dua: "يا حليم، احلم عني"
    }
  },
  // اليوم 30
  {
    story: {
      prophet: "فاطمة الزهراء",
      text: "لما شكت فاطمة إلى النبي ﷺ وجع يدها من الطحن، قال: ألا أدلك على خير من ذلك؟",
      lesson: "الصبر على تعب الدنيا."
    },
    name: {
      arabic: "الْعَظِيمُ",
      meaning: "الذي عظم كل شيء",
      dua: "يا عظيم، عظّم في قلبي ذكرك"
    }
  },
  // اليوم 31
  {
    story: {
      prophet: "الحسن بن علي",
      text: "لما تنازل الحسن عن الخلافة لمعاوية، قال: إني أريد أن حقن دماء المسلمين.",
      lesson: "تقديم مصلحة الأمة على النفس."
    },
    name: {
      arabic: "الْغَفُورُ",
      meaning: "الذي يغفر الذنوب",
      dua: "يا غفور، اغفر لي ذنبي"
    }
  },
  // اليوم 32
  {
    story: {
      prophet: "الحسين بن علي",
      text: "لما استشهد الحسين، قال: اللهم إني أصبر على بلائك.",
      lesson: "الصبر على البلاء."
    },
    name: {
      arabic: "الشَّكُورُ",
      meaning: "الذي يشكر القليل من العمل",
      dua: "يا شكور، اشكر لي عملي"
    }
  },
  // اليوم 33
  {
    story: {
      prophet: "عبد الله بن مسعود",
      text: "لما قرأ ابن مسعود على النبي ﷺ سورة النساء، بكى النبي ﷺ.",
      lesson: "تأثر القلب بالقرآن."
    },
    name: {
      arabic: "الْعَلِيُّ",
      meaning: "المتعالي عن صفات الخلق",
      dua: "يا عليّ، علّني علماً نافعاً"
    }
  },
  // اليوم 34
  {
    story: {
      prophet: "أبو هريرة",
      text: "لما سأل أبو هريرة النبي ﷺ عن أكثر الناس دخولاً الجنة، قال: ذو التقوى.",
      lesson: "التقوى طريق الجنة."
    },
    name: {
      arabic: "الْكَبِيرُ",
      meaning: "الذي كبر عن صفات الخلق",
      dua: "يا كبير، كبّر في قلبي إيمانك"
    }
  },
  // اليوم 35
  {
    story: {
      prophet: "أنس بن مالك",
      text: "خدم أنس النبي ﷺ عشر سنين، فما قال له أفّ قط.",
      lesson: "البر بالوالدين والمعلمين."
    },
    name: {
      arabic: "الْحَفِيظُ",
      meaning: "الذي يحفظ عباده",
      dua: "يا حفيظ، احفظني من كل سوء"
    }
  },
  // اليوم 36
  {
    story: {
      prophet: "عبد الله بن عمر",
      text: "كان ابن عمر يتبع خطوات النبي ﷺ في كل شيء.",
      lesson: "الاقتداء بالنبي ﷺ."
    },
    name: {
      arabic: "الْمُقِيتُ",
      meaning: "الذي يقيم كل شيء",
      dua: "يا مقيت، أقتني رزقاً حلالاً"
    }
  },
  // اليوم 37
  {
    story: {
      prophet: "عائشة أم المؤمنين",
      text: "لما سُئلت عائشة عن خلق النبي ﷺ، قالت: كان خلقه القرآن.",
      lesson: "الالتزام بالقرآن في الحياة."
    },
    name: {
      arabic: "الْحَسِيبُ",
      meaning: "الذي يكفي عباده",
      dua: "يا حسيب، حسبي الله ونعم الوكيل"
    }
  },
  // اليوم 38
  {
    story: {
      prophet: "خديجة بنت خويلد",
      text: "لما نزل الوحي على النبي ﷺ، قالت خديجة: كلا والله ما يخزيك الله أبداً.",
      lesson: "دعم الزوجة للزوج."
    },
    name: {
      arabic: "الْجَلِيلُ",
      meaning: "الذي جلّ عن صفات الخلق",
      dua: "يا جليل، جلّلني بكرمك"
    }
  },
  // اليوم 39
  {
    story: {
      prophet: "بلال بن رباح",
      text: "لما عُذّب بلال على الإسلام، كان يقول: أحد أحد.",
      lesson: "الثبات على التوحيد."
    },
    name: {
      arabic: "الْكَرِيمُ",
      meaning: "الذي يعطي بلا حدود",
      dua: "يا كريم، أكرمني بطاعتك"
    }
  },
  // اليوم 40
  {
    story: {
      prophet: "صهيب الرومي",
      text: "لما هاجر صهيب، ترك ماله للمشركين، فقال النبي ﷺ: ربح البيع أبا يحيى.",
      lesson: "التضحية بالمال للدين."
    },
    name: {
      arabic: "الرَّقِيبُ",
      meaning: "الذي يراقب كل شيء",
      dua: "يا رقيب، ارقبني في كل حالي"
    }
  },
  // اليوم 41
  {
    story: {
      prophet: "عمار بن ياسر",
      text: "لما عُذّب عمار وأبوه ياسر، قال النبي ﷺ: صبراً آل ياسر.",
      lesson: "الصبر على الأذى في سبيل الله."
    },
    name: {
      arabic: "الْمُجِيبُ",
      meaning: "الذي يجيب الدعاء",
      dua: "يا مجيب، أجب دعائي"
    }
  },
  // اليوم 42
  {
    story: {
      prophet: "مصعب بن عمير",
      text: "كان مصعب من أغنى شباب مكة، فترك كل شيء للإسلام.",
      lesson: "تقديم الدين على الدنيا."
    },
    name: {
      arabic: "الْوَاسِعُ",
      meaning: "الذي وسع كل شيء",
      dua: "يا واسع، وسّع عليّ رزقي"
    }
  },
  // اليوم 43
  {
    story: {
      prophet: "حمزة بن عبد المطلب",
      text: "لما أسلم حمزة، قال: أشهد أنك رسول الله.",
      lesson: "الشجاعة في الحق."
    },
    name: {
      arabic: "الْحَكِيمُ",
      meaning: "الذي يحكم بالحق",
      dua: "يا حكيم، احكم لي بالخير"
    }
  },
  // اليوم 44
  {
    story: {
      prophet: "جعفر بن أبي طالب",
      text: "لما هاجر جعفر إلى الحبشة، خطب أمام النجاشي عن الإسلام.",
      lesson: "الدعوة بالحكمة."
    },
    name: {
      arabic: "الْوَدُودُ",
      meaning: "الذي يحب عباده الصالحين",
      dua: "يا ودود، اجعلني من أحبائك"
    }
  },
  // اليوم 45
  {
    story: {
      prophet: "خالد بن الوليد",
      text: "لما أسلم خالد، قال: الحمد لله الذي هداني للإسلام.",
      lesson: "الفرح بالهداية."
    },
    name: {
      arabic: "الْمَجِيدُ",
      meaning: "الذي له المجد الكامل",
      dua: "يا مجيد، مجّدني بطاعتك"
    }
  },
  // اليوم 46
  {
    story: {
      prophet: "سلمان الفارسي",
      text: "سافر سلمان من فارس إلى المدينة seeking النبي ﷺ.",
      lesson: "السعي وراء العلم."
    },
    name: {
      arabic: "الْبَاعِثُ",
      meaning: "الذي يبعث الخلق يوم القيامة",
      dua: "يا باعث، ابعثني يوم القيامة آمناً"
    }
  },
  // اليوم 47
  {
    story: {
      prophet: "أبو ذر الغفاري",
      text: "كان أبو ذر من أول من أسلم، وكان صادقاً في إسلامه.",
      lesson: "الصدق في الدين."
    },
    name: {
      arabic: "الشَّهِيدُ",
      meaning: "الذي يشهد على كل شيء",
      dua: "يا شهيد، اشهد لي يوم القيامة"
    }
  },
  // اليوم 48
  {
    story: {
      prophet: "أبي بن كعب",
      text: "كان أبي من أفضل قراء القرآن في الأمة.",
      lesson: "تعلم القرآن وتعليمه."
    },
    name: {
      arabic: "الْحَقُّ",
      meaning: "الذي هو الحق",
      dua: "يا حق، اجعلني من أهل الحق"
    }
  },
  // اليوم 49
  {
    story: {
      prophet: "معاذ بن جبل",
      text: "لما بعثه النبي ﷺ إلى اليمن، قال: أتقرب إلى الله بما تقرب به.",
      lesson: "الفقه في الدين."
    },
    name: {
      arabic: "الْوَكِيلُ",
      meaning: "الذي يتولى أمور عباده",
      dua: "يا وكيل، توكلت عليك"
    }
  },
  // اليوم 50
  {
    story: {
      prophet: "عبد الله بن عباس",
      text: "دعا له النبي ﷺ: اللهم فقهه في الدين.",
      lesson: "دعاء الوالدين والمعلمين."
    },
    name: {
      arabic: "الْقَوِيُّ",
      meaning: "الذي له القوة الكاملة",
      dua: "يا قوي، قوّني على طاعتك"
    }
  },
  // اليوم 51
  {
    story: {
      prophet: "عبد الله بن الزبير",
      text: "لما حُوصر ابن الزبير في مكة، صبر حتى استشهد.",
      lesson: "الصبر على البلاء."
    },
    name: {
      arabic: "الْمَتِينُ",
      meaning: "الذي له القوة الشديدة",
      dua: "يا متين، متّن إيماني"
    }
  },
  // اليوم 52
  {
    story: {
      prophet: "عمر بن عبد العزيز",
      text: "لما ولي عمر الخلافة، بكى وقال: اللهم إني أخاف أن أظلم.",
      lesson: "الخوف من المسؤولية."
    },
    name: {
      arabic: "الْوَلِيُّ",
      meaning: "الذي يتولى المؤمنين",
      dua: "يا وليّ، تولّ أمري"
    }
  },
  // اليوم 53
  {
    story: {
      prophet: "الحسن البصري",
      text: "كان الحسن يقول: الدنيا دار ممرّ، والآخرة دار مقرّ.",
      lesson: "الزهد في الدنيا."
    },
    name: {
      arabic: "الْحَمِيدُ",
      meaning: "الذي يستحق الحمد",
      dua: "يا حميد، اجعلني من حامديك"
    }
  },
  // اليوم 54
  {
    story: {
      prophet: "مالك بن دينار",
      text: "كان مالك يقول: ما ضرب عبد بعقوبة أعظم من قسوة القلب.",
      lesson: "الخشوع في الصلاة."
    },
    name: {
      arabic: "الْمُحْصِي",
      meaning: "الذي أحصى كل شيء",
      dua: "يا محصي، احصِ لي حسناتي"
    }
  },
  // اليوم 55
  {
    story: {
      prophet: "الفضيل بن عياض",
      text: "لما تاب الفضيل، قال: اللهم إني تبت إليك توبة نصوحاً.",
      lesson: "التوبة النصوح."
    },
    name: {
      arabic: "الْمُبْدِئُ",
      meaning: "الذي بدأ الخلق",
      dua: "يا مبدئ، ابدأ بي الخير"
    }
  },
  // اليوم 56
  {
    story: {
      prophet: "سفيان الثوري",
      text: "كان سفيان يقول: من عرف نفسه عرف ربه.",
      lesson: "معرفة النفس."
    },
    name: {
      arabic: "الْمُعِيدُ",
      meaning: "الذي يعيد الخلق",
      dua: "يا معيد، أعدني إلى طاعتك"
    }
  },
  // اليوم 57
  {
    story: {
      prophet: "الإمام الشافعي",
      text: "قال الشافعي: العلم ما قال الله، قال رسوله، قال الصحابة.",
      lesson: "الالتزام بالكتاب والسنة."
    },
    name: {
      arabic: "الْمُحْيِي",
      meaning: "الذي يحيي الموتى",
      dua: "يا محيي، أحيِ قلبي بذكرك"
    }
  },
  // اليوم 58
  {
    story: {
      prophet: "الإمام أحمد",
      text: "لما عُذّب الإمام أحمد في فتنة خلق القرآن، صبر.",
      lesson: "الثبات على العقيدة."
    },
    name: {
      arabic: "الْمُمِيتُ",
      meaning: "الذي يميت الخلق",
      dua: "يا مميت، أمتني على الإسلام"
    }
  },
  // اليوم 59
  {
    story: {
      prophet: "الإمام البخاري",
      text: "صنّف البخاري صحيحه في 16 سنة، وانتقى من 600 ألف حديث.",
      lesson: "الدقة في العلم."
    },
    name: {
      arabic: "الْحَيُّ",
      meaning: "الذي له الحياة الكاملة",
      dua: "يا حيّ، أحيِ قلبي بطاعتك"
    }
  },
  // اليوم 60
  {
    story: {
      prophet: "الإمام مسلم",
      text: "صنّف مسلم صحيحه، وقال: ما وضعت فيه حديثاً إلا بحجة.",
      lesson: "الأمانة في النقل."
    },
    name: {
      arabic: "الْقَيُّومُ",
      meaning: "الذي قام بنفسه",
      dua: "يا قيّوم، أقم قلبي على دينك"
    }
  },
  // اليوم 61
  {
    story: {
      prophet: "ابن تيمية",
      text: "لما سُجن ابن تيمية، قال: ما يصنع أعدائي بي؟ أنا جنتي وبستاني في صدري.",
      lesson: "الرضا بقضاء الله."
    },
    name: {
      arabic: "الْوَاجِدُ",
      meaning: "الذي يجد كل شيء",
      dua: "يا واجد، أوجد لي حلاً"
    }
  },
  // اليوم 62
  {
    story: {
      prophet: "ابن القيم",
      text: "قال ابن القيم: القلب لا يصلح إلا بالإقبال على الله.",
      lesson: "الإقبال على الله."
    },
    name: {
      arabic: "الْمَاجِدُ",
      meaning: "الذي له المجد الكامل",
      dua: "يا ماجد، مجّدني بطاعتك"
    }
  },
  // اليوم 63
  {
    story: {
      prophet: "ابن كثير",
      text: "صنّف ابن كثير تفسيره، وقال: التفسير بالقرآن ثم بالسنة.",
      lesson: "العلم النافع."
    },
    name: {
      arabic: "الْأَحَدُ",
      meaning: "المنفرد بالكمال",
      dua: "يا أحد، اجعلني مخلصاً لك"
    }
  },
  // اليوم 64
  {
    story: {
      prophet: "النووي",
      text: "صنّف النووي رياض الصالحين، وقال: كل حديث فيه صحيح.",
      lesson: "العمل بالحديث."
    },
    name: {
      arabic: "الصَّمَدُ",
      meaning: "المقصود في الحوائج",
      dua: "يا صمد، أقصدك في كل حاجة"
    }
  },
  // اليوم 65
  {
    story: {
      prophet: "ابن حجر",
      text: "صنّف ابن حجر فتح الباري، شرحاً لصحيح البخاري.",
      lesson: "خدمة العلم."
    },
    name: {
      arabic: "الْقَادِرُ",
      meaning: "الذي له القدرة الكاملة",
      dua: "يا قادر، أقدرني على الخير"
    }
  },
  // اليوم 66
  {
    story: {
      prophet: "السيوطي",
      text: "صنّف السيوطي الإتقان في علوم القرآن.",
      lesson: "علوم القرآن."
    },
    name: {
      arabic: "الْمُقْتَدِرُ",
      meaning: "الذي له القدرة التامة",
      dua: "يا مقتدر، أقدرني على طاعتك"
    }
  },
  // اليوم 67
  {
    story: {
      prophet: "ابن رجب",
      text: "صنّف ابن رجب جامع العلوم والحكم.",
      lesson: "جمع العلم."
    },
    name: {
      arabic: "الْمُقَدِّمُ",
      meaning: "الذي يقدم من يشاء",
      dua: "يا مقدّم، قدّمني على الخير"
    }
  },
  // اليوم 68
  {
    story: {
      prophet: "ابن قدامة",
      text: "صنّف ابن قدامة المغني في الفقه.",
      lesson: "الفقه في الدين."
    },
    name: {
      arabic: "الْمُؤَخِّرُ",
      meaning: "الذي يؤخر من يشاء",
      dua: "يا مؤخر، أخّر عني الشر"
    }
  },
  // اليوم 69
  {
    story: {
      prophet: "الغزالي",
      text: "صنّف الغزالي إحياء علوم الدين.",
      lesson: "إحياء القلب."
    },
    name: {
      arabic: "الْأَوَّلُ",
      meaning: "الذي ليس قبله شيء",
      dua: "يا أول، اجعلك أول همي"
    }
  },
  // اليوم 70
  {
    story: {
      prophet: "ابن خلدون",
      text: "صنّف ابن خلدون المقدمة في التاريخ.",
      lesson: "التفكر في التاريخ."
    },
    name: {
      arabic: "الْآخِرُ",
      meaning: "الذي ليس بعده شيء",
      dua: "يا آخر، اجعلك آخر همي"
    }
  },
  // اليوم 71
  {
    story: {
      prophet: "ابن بطوطة",
      text: "سافر ابن بطوطة في الأرض، ورأى عجائب الخلق.",
      lesson: "السفر للتعلم."
    },
    name: {
      arabic: "الظَّاهِرُ",
      meaning: "الذي ظهر فوق كل شيء",
      dua: "يا ظاهر، أظهر لي الحق"
    }
  },
  // اليوم 72
  {
    story: {
      prophet: "ابن سينا",
      text: "صنّف ابن سينا القانون في الطب.",
      lesson: "العلم النافع."
    },
    name: {
      arabic: "الْبَاطِنُ",
      meaning: "الذي بطن في كل شيء",
      dua: "يا باطن، أبطن في قلبي الإيمان"
    }
  },
  // اليوم 73
  {
    story: {
      prophet: "الرازي",
      text: "صنّف الرازي مفاتيح الغيب في التفسير.",
      lesson: "التفسير العميق."
    },
    name: {
      arabic: "الْوَالِي",
      meaning: "الذي يتولى الخلائق",
      dua: "يا والي، تولّ أمري"
    }
  },
  // اليوم 74
  {
    story: {
      prophet: "ابن رشد",
      text: "صنّف ابن رشد فصل المقال بين الحكمة والشريعة.",
      lesson: "التوفيق بين العلم والدين."
    },
    name: {
      arabic: "الْمُتَعَالِي",
      meaning: "المتعالي عن صفات الخلق",
      dua: "يا متعالِ، تعالَ عن كل نقص"
    }
  },
  // اليوم 75
  {
    story: {
      prophet: "ابن عربي",
      text: "صنّف ابن عربي الفتوحات المكية.",
      lesson: "الفتوحات الروحية."
    },
    name: {
      arabic: "الْبَرُّ",
      meaning: "الذي يبرّ بعباده",
      dua: "يا برّ، أبرّ بي"
    }
  },
  // اليوم 76
  {
    story: {
      prophet: "ابن عطاء الله",
      text: "صنّف ابن عطاء الله الحكم العطائية.",
      lesson: "الحكم الروحية."
    },
    name: {
      arabic: "التَّوَّابُ",
      meaning: "الذي يقبل التوبة",
      dua: "يا توّاب، تقبل توبتي"
    }
  },
  // اليوم 77
  {
    story: {
      prophet: "ابن عجيبة",
      text: "صنّف ابن عجيبة الإبريز في تفسير القرآن.",
      lesson: "تفسير القرآن."
    },
    name: {
      arabic: "الْمُنْتَقِمُ",
      meaning: "الذي ينتقم من الظالمين",
      dua: "يا منتقم، انتقم لي من الظالمين"
    }
  },
  // اليوم 78
  {
    story: {
      prophet: "ابن قيم الجوزية",
      text: "صنّف ابن قيم مدارج السالكين.",
      lesson: "السلوك إلى الله."
    },
    name: {
      arabic: "الْعَفُوُّ",
      meaning: "الذي يعفو عن الذنوب",
      dua: "يا عفو، اعفُ عني"
    }
  },
  // اليوم 79
  {
    story: {
      prophet: "ابن رجب الحنبلي",
      text: "صنّف ابن رجب لطائف المعارف.",
      lesson: "المعارف الروحية."
    },
    name: {
      arabic: "الرَّؤُوفُ",
      meaning: "الذي له الرأفة الكاملة",
      dua: "يا رؤوف، ارفق بي"
    }
  },
  // اليوم 80
  {
    story: {
      prophet: "ابن تيمية الحراني",
      text: "صنّف ابن تيمية مجموع الفتاوى.",
      lesson: "الفتاوى الشرعية."
    },
    name: {
      arabic: "مَالِكُ الْمُلْكِ",
      meaning: "الذي يملك كل شيء",
      dua: "يا مالك الملك، املك قلبي"
    }
  },
  // اليوم 81
  {
    story: {
      prophet: "ابن حجر العسقلاني",
      text: "صنّف ابن حجر الإصابة في معرفة الصحابة.",
      lesson: "معرفة الصحابة."
    },
    name: {
      arabic: "ذُو الْجَلَالِ وَالْإِكْرَامِ",
      meaning: "الذي له الجلال والإكرام",
      dua: "يا ذا الجلال والإكرام، أكرمني"
    }
  },
  // اليوم 82
  {
    story: {
      prophet: "السيوطي جلال الدين",
      text: "صنّف السيوطي تفسير الجلالين.",
      lesson: "التفسير الميسر."
    },
    name: {
      arabic: "الْمُقْسِطُ",
      meaning: "الذي يحكم بالعدل",
      dua: "يا مقسط، اقسط لي بالخير"
    }
  },
  // اليوم 83
  {
    story: {
      prophet: "ابن كثير الدمشقي",
      text: "صنّف ابن كثير البداية والنهاية في التاريخ.",
      lesson: "التاريخ الإسلامي."
    },
    name: {
      arabic: "الْجَامِعُ",
      meaning: "الذي يجمع الخلق",
      dua: "يا جامع، اجمعني بالصالحين"
    }
  },
  // اليوم 84
  {
    story: {
      prophet: "الذهبي",
      text: "صنّف الذهبي تاريخ الإسلام.",
      lesson: "تاريخ المسلمين."
    },
    name: {
      arabic: "الْغَنِيُّ",
      meaning: "الذي غني عن الخلق",
      dua: "يا غني، أغنني بطاعتك"
    }
  },
  // اليوم 85
  {
    story: {
      prophet: "ابن خلكان",
      text: "صنّف ابن خلكان وفيات الأعيان.",
      lesson: "تراجم العلماء."
    },
    name: {
      arabic: "الْمُغْنِي",
      meaning: "الذي يغني من يشاء",
      dua: "يا مغنِ، أغنني عن سؤال الخلق"
    }
  },
  // اليوم 86
  {
    story: {
      prophet: "ابن الأثير",
      text: "صنّف ابن الأثير الكامل في التاريخ.",
      lesson: "التاريخ الشامل."
    },
    name: {
      arabic: "الْمَانِعُ",
      meaning: "الذي يمنع ما يشاء",
      dua: "يا مانع، امنع عني الشر"
    }
  },
  // اليوم 87
  {
    story: {
      prophet: "ابن منظور",
      text: "صنّف ابن منظور لسان العرب في اللغة.",
      lesson: "اللغة العربية."
    },
    name: {
      arabic: "الضَّارُّ",
      meaning: "الذي يضر من يشاء",
      dua: "يا ضار، لا تضرني"
    }
  },
  // اليوم 88
  {
    story: {
      prophet: "ابن قتيبة",
      text: "صنّف ابن قتيبة عيون الأخبار.",
      lesson: "الأخبار المفيدة."
    },
    name: {
      arabic: "النَّافِعُ",
      meaning: "الذي ينفع من يشاء",
      dua: "يا نافع، انفعني بالعلم"
    }
  },
  // اليوم 89
  {
    story: {
      prophet: "ابن عبد ربه",
      text: "صنّف ابن عبد ربه العقد الفريد.",
      lesson: "الأدب العربي."
    },
    name: {
      arabic: "النُّورُ",
      meaning: "الذي نور السماوات والأرض",
      dua: "يا نور، نور قلبي"
    }
  },
  // اليوم 90
  {
    story: {
      prophet: "ابن حزم",
      text: "صنّف ابن حزم طوق الحمامة في المحبة.",
      lesson: "المحبة في الله."
    },
    name: {
      arabic: "الْهَادِي",
      meaning: "الذي يهدي من يشاء",
      dua: "يا هادي، اهدني إلى الصراط المستقيم"
    }
  },
  // اليوم 91
  {
    story: {
      prophet: "ابن حزم الأندلسي",
      text: "صنّف ابن حزم المحلى في الفقه.",
      lesson: "الفقه الظاهري."
    },
    name: {
      arabic: "الْبَدِيعُ",
      meaning: "الذي أبدع الخلق",
      dua: "يا بديع، ابدع لي حلاً"
    }
  },
  // اليوم 92
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: أحببت العلم فأتاني، وأحببت المال فهرب مني.",
      lesson: "حب العلم."
    },
    name: {
      arabic: "الْبَاقِي",
      meaning: "الذي له البقاء الدائم",
      dua: "يا باقي، أبقِ لي الإيمان"
    }
  },
  // اليوم 93
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: من طلب الدنيا بالعلم، فقد خسر.",
      lesson: "إخلاص العلم."
    },
    name: {
      arabic: "الْوَارِثُ",
      meaning: "الذي يرث الخلائق",
      dua: "يا وارث، ارثني بالجنة"
    }
  },
  // اليوم 94
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: الصبر مفتاح الفرج.",
      lesson: "الصبر."
    },
    name: {
      arabic: "الرَّشِيدُ",
      meaning: "الذي يرشد من يشاء",
      dua: "يا رشيد، ارشدني إلى الخير"
    }
  },
  // اليوم 95
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: من عرف نفسه، عرف ربه.",
      lesson: "معرفة النفس."
    },
    name: {
      arabic: "الصَّبُورُ",
      meaning: "الذي لا يعجل بالعقوبة",
      dua: "يا صبور، صبرني على طاعتك"
    }
  },
  // اليوم 96
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: العلم نور، والجهل ظلام.",
      lesson: "فضل العلم."
    },
    name: {
      arabic: "الرَّحْمَنُ",
      meaning: "ذو الرحمة الواسعة",
      dua: "يا رحمن، ارحم والديّ"
    }
  },
  // اليوم 97
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: من طلب العُلا، سهر الليالي.",
      lesson: "الجد والاجتهاد."
    },
    name: {
      arabic: "الْمَلِكُ",
      meaning: "المتصرف في كل شيء",
      dua: "يا ملك، اجعلني من عبادك المكرمين"
    }
  },
  // اليوم 98
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: الصديق من صدقك في الشدة.",
      lesson: "الصداقة الحقيقية."
    },
    name: {
      arabic: "الْقُدُّوسُ",
      meaning: "المنزه عن كل نقص",
      dua: "يا قدوس، قدّس قلبي"
    }
  },
  // اليوم 99
  {
    story: {
      prophet: "ابن حزم",
      text: "قال ابن حزم: من توكل على الله، كفاه.",
      lesson: "التوكل على الله."
    },
    name: {
      arabic: "السَّلَامُ",
      meaning: "الذي يسلم عباده",
      dua: "يا سلام، سلمني من كل شر"
    }
  }
];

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
    var q=quotes[dayNum%quotes.length];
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
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();

/* ═══ إلغاء Service Worker القديم ═══ */
if('serviceWorker' in navigator){
  navigator.serviceWorker.getRegistrations().then(function(regs){regs.forEach(function(r){r.unregister();});});
  if(window.caches)caches.keys().then(function(k){k.forEach(function(n){caches.delete(n);});});
}
})();
