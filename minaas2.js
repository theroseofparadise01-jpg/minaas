/* ═══ مِئناس — النسخة النهائية المستقرة ═══ */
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

function toast(m){
  var t=$("#toast");
  if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t);}
  t.textContent=m;t.classList.add("show");
  clearTimeout(window.__tt);
  window.__tt=setTimeout(function(){t.classList.remove("show");},2500);
}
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
var kind="morning";

var RECITERS={
  alafasy:["مشاري العفاسي","https://server8.mp3quran.net/afs/"],
  mahermuaiqly:["ماهر المعيقلي","https://server12.mp3quran.net/maher/"],
  yasser:["ياسر الدوسري","https://server11.mp3quran.net/yasser/"]
};

var SURAHS=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"];

var CITIES={"طرابلس":[32.8872,13.1913],"بنغازي":[32.1167,20.0667],"مصراتة":[32.3754,15.0925],"الزاوية":[32.7522,12.7278],"سرت":[31.2089,16.5887],"سبها":[27.0377,14.4283]};
var currentCity="طرابلس";

var BADGES=[["📖","أول قراءة",function(){return !!localStorage.getItem("minaas-bm");}],["📿","33 تسبيحة",function(){return count>=33;}],["💯","100 تسبيحة",function(){return count>=100;}]];

var surahs=[],prayerT=null;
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
        tab.classList.add("active");
        kind=tab.dataset.kind;
        renderAdhkar();
      };
    });
  }
  renderAdhkar();
}

function renderAdhkar(){
  var list=$("#dhikrList");
  if(!list)return;
  list.className="adhkar-list";
  list.innerHTML=(dhikrData[kind]||[]).map(function(d){
    return '<article class="adhkar-card"><div class="adhkar-text">'+d.text+'</div><div class="adhkar-actions"><button class="adhkar-btn count-btn" data-max="'+d.count+'"><span class="count-display-box">٠ / '+AR(d.count)+'</span></button></div></article>';
  }).join("");
  list.querySelectorAll(".count-btn").forEach(function(btn){
    var c=0;
    var mx=parseInt(btn.dataset.max);
    var dp=btn.querySelector(".count-display-box");
    btn.onclick=function(){
      if(c>=mx)return;
      c++;
      dp.textContent=AR(c)+' / '+AR(mx);
      buzz(15);
      if(c===mx){
        btn.classList.add('completed');
        dp.style.background='#d4a5a5';
        dp.style.color='#3d5575';
        toast("✓ أتممت الذكر");
        checkBadges();
      }
    };
  });
}

/* ═══ المسبحة ═══ */
function initTasbih(){
  var cb=$("#countBtn");
  if(cb)cb.onclick=function(){
    count++;
    buzz(18);
    var c=$("#counter");
    if(c)c.textContent=AR(String(count).padStart(2,"0"));
    var p=$("#tasbihPhrase");
    if(p)p.textContent=phrases[pi];
    localStorage.setItem("minaas-count",count);
    if(count%33===0)toast("تقبّل الله 🌿");
    checkBadges();
  };
  var rc=$("#resetCount");
  if(rc)rc.onclick=function(){
    count=0;
    var c=$("#counter");
    if(c)c.textContent="٠٠";
    toast("تمت إعادة العدّ");
  };
  var np=$("#nextPhrase");
  if(np)np.onclick=function(){
    pi=(pi+1)%phrases.length;
    var p=$("#tasbihPhrase");
    if(p)p.textContent=phrases[pi];
  };
  var c=$("#counter");
  if(c)c.textContent=AR(String(count).padStart(2,"0"));
  var p=$("#tasbihPhrase");
  if(p)p.textContent=phrases[pi];
}

/* ═══ القرآن ═══ */
function loadSurahs(){
  if(surahs.length){drawSurahList(surahs);return;}
  var el=$("#surahList");
  if(!el)return;
  el.innerHTML='<div class="empty-state">جاري التحميل...</div>';
  fetch(QAPI+"/surah?t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    surahs=j.data;
    drawSurahList(surahs);
  }).catch(function(){el.innerHTML='<div class="empty-state">تعذّر التحميل.</div>';});
}

function drawSurahList(list){
  var el=$("#surahList");
  if(!el)return;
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
  if(bb)bb.onclick=function(){
    $("#surahReader").hidden=true;
    $("#quranMainView").hidden=false;
    checkBookmark();
  };
  var cm=$("#closeAyahModal");
  if(cm)cm.onclick=function(){$("#ayahModal").hidden=true;};
  checkBookmark();
}

function openSurah(n,highlightAyah){
  var s=surahs.find(function(x){return x.number===n;});
  if(!s)return;
  $("#quranMainView").hidden=true;
  $("#surahReader").hidden=false;
  $("#surahTitle").textContent=s.name;
  $("#surahText").innerHTML='<div class="empty-state">جاري التحميل...</div>';
  fetch(QAPI+"/surah/"+n+"/editions/quran-uthmani,ar.muyassar?t="+Date.now()).then(function(r){return r.json();}).then(function(j){
    var textData=j.data[0].ayahs;
    var tafsirData=j.data[1].ayahs;
    $("#surahText").innerHTML=textData.map(function(a,i){
      var key=n+":"+a.numberInSurah;
      var savedColor=ayahColors[key]?'style="background:'+ayahColors[key]+';padding:2px 4px;border-radius:4px;"':'';
      var hl=(highlightAyah&&a.numberInSurah===highlightAyah)?'style="background:#fef08a;padding:2px 4px;border-radius:4px;"':'';
      return '<span class="ayah" data-surah="'+n+'" data-ayah="'+a.numberInSurah+'" data-text="'+a.text.replace(/"/g,'&quot;')+'" data-tafsir="'+(tafsirData[i]?tafsirData[i].text:'').replace(/"/g,'&quot;')+'" '+savedColor+hl+' onclick="showAyahModal(this)">'+a.text+' <span class="ayah-num">'+AR(a.numberInSurah)+'</span></span>';
    }).join("");
    if(highlightAyah){
      setTimeout(function(){
        var el=document.querySelector('.ayah[data-ayah="'+highlightAyah+'"]');
        if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
      },400);
    }
    localStorage.setItem("minaas-bm","1");
  }).catch(function(){
    $("#surahText").innerHTML='<div class="empty-state">فشل التحميل.</div>';
  });
}

window.showAyahModal=function(el){
  lastAyahEl=el;
  var surahNum=el.dataset.surah;
  var ayahNum=el.dataset.ayah;
  var tafsir=el.dataset.tafsir;
  var sName=surahs.find(function(x){return x.number==surahNum}).name;
  $("#modalAyahTitle").textContent="الآية "+AR(ayahNum);
  $("#modalTafsirText").textContent=tafsir||"التفسير غير متوفر";
  $("#ayahModal").hidden=false;
  $("#modalBookmarkBtn").onclick=function(){
    localStorage.setItem("minaas-bookmark",JSON.stringify({surah:sName.replace("سُورَةُ ",""),ayah:ayahNum,surahNum:surahNum}));
    toast("🔖 تم حفظ علامة الوقوف");
    $("#ayahModal").hidden=true;
    checkBookmark();
  };
  // أزرار الهايلايت
  setTimeout(function(){
    var colorsDiv=$("#enhancedColorsDiv");
    if(!colorsDiv){
      colorsDiv=document.createElement('div');
      colorsDiv.id='enhancedColorsDiv';
      colorsDiv.style.cssText='display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;padding-top:12px;border-top:1px solid var(--line);';
      var modalBox=document.querySelector('#ayahModal > div');
      if(modalBox){
        modalBox.appendChild(colorsDiv);
        var colors=[
          {name:'🟡 أصفر',color:'#fef08a'},
          {name:'🟢 أخضر',color:'#d1fae5'},
          {name:'🩷 وردي',color:'#fce7f3'},
          {name:'⚪ إزالة',color:''}
        ];
        colors.forEach(function(c){
          var btn=document.createElement('button');
          btn.className='soft-btn';
          btn.textContent=c.name;
          btn.style.cssText='padding:8px 12px;font-size:13px;flex:1;min-width:80px;';
          btn.onclick=function(){
            setAyahColor(c.color);
          };
          colorsDiv.appendChild(btn);
        });
      }
    }
  },100);
};

window.setAyahColor=function(color){
  if(!lastAyahEl){toast("افتح آية أولاً");return;}
  var key=lastAyahEl.dataset.surah+":"+lastAyahEl.dataset.ayah;
  if(color){
    ayahColors[key]=color;
    lastAyahEl.style.background=color;
    lastAyahEl.style.padding="2px 4px";
    lastAyahEl.style.borderRadius="4px";
  }else{
    delete ayahColors[key];
    lastAyahEl.style.background="";
    lastAyahEl.style.padding="";
    lastAyahEl.style.borderRadius="";
  }
  localStorage.setItem("minaas-ayah-colors",JSON.stringify(ayahColors));
  $("#ayahModal").hidden=true;
  toast(color?"🎨 تم تلوين الآية":"أُزيل اللون");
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
    sel.id="citySel";
    sel.className="adhan-select";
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
    prayerT=j.data.timings;
    renderPrayer();
  }).catch(function(){
    var el=$("#prayerTimesList");
    if(el)el.innerHTML='<div class="empty-state">تعذّر جلب المواقيت</div>';
  });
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
  var nc=$("#nextPrayerCount");
  if(nc){var h=Math.floor(md/60),m=md%60;nc.textContent=AR(String(h).padStart(2,"0"))+":"+AR(String(m).padStart(2,"0"));}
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
}

/* ═══ الإنجازات ═══ */
function checkBadges(){
  var earned=JSON.parse(localStorage.getItem("minaas-badges")||"[]");
  BADGES.forEach(function(b){
    if(earned.indexOf(b[1])===-1&&b[2]()){
      earned.push(b[1]);
      localStorage.setItem("minaas-badges",JSON.stringify(earned));
      toast("🎉 "+b[1]);
    }
  });
}

/* ═══ التهيئة ═══ */
function init(){
  initAdhkar();
  initTasbih();
  initQuran();
  initPrayer();
  initQibla();
  var tt=$("#themeToggle");
  if(tt)tt.onclick=function(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));};
  var ttop=$("#themeTop");
  if(ttop)ttop.onclick=function(){document.body.classList.toggle("dark");localStorage.setItem("minaas-dark",document.body.classList.contains("dark"));};
  if(localStorage.getItem("minaas-dark")==="true")document.body.classList.add("dark");
  var td=$("#todayDate");
  if(td)td.textContent=new Intl.DateTimeFormat("ar",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
  setInterval(checkBadges,30000);
  console.log("✅ مِئناس شغال");
  var nb=$("#notifyBtn");
  if(nb)nb.onclick=function(){
    if('Notification' in window){
      Notification.requestPermission().then(function(p){
        toast(p==='granted'?"✅ تم تفعيل التنبيهات":"تم رفض التنبيهات");
      });
    }
  };
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
