/* ============================================================
   CarTimeline — aplikacja: routing, widoki, oś czasu, detale
   ============================================================ */
(function(){
  "use strict";
  var CT=window.CT;
  var CATS=CT.CATS, BRANDS=CT.BRANDS, CATALOG=CT.CATALOG;
  var enc=CT.enc;

  var Y0=1970, Y1=2027, PPY=34;
  var W=(Y1-Y0)*PPY;
  var x=function(y){return (y-Y0)*PPY};
  var ROWS=5;

  var VS_PAIRS=[
    {label:"Flagowce",mb:"S",bmw:"7"},
    {label:"Klasa średnia-wyższa",mb:"E",bmw:"5"},
    {label:"Kompaktowe sedany",mb:"C",bmw:"3"},
    {label:"SUV-y klasy wyższej",mb:"GLE",bmw:"X5"}
  ];

  /* ================= POMOCNICZE ================= */
  function pl(n,one,few,many){
    if(n===1)return one;
    var m=n%10,h=n%100;
    if(m>=2&&m<=4&&(h<12||h>14))return few;
    return many;
  }
  function laneOf(bk,cls){
    var found=null;
    BRANDS[bk].lanes.forEach(function(l){if(l.cls===cls)found=l});
    return found;
  }
  function eventsOf(bk,cls){
    return BRANDS[bk].events.filter(function(e){return e.cls===cls});
  }
  function mediaLinks(brandKey,gen,title){
    var b=BRANDS[brandKey];
    var q=b.name+" "+gen+" "+title;
    return '<div class="links">'+
      '<a class="lnk" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+enc(q)+'">▶ Wideo <span>YouTube</span></a>'+
      '<a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q='+enc(q)+'">🖼 Zdjęcia <span>Grafika Google</span></a>'+
      '<a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/search?q=site:'+b.press+'+'+enc(gen+" "+title)+'">📄 Prasa i dokumentacja <span>'+b.press+'</span></a>'+
      '</div>';
  }
  /* tytuły artykułów Wikipedii dla generacji; GEN_WIKI nadpisuje
     przypadki, w których kod nadwozia nie ma własnego artykułu */
  var GEN_WIKI={
    C190:["Mercedes-AMG_GT","Mercedes-Benz_C190"],
    C192:["Mercedes-AMG_GT_(C192)","Mercedes-AMG_GT"],
    V167:["Mercedes-Benz_V167","Mercedes-Benz_GLE-Class","Mercedes-Benz_GLE"],
    X167:["Mercedes-Benz_X167","Mercedes-Benz_GLS-Class","Mercedes-Benz_GLS"]
  };
  function wikiTitles(bk,code,cls){
    if(GEN_WIKI[code])return GEN_WIKI[code];
    if(bk==="mb"){
      var cn={S:"S-Class",E:"E-Class",C:"C-Class",CLS:"CLS-Class",GLE:"M-Class",GLS:"GL-Class",GT:"AMG_GT"}[cls];
      return ["Mercedes-Benz_"+code,"Mercedes-Benz_"+cn+"_("+code+")","Mercedes-Benz_"+cn];
    }
    var sn={"7":"7_Series","5":"5_Series","3":"3_Series",X5:"X5"}[cls];
    return ["BMW_"+code,"BMW_"+sn+"_("+code+")","BMW_"+sn];
  }
  function catTag(e){
    var t=CATS[e.cat].name;
    if(e.sub&&CATS[e.cat].subs[e.sub])t+=" · "+CATS[e.cat].subs[e.sub];
    return t;
  }

  /* ===== mapowanie: element z tabeli zmian → frazy do zdjęć elementu =====
     commons — fraza do wyszukiwarki Wikimedia Commons,
     wiki    — wzorzec nazwy pliku w artykule Wikipedii danej generacji,
     gq      — polska fraza do Grafiki Google (gdy brak wolnego zdjęcia). */
  var ELEMENT_TERMS=[
    {re:/reflektor|światł|ksenon|multibeam|laser|ringi|kierunkowskaz/i,
     commons:"headlight",wiki:/headlamp|headlight|scheinwerfer|angel eyes|xenon|licht/i,gq:"reflektory lampy przednie"},
    {re:/lampy tylne|tył|klapa|bagażnik/i,
     commons:"rear",wiki:/rear|heck|tail/i,gq:"lampy tylne"},
    {re:/atrapa|grill|nerki/i,
     commons:"grille",wiki:/grille|front/i,gq:"grill atrapa"},
    {re:/zderzak|pas przedni|przód/i,
     commons:"front",wiki:/front/i,gq:"zderzak przedni"},
    {re:/kierownic/i,
     commons:"steering wheel",wiki:/steering|lenkrad/i,gq:"kierownica"},
    {re:/zegary|kokpit/i,
     commons:"interior",wiki:/instrument|tacho|cockpit|interior|innenraum|dashboard/i,gq:"zegary licznik kokpit"},
    {re:/wnętrz|deska|multimedia|ekran|idrive|mbux|comand|konsola|nawigacja/i,
     commons:"interior",wiki:/interior|innenraum|cockpit|dashboard|armaturenbrett/i,gq:"wnętrze deska rozdzielcza ekran"},
    {re:/fotele/i,commons:"seats",wiki:/seat|sitz/i,gq:"fotele"},
    {re:/silnik/i,commons:"engine",wiki:/engine|motor/i,gq:"silnik komora silnika"},
    {re:/koła|felgi/i,commons:"wheel",wiki:/wheel|felge/i,gq:"felgi"}
  ];
  function termFor(label){
    for(var i=0;i<ELEMENT_TERMS.length;i++)if(ELEMENT_TERMS[i].re.test(label))return ELEMENT_TERMS[i];
    return null;
  }
  /* to samo dla premier technologii (punktów na osi) — wg kategorii */
  var EVENT_TERMS={
    lampy:{commons:"headlight",wiki:/headlamp|headlight|scheinwerfer|licht/i,gq:"reflektory"},
    zegary:{commons:"interior",wiki:/instrument|tacho|cockpit|interior|innenraum|dashboard/i,gq:"zegary kokpit"},
    ekrany:{commons:"interior",wiki:/interior|innenraum|cockpit|dashboard|screen|display/i,gq:"ekran multimedia wnętrze"},
    audio:{commons:null,wiki:/speaker|burmester|bowers|audio|interior|innenraum/i,gq:"głośniki system audio"},
    komfort:{commons:"interior",wiki:/interior|innenraum|seat|sitz/i,gq:"wnętrze"}
  };
  function eventTerm(e){
    var t=EVENT_TERMS[e.cat];
    if(!t)return null;
    if(e.cat==="audio")return{commons:e.title.split(" ")[0],wiki:t.wiki,gq:t.gq};
    return t;
  }

  /* ================= LOGA ================= */
  var LOGOS={
    mb:'<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M24 3.5V24m0 0 17.8 10.6M24 24 6.2 34.6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    bmw:'<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M24 24V7.5A16.5 16.5 0 0 0 7.5 24H24Z" fill="currentColor" opacity=".78"/><path d="M24 24h16.5A16.5 16.5 0 0 1 24 40.5V24Z" fill="currentColor" opacity=".78"/><path d="M24 5.5v37M5.5 24h37" stroke="currentColor" stroke-width="1.6"/></svg>',
    vs:'<svg class="logo" viewBox="0 0 48 48" aria-hidden="true"><circle cx="17" cy="24" r="13" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="31" cy="24" r="13" fill="none" stroke="currentColor" stroke-width="2.6" opacity=".55"/></svg>'
  };
  function monogram(name){
    var parts=name.split(/[\s-]+/).filter(Boolean);
    var m=parts.length>1?(parts[0][0]+parts[1][0]):parts[0].slice(0,2);
    return m.toUpperCase();
  }

  /* ================= STAN + ROUTING (hash) ================= */
  var brand=null;      /* 'mb' | 'bmw' | 'vs' */
  var selModels=[];
  var activeCat="", activeSub="", selectedEl=null;
  var nodeEls=[];
  var svg=null;

  var views={
    home:document.getElementById("viewHome"),
    models:document.getElementById("viewModels"),
    brand:document.getElementById("viewBrand"),
    guide:document.getElementById("viewGuide"),
    tl:document.getElementById("viewTimeline")
  };
  function showView(name){
    Object.keys(views).forEach(function(k){views[k].hidden=(k!==name)});
    window.scrollTo({top:0,behavior:"auto"});
  }

  function route(){
    var h=location.hash.replace(/^#\/?/,"");
    var parts=h.split("/").filter(Boolean);
    if(!parts.length){showHome();return}
    var b=parts[0];
    if(b==="nazwy"){showGuide();return}
    if(b==="b"&&parts[1]){
      var entry=CT.catalogByKey(decodeURIComponent(parts[1]));
      if(!entry){showHome();return}
      if(entry.timeline){location.hash="#/"+entry.key;return}
      showBrandView(entry);return;
    }
    if(b!=="mb"&&b!=="bmw"&&b!=="vs"){showHome();return}
    if(parts.length===1){showModelsView(b);return}
    var raw=decodeURIComponent(parts[1]).split(",").filter(Boolean);
    var valid=[];
    if(b==="vs"){
      raw.forEach(function(v){var i=parseInt(v,10);if(i>=0&&i<VS_PAIRS.length&&valid.indexOf(i)<0)valid.push(i)});
    }else{
      raw.forEach(function(v){if(laneOf(b,v)&&valid.indexOf(v)<0)valid.push(v)});
    }
    if(!valid.length){showModelsView(b);return}
    showTimelineView(b,valid);
  }
  window.addEventListener("hashchange",route);

  /* ================= KROK 1: MARKI ================= */
  function brandCardHTML(bk){
    var B=BRANDS[bk];
    var ev=B.events.length;
    var minY=9999;
    B.lanes.forEach(function(l){l.gens.forEach(function(g){if(g[1]<minY)minY=g[1]})});
    return LOGOS[bk]+
      "<h2>"+B.name+"</h2>"+
      '<p class="sub">'+B.tagline+"</p>"+
      '<div class="stats"><b>'+B.lanes.length+"</b> modele · <b>"+ev+"</b> "+pl(ev,"premiera","premiery","premier")+" technologii · od <b>"+minY+"</b></div>"+
      '<span class="go">Wybierz modele</span>';
  }
  function buildHome(){
    var wrap=document.getElementById("brandCards");
    wrap.innerHTML="";
    ["mb","bmw"].forEach(function(bk){
      var c=document.createElement("button");
      c.className="bcard";c.type="button";
      c.innerHTML=brandCardHTML(bk);
      c.addEventListener("click",function(){location.hash="#/"+bk});
      wrap.appendChild(c);
    });
    var totalEv=BRANDS.mb.events.length+BRANDS.bmw.events.length;
    var pairTxt=VS_PAIRS.map(function(p){return p.mb+" vs "+p.bmw}).join(" · ");
    var vs=document.createElement("button");
    vs.className="bcard";vs.type="button";
    vs.innerHTML=LOGOS.vs+
      "<h2>Mercedes vs BMW</h2>"+
      '<p class="sub">Tryb porównania: modele obu marek parami na jednej osi — kto był pierwszy z ksenonami, cyfrowymi zegarami, autonomią?</p>'+
      '<div class="stats"><b>'+VS_PAIRS.length+"</b> "+pl(VS_PAIRS.length,"para","pary","par")+" modeli · <b>"+totalEv+"</b> premier technologii · "+pairTxt+"</div>"+
      '<span class="go">Wybierz porównania</span>';
    vs.addEventListener("click",function(){location.hash="#/vs"});
    wrap.appendChild(vs);
    buildBrandGrid("");
    var inp=document.getElementById("brandSearch");
    inp.addEventListener("input",function(){buildBrandGrid(inp.value)});
  }
  function buildBrandGrid(filter){
    var grid=document.getElementById("brandGrid");
    grid.innerHTML="";
    var f=filter.trim().toLowerCase();
    var shown=0;
    CATALOG.forEach(function(e){
      if(f&&e.name.toLowerCase().indexOf(f)<0&&e.country.toLowerCase().indexOf(f)<0)return;
      shown++;
      var t=document.createElement("button");
      t.className="btile";t.type="button";
      t.innerHTML='<span class="mono">'+monogram(e.name)+"</span>"+
        "<span><b>"+e.name+"</b><small>"+e.country+" · od "+e.founded+"</small></span>"+
        (e.timeline?'<span class="full">pełna oś</span>':"");
      t.addEventListener("click",function(){location.hash=e.timeline?("#/"+e.key):("#/b/"+e.key)});
      grid.appendChild(t);
    });
    if(!shown)grid.innerHTML='<p class="bempty">Brak marki pasującej do „'+filter.replace(/</g,"&lt;")+'”.</p>';
  }
  function showHome(){
    brand=null;
    showView("home");
  }

  /* ================= PRZEWODNIK PO NAZWACH ================= */
  var guideBuilt=false;
  function showGuide(){
    brand=null;
    if(!guideBuilt){
      document.getElementById("gCrumbs").innerHTML='<a href="#/">← Wróć do wyboru marki</a>';
      CT.buildGuide(document.getElementById("guideBody"));
      guideBuilt=true;
    }
    showView("guide");
  }

  /* ================= PROFIL MARKI (bez pełnej osi) ================= */
  function showBrandView(e){
    brand=null;
    document.getElementById("bCrumbs").innerHTML='<a href="#/">← Wróć do wyboru marki</a>';
    var box=document.getElementById("bprofile");
    box.innerHTML=
      '<div class="pimg"></div>'+
      '<div class="pbody">'+
        "<h2>"+e.name+"</h2>"+
        '<p class="pmeta">'+e.country+" · zał. "+e.founded+" · siedziba: "+e.hq+"</p>"+
        '<p class="pdesc">'+e.desc+"</p>"+
        "<h4>Główne linie modelowe</h4>"+
        '<div class="ptags">'+e.models.map(function(m){return"<span>"+m+"</span>"}).join("")+"</div>"+
        "<h4>Technologie-wizytówki</h4>"+
        '<div class="ptags">'+e.tech.map(function(m){return'<span class="tech">'+m+"</span>"}).join("")+"</div>"+
        '<div class="pstatus">Oś czasu technologii tej marki jest w opracowaniu — schemat danych jest już gotowy i wspólny dla całego katalogu. '+
        'Kompletne osie zobaczysz dziś w <a href="#/mb">Mercedesie</a>, <a href="#/bmw">BMW</a> oraz w trybie <a href="#/vs">porównania</a>.</div>'+
        '<div class="links" style="margin-top:18px">'+
          '<a class="lnk" target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/'+e.wiki+'">📚 Wikipedia <span>historia marki</span></a>'+
          '<a class="lnk" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q='+enc(e.name+" car")+'">🖼 Zdjęcia <span>Grafika Google</span></a>'+
        "</div>"+
      "</div>";
    CT.thumbInto(box.querySelector(".pimg"),[e.wiki.replace(/ /g,"_")],e.name,true);
    showView("brand");
  }

  /* ================= KROK 2: MODELE ================= */
  var tempSel=[];
  function updateGoBtn(){
    var btn=document.getElementById("btnGo");
    var n=tempSel.length;
    btn.disabled=n===0;
    if(n===0){btn.textContent="Pokaż oś czasu";return}
    if(brand==="vs"){
      btn.textContent="Pokaż oś czasu ("+n+" "+pl(n,"porównanie","porównania","porównań")+")";
    }else{
      btn.textContent="Pokaż oś czasu ("+n+" "+pl(n,"model","modele","modeli")+")";
    }
  }
  function showModelsView(b){
    brand=b;
    tempSel=[];
    var isVs=b==="vs";
    document.getElementById("mCrumbs").innerHTML='<a href="#/">← Wróć do wyboru marki</a>';
    document.getElementById("mTitle").textContent=isVs?
      "Wybierz porównania — Mercedes vs BMW":
      "Wybierz modele — "+BRANDS[b].name;
    var wrap=document.getElementById("modelCards");
    wrap.innerHTML="";
    if(isVs){
      VS_PAIRS.forEach(function(p,i){
        var mbl=laneOf("mb",p.mb),bml=laneOf("bmw",p.bmw);
        var ev=eventsOf("mb",p.mb).length+eventsOf("bmw",p.bmw).length;
        var mbg=mbl.gens[mbl.gens.length-1][0],bmg=bml.gens[bml.gens.length-1][0];
        var c=document.createElement("button");
        c.className="mcard";c.type="button";c.setAttribute("aria-pressed","false");
        c.innerHTML='<span class="chk"></span>'+
          '<div class="mimg duo"><span data-s="mb"></span><span data-s="bmw"></span></div>'+
          "<h3>"+mbl.name+" <em>vs</em> "+bml.name+"</h3>"+
          '<p class="sub">'+p.label+"</p>"+
          '<div class="stats"><b>'+ev+"</b> premier technologii łącznie · dwa pasy na osi</div>";
        c.addEventListener("click",function(){toggleModel(c,i)});
        wrap.appendChild(c);
        CT.thumbInto(c.querySelector('[data-s="mb"]'),wikiTitles("mb",mbg,p.mb),mbl.name+" "+mbg,false);
        CT.thumbInto(c.querySelector('[data-s="bmw"]'),wikiTitles("bmw",bmg,p.bmw),bml.name+" "+bmg,false);
      });
    }else{
      BRANDS[b].lanes.forEach(function(l){
        var ev=eventsOf(b,l.cls).length;
        var fls=(l.fl||[]).length;
        var g0=l.gens[0][1];
        var ng=l.gens.length;
        var lastGen=l.gens[l.gens.length-1][0];
        var c=document.createElement("button");
        c.className="mcard";c.type="button";c.setAttribute("aria-pressed","false");
        c.innerHTML='<span class="chk"></span>'+
          '<div class="mimg"></div>'+
          "<h3>"+l.name+"</h3>"+
          '<p class="sub">'+l.sub+"</p>"+
          '<div class="stats">od <b>'+g0+"</b> · <b>"+ng+"</b> "+pl(ng,"generacja","generacje","generacji")+
          " · <b>"+ev+"</b> "+pl(ev,"premiera","premiery","premier")+" · <b>"+fls+"</b> "+pl(fls,"lifting","liftingi","liftingów")+"</div>";
        c.addEventListener("click",function(){toggleModel(c,l.cls)});
        wrap.appendChild(c);
        CT.thumbInto(c.querySelector(".mimg"),wikiTitles(b,lastGen,l.cls),l.name+" "+lastGen,false);
      });
    }
    updateGoBtn();
    showView("models");
  }
  function toggleModel(card,key){
    var i=tempSel.indexOf(key);
    if(i<0){tempSel.push(key);card.setAttribute("aria-pressed","true")}
    else{tempSel.splice(i,1);card.setAttribute("aria-pressed","false")}
    updateGoBtn();
  }
  document.getElementById("btnAll").addEventListener("click",function(){
    tempSel=[];
    document.getElementById("modelCards").querySelectorAll(".mcard").forEach(function(c,i){
      c.setAttribute("aria-pressed","true");
      tempSel.push(brand==="vs"?i:BRANDS[brand].lanes[i].cls);
    });
    updateGoBtn();
  });
  document.getElementById("btnGo").addEventListener("click",function(){
    if(!tempSel.length)return;
    var ordered;
    if(brand==="vs"){
      ordered=tempSel.slice().sort(function(a,b){return a-b});
    }else{
      ordered=BRANDS[brand].lanes.map(function(l){return l.cls})
        .filter(function(c){return tempSel.indexOf(c)>=0});
    }
    location.hash="#/"+brand+"/"+ordered.join(",");
  });

  /* ================= KROK 3: OŚ CZASU ================= */
  var yearsEl=document.getElementById("tlYears");
  var bodyEl=document.getElementById("tlBody");
  var innerEl=document.getElementById("tlInner");
  var detail=document.getElementById("detail");
  innerEl.style.width=W+"px";

  var gridHTML="";
  for(var y=Y0;y<=Y1;y+=5){
    gridHTML+='<div class="grid-v'+(y%10===0?" decade":"")+'" style="left:'+x(y)+'px"></div>';
    if(y%10===0) yearsEl.insertAdjacentHTML("beforeend",'<div class="yr" style="left:'+x(y)+'px">'+y+"</div>");
  }
  yearsEl.insertAdjacentHTML("beforeend",gridHTML);

  function currentLanes(){
    var out=[];
    if(brand==="vs"){
      selModels.forEach(function(i){
        var p=VS_PAIRS[i];
        out.push({lane:laneOf("mb",p.mb),bk:"mb"});
        out.push({lane:laneOf("bmw",p.bmw),bk:"bmw"});
      });
      return out;
    }
    BRANDS[brand].lanes.forEach(function(l){
      if(selModels.indexOf(l.cls)>=0)out.push({lane:l,bk:brand});
    });
    return out;
  }

  function buildTlCrumbs(){
    var el=document.getElementById("tlCrumbs");
    var names;
    if(brand==="vs"){
      names=selModels.map(function(i){var p=VS_PAIRS[i];return laneOf("mb",p.mb).name+" vs "+laneOf("bmw",p.bmw).name}).join(" · ");
    }else{
      names=selModels.map(function(c){return laneOf(brand,c).name}).join(" · ");
    }
    var bLabel=brand==="vs"?"Mercedes vs BMW":BRANDS[brand].name;
    el.innerHTML='<a href="#/">Marki</a><span class="sep">›</span>'+
      '<a href="#/'+brand+'">'+bLabel+'</a><span class="sep">›</span>'+
      "<strong>"+names+"</strong>"+
      '<a class="edit" href="#/'+brand+'">zmień modele</a>';
  }

  function flDetail(bk,lane,f){
    var B=BRANDS[bk];
    var o={color:"var(--accent)",yearTxt:String(f.year),
      meta:lane.name+" · "+f.gen+" · "+B.name,cat:"Lifting (facelift)",
      title:"Lifting "+f.gen,desc:f.desc,
      links:mediaLinks(bk,f.gen,"facelift "+f.year),
      gallery:wikiTitles(bk,f.gen,lane.cls)};
    if(f.changes){
      o.compare={changes:f.changes,img:f.img,
        lblBefore:"przed liftingiem",lblAfter:"po liftingu ("+f.year+")",
        alt:B.name+" "+f.gen,
        base:B.name+" "+f.gen,
        gbase:B.name+" "+f.gen,
        genTitles:wikiTitles(bk,f.gen,lane.cls)};
    }
    return o;
  }

  function render(){
    bodyEl.innerHTML="";
    nodeEls=[];selectedEl=null;
    var delay=0;
    currentLanes().forEach(function(item){
      var lane=item.lane,bk=item.bk,B=BRANDS[bk];
      var laneDiv=document.createElement("div");
      laneDiv.className="lane"+(brand==="vs"&&bk==="bmw"?" alt":"");
      laneDiv.dataset.key=bk+"-"+lane.cls;
      laneDiv.innerHTML=gridHTML+'<div class="lane-name">'+lane.name+"<small>"+(brand==="vs"?B.name:lane.sub)+"</small></div>";
      lane.gens.forEach(function(g){
        var gd=document.createElement("button");
        gd.className="gen";gd.type="button";
        gd.style.left=(x(g[1])+2)+"px";
        gd.style.width=((g[2]-g[1])*PPY-4)+"px";
        var yrTxt=g[1]+"–"+(g[2]>=Y1?"dziś":g[2]);
        gd.textContent=g[0]+" · "+yrTxt;
        gd.title=lane.name+" "+g[0]+" — kliknij, aby zobaczyć zdjęcia";
        gd.addEventListener("click",function(){
          select(gd);
          var evsIn=eventsOf(bk,lane.cls).filter(function(e){return e.gen===g[0]});
          var flsIn=(lane.fl||[]).filter(function(f){return f.gen===g[0]});
          var desc="Generacja "+g[0]+" ("+yrTxt+"). ";
          desc+=evsIn.length?
            "Premiery technologii w tej generacji: <strong>"+evsIn.map(function(e){return e.title+" ("+e.year+")"}).join(", ")+"</strong>.":
            "Brak zarejestrowanych premier technologii w tej generacji.";
          if(flsIn.length)desc+=" Liftingi: "+flsIn.map(function(f){return f.year}).join(", ")+" — kliknij romb na pasku, aby zobaczyć porównanie przed/po.";
          showDetail({color:"var(--accent)",yearTxt:yrTxt,
            meta:lane.name+" · "+B.name,cat:"Generacja · "+g[0],
            title:lane.name+" "+g[0],desc:desc,
            links:mediaLinks(bk,g[0],""),
            gallery:wikiTitles(bk,g[0],lane.cls)});
        });
        laneDiv.appendChild(gd);
      });
      (lane.fl||[]).forEach(function(f){
        var fb=document.createElement("button");
        fb.className="fl";fb.type="button";
        fb.style.left=(x(f.year)-10)+"px";
        fb.innerHTML="<i></i>";
        fb.setAttribute("aria-label","Lifting "+f.gen+" ("+f.year+")");
        fb.title="Lifting "+f.gen+" · "+f.year+" — porównanie przed/po";
        fb.addEventListener("click",function(){
          select(fb);
          showDetail(flDetail(bk,lane,f));
        });
        laneDiv.appendChild(fb);
      });
      /* punkty premier z układaniem w 4 rzędach (kolizje) */
      var evs=eventsOf(bk,lane.cls).sort(function(a,b){return a.year-b.year});
      var rows=[];
      for(var r0=0;r0<ROWS;r0++)rows.push(-99);
      evs.forEach(function(e){
        var row=-1,best=0,bestGap=-1;
        for(var r=0;r<ROWS;r++){
          var gap=e.year-rows[r];
          if(gap>=3){row=r;break}
          if(gap>bestGap){bestGap=gap;best=r}
        }
        if(row<0)row=best;
        rows[row]=e.year;
        var dotY=40+row*42;
        var btn=document.createElement("button");
        btn.className="node";btn.type="button";
        btn.style.setProperty("--c","var("+CATS[e.cat].css+")");
        btn.style.left=(x(e.year)-48)+"px";
        btn.style.top=(dotY-8)+"px";
        btn.style.setProperty("--d",(delay*0.03)+"s");delay++;
        btn.dataset.cat=e.cat;
        btn.innerHTML='<span class="dot"></span><span class="lbl"><b>'+e.title+"</b>"+e.year+"</span>";
        btn.setAttribute("aria-label",e.title+", "+lane.name+", "+e.year);
        btn.addEventListener("click",function(){
          select(btn);
          var term=eventTerm(e);
          showDetail({color:"var("+CATS[e.cat].css+")",yearTxt:String(e.year),
            meta:lane.name+" · "+e.gen+" · "+B.name,cat:catTag(e),world:e.world,
            title:e.title,desc:e.desc,img:e.img,
            element:term?{term:term,base:B.name+" "+e.gen,
              gq:B.name+" "+e.gen+" "+e.title+" "+term.gq,
              genTitles:wikiTitles(bk,e.gen,lane.cls),alt:e.title}:null,
            links:mediaLinks(bk,e.gen,e.title),
            gallery:wikiTitles(bk,e.gen,lane.cls)});
        });
        laneDiv.appendChild(btn);
        nodeEls.push({e:e,el:btn});
      });
      bodyEl.appendChild(laneDiv);
    });
    svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("class","wires");
    bodyEl.appendChild(svg);
    bodyEl.classList.add("anim");
    setTimeout(function(){bodyEl.classList.remove("anim")},2000);
    applyCat(false);
  }

  function showTimelineView(b,sel){
    brand=b;selModels=sel;
    buildTlCrumbs();
    showView("tl");
    render();
    if(activeCat)applyCat(true);else showIntro();
    var sc=document.getElementById("tlScroll");
    requestAnimationFrame(function(){
      if(sc.scrollWidth>sc.clientWidth)sc.scrollLeft=Math.max(0,x(1990)-40);
      drawWires();
    });
  }

  function select(el){
    if(selectedEl)selectedEl.classList.remove("selected");
    selectedEl=el;el.classList.add("selected");
  }

  function nodeMatches(e){
    if(!activeCat)return false;
    if(e.cat!==activeCat)return false;
    if(activeSub&&e.sub!==activeSub)return false;
    return true;
  }

  function drawWires(){
    if(!svg)return;
    svg.innerHTML="";
    if(!activeCat)return;
    var bodyRect=bodyEl.getBoundingClientRect();
    var pts=nodeEls
      .filter(function(n){return nodeMatches(n.e)&&n.el.offsetParent!==null})
      .map(function(n){
        var r=n.el.querySelector(".dot").getBoundingClientRect();
        return{year:n.e.year,x:r.left+r.width/2-bodyRect.left,y:r.top+r.height/2-bodyRect.top};
      })
      .sort(function(a,b){return a.year-b.year||a.y-b.y});
    if(pts.length<2)return;
    var d="M"+pts[0].x+" "+pts[0].y;
    for(var i=1;i<pts.length;i++){
      var mx=(pts[i-1].x+pts[i].x)/2;
      d+=" C"+mx+" "+pts[i-1].y+","+mx+" "+pts[i].y+","+pts[i].x+" "+pts[i].y;
    }
    var halo=document.createElementNS("http://www.w3.org/2000/svg","path");
    halo.setAttribute("d",d);halo.setAttribute("class","wire-dim");
    halo.setAttribute("stroke","var("+CATS[activeCat].css+")");
    svg.appendChild(halo);
    var p=document.createElementNS("http://www.w3.org/2000/svg","path");
    p.setAttribute("d",d);p.setAttribute("class","wire");
    p.setAttribute("stroke","var("+CATS[activeCat].css+")");
    svg.appendChild(p);
    if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      var len=p.getTotalLength();
      p.style.strokeDasharray=len;p.style.strokeDashoffset=len;
      p.getBoundingClientRect();
      p.style.transition="stroke-dashoffset 1.1s ease";
      p.style.strokeDashoffset="0";
    }
  }

  function applyCat(showSummary){
    /* sekcja porównania reflektorów tylko przy aktywnej kategorii Oświetlenie */
    document.getElementById("lamps").hidden=activeCat!=="lampy";
    bodyEl.classList.toggle("filtered",!!activeCat);
    nodeEls.forEach(function(n){
      n.el.classList.toggle("match",nodeMatches(n.e));
    });
    drawWires();
    if(activeCat&&showSummary!==false){
      var s=CT.CAT_SUMMARY[activeCat];
      var yearTxt=CATS[activeCat].name;
      var meta="śledzenie kategorii na osi";
      if(activeSub)meta="podkategoria: "+CATS[activeCat].subs[activeSub];
      showDetail({color:"var("+CATS[activeCat].css+")",yearTxt:yearTxt,
        meta:meta,cat:"",title:s.title,desc:s.desc});
    }
  }

  /* ================= DETAL ================= */
  function showDetail(o){
    detail.style.setProperty("--dc",o.color||"var(--line)");
    var html=
      '<div><div class="year'+(o.yearTxt.length>6?" small":"")+'">'+o.yearTxt+"</div>"+
      '<div class="meta">'+o.meta+"</div></div>"+
      "<div>"+(o.cat?'<span class="cat-tag">'+o.cat+(o.world?'<span class="world-tag">1. na świecie</span>':"")+"</span>":"")+
      "<h2>"+o.title+"</h2><p>"+o.desc+"</p>"+
      (o.img?'<img class="evimg" src="'+o.img+'" alt="'+o.title+'">':"")+
      (o.element?'<span class="ph elph evel" data-slot="ev"><span class="gph">Szukam zdjęcia elementu…</span></span>':"")+
      (o.links||"")+"</div>";
    if(o.compare){
      var c=o.compare;
      html+='<div class="cmp"><h3>Co zmienił lifting — element po elemencie</h3>';
      if(c.img){
        html+='<div class="cmp-imgs">'+
          '<figure><span class="ph" data-q="before"><span class="gph">Szukam zdjęcia w Wikimedia Commons…</span></span>'+
            "<figcaption><b>Przed</b>"+c.lblBefore+" — sylwetka</figcaption></figure>"+
          '<figure><span class="ph" data-q="after"><span class="gph">Szukam zdjęcia w Wikimedia Commons…</span></span>'+
            '<figcaption><b class="after">Po</b>'+c.lblAfter+" — sylwetka</figcaption></figure>"+
          "</div>";
      }
      html+=c.changes.map(function(ch,ci){
        var hasSlot=!!(termFor(ch[0])||ch[3]);
        function slot(k){return '<span class="ph elph" data-slot="'+k+ci+'"><span class="gph">Szukam zdjęcia elementu…</span></span>'}
        return '<div class="cmp-el"><h4>'+ch[0]+"</h4>"+
          '<div class="cmp-el-cols">'+
            "<div><b>Przed</b><p>"+ch[1]+"</p>"+(hasSlot?slot("b"):"")+"</div>"+
            '<div><b class="after">Po</b><p>'+ch[2]+"</p>"+(hasSlot?slot("a"):"")+"</div>"+
          "</div></div>";
      }).join("");
      html+="</div>";
    }
    if(o.gallery){
      html+='<div class="gwrap"><div class="gallery"><span class="gph">Ładuję zdjęcia poglądowe…</span></div>'+
        '<div class="gcredit">Zdjęcia: Wikipedia / Wikimedia Commons — kliknij zdjęcie, aby zobaczyć oryginał, autora i licencję. Przycisk „Grafika Google” pojawia się tam, gdzie w wolnych zasobach brakuje zdjęcia konkretnego elementu.</div></div>';
    }
    detail.innerHTML=html;
    if(o.element){
      var ev=o.element;
      loadElementSlot(detail.querySelector('.elph[data-slot="ev"]'),
        ev.term.commons?ev.base+" "+ev.term.commons:ev.base+" "+ev.term.gq,
        ev.gq,ev.alt,ev.genTitles,ev.term,false);
    }
    if(o.compare){
      var cc=o.compare;
      if(cc.img){
        loadCmpImg(detail.querySelector('.ph[data-q="before"]'),cc.img.before,cc.alt+" — przed liftingiem");
        loadCmpImg(detail.querySelector('.ph[data-q="after"]'),cc.img.after,cc.alt+" — po liftingu");
      }
      cc.changes.forEach(function(ch,ci){
        var term=termFor(ch[0]);
        var own=ch[3];/* opcjonalne wskazane zdjęcia: {before:"img/...|URL", after:"..."} */
        var bSlot=detail.querySelector('.elph[data-slot="b'+ci+'"]');
        var aSlot=detail.querySelector('.elph[data-slot="a'+ci+'"]');
        if(own&&own.before&&bSlot){fillSlot(bSlot,{src:own.before,page:own.before},ch[0]+" — przed liftingiem")}
        else if(term)loadElementSlot(bSlot,
          cc.base+" "+term.commons,
          cc.gbase+" przed liftem "+term.gq,
          ch[0]+" — przed liftingiem",cc.genTitles,term,false);
        else if(bSlot)bSlot.remove();
        if(own&&own.after&&aSlot){fillSlot(aSlot,{src:own.after,page:own.after},ch[0]+" — po liftingu")}
        else if(term)loadElementSlot(aSlot,
          cc.base+" facelift "+term.commons,
          cc.gbase+" lift facelift "+term.gq,
          ch[0]+" — po liftingu",null,term,true);
        else if(aSlot)aSlot.remove();
      });
    }
    if(o.gallery)loadGallery(o.gallery);
  }

  function loadCmpImg(el,query,alt){
    if(!el)return;
    CT.commonsSearch(query).then(function(r){
      if(!el.isConnected)return;
      el.innerHTML='<a href="'+r.page+'" target="_blank" rel="noopener">'+
        '<img loading="lazy" src="'+r.src+'" alt="'+alt.replace(/"/g,"&quot;")+'"></a>';
    },function(){
      if(!el.isConnected)return;
      el.innerHTML='<span class="gph">Brak zdjęcia w Commons dla tego wariantu — skorzystaj z odnośnika „Zdjęcia” powyżej.</span>';
    });
  }

  /* slot zdjęcia ELEMENTU: 1) wyszukiwarka Commons (tryb detali),
     2) zdjęcie z artykułu Wikipedii o generacji (tylko wariant „przed” —
        artykuł nie odróżnia zdjęć przed/po liftingu, wykluczamy pliki FL),
     3) celowany przycisk Grafiki Google — tam zawsze są zdjęcia elementu. */
  function slotGoogle(el,googleQ,label){
    el.innerHTML='<a class="ph-link" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=isch&q='+enc(googleQ)+'">'+
      '<span class="mag">🔍</span><span class="lab">'+label+'</span><span class="src">zobacz zdjęcia elementu · Grafika Google</span></a>';
  }
  function fillSlot(el,r,alt){
    el.innerHTML='<a href="'+r.page+'" target="_blank" rel="noopener">'+
      '<img loading="lazy" src="'+r.src+'" alt="'+alt.replace(/"/g,"&quot;")+'"></a>';
  }
  function loadElementSlot(el,commonsQ,googleQ,alt,wTitles,term,isAfter){
    if(!el)return;
    CT.commonsSearch(commonsQ,{detail:true,trim:false}).then(function(r){
      if(!el.isConnected)return;
      fillSlot(el,r,alt);
    },function(){
      if(!el.isConnected)return;
      if(wTitles&&!isAfter){
        CT.mediaFind(wTitles,term.wiki,/facelift|\bFL\b/i).then(function(r){
          if(!el.isConnected)return;
          fillSlot(el,r,alt);
        },function(){if(el.isConnected)slotGoogle(el,googleQ,alt)});
      }else{
        slotGoogle(el,googleQ,alt);
      }
    });
  }

  /* galeria zdjęć generacji: fotografie z artykułu Wikipedii */
  var galleryReq=0;
  function loadGallery(titles){
    var box=detail.querySelector(".gallery");
    if(!box)return;
    var req=++galleryReq;
    CT.mediaItems(titles).then(function(items){
      if(req!==galleryReq)return;
      var out=items.slice(0,12);
      if(!out.length){
        box.innerHTML='<span class="gph">Brak zdjęć w bazie Wikimedia dla tej pozycji — skorzystaj z odnośnika „Zdjęcia” powyżej.</span>';
        return;
      }
      box.innerHTML=out.map(function(it){
        var src=it.srcset[0].src;
        if(src.indexOf("//")===0)src="https:"+src;
        var href="https://commons.wikimedia.org/wiki/"+enc(it.title);
        var alt=it.title.replace(/^File:/,"").replace(/\.[a-z]+$/i,"").replace(/[_"]/g," ");
        return '<a href="'+href+'" target="_blank" rel="noopener"><img loading="lazy" src="'+src+'" alt="'+alt+'"></a>';
      }).join("");
    }).catch(function(){
      if(req!==galleryReq)return;
      box.innerHTML='<span class="gph">Nie udało się pobrać zdjęć (brak internetu lub limit API) — skorzystaj z odnośnika „Zdjęcia” powyżej.</span>';
    });
  }

  function showIntro(){
    showDetail({color:"var(--line)",yearTxt:"19—26",meta:"ponad 50 lat innowacji",cat:"",
      title:"Kliknij punkt, lifting ◆ albo wybierz kategorię",
      desc:"Kolor punktu oznacza kategorię technologii, szare paski to generacje (kody nadwozia), a romby na paskach to liftingi — każdy lifting ma porównanie „przed / po” element po elemencie, ze zdjęciami. Po wybraniu kategorii pojawiają się podkategorie, które zawężają oś."});
  }

  /* ================= CHIPY KATEGORII I PODKATEGORII ================= */
  function buildCatChips(){
    var box=document.getElementById("catChips");
    var html='<span class="ctrl-label">Technologia</span>'+
      '<button class="chip" data-cat="" aria-pressed="true">Wszystko</button>';
    Object.keys(CATS).forEach(function(k){
      html+='<button class="chip" data-cat="'+k+'" aria-pressed="false" style="--sw:var('+CATS[k].css+')"><span class="swatch"></span>'+CATS[k].name+"</button>";
    });
    box.innerHTML=html;
    box.querySelectorAll(".chip").forEach(function(ch){
      ch.addEventListener("click",function(){
        activeCat=ch.dataset.cat;
        activeSub="";
        box.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c===ch?"true":"false")});
        buildSubChips();
        if(selectedEl){selectedEl.classList.remove("selected");selectedEl=null}
        applyCat(true);
        if(!activeCat)showIntro();
        if(activeCat==="lampy"){
          document.getElementById("lamps").scrollIntoView({behavior:"smooth",block:"nearest"});
        }
      });
    });
  }
  function buildSubChips(){
    var box=document.getElementById("subChips");
    if(!activeCat){box.className="ctrl-group subchips";box.innerHTML="";return}
    var subs=CATS[activeCat].subs;
    var html='<span class="ctrl-label">Podkategoria</span>'+
      '<button class="chip" data-sub="" aria-pressed="true" style="--sw:var('+CATS[activeCat].css+')">Wszystkie</button>';
    Object.keys(subs).forEach(function(sk){
      html+='<button class="chip" data-sub="'+sk+'" aria-pressed="false" style="--sw:var('+CATS[activeCat].css+')"><span class="swatch"></span>'+subs[sk]+"</button>";
    });
    box.innerHTML=html;
    box.className="ctrl-group subchips on";
    box.querySelectorAll(".chip").forEach(function(ch){
      ch.addEventListener("click",function(){
        activeSub=ch.dataset.sub;
        box.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c===ch?"true":"false")});
        applyCat(true);
      });
    });
  }

  /* ================= LAMPY: WIZUALIZACJE ================= */
  function beamSVG(b){
    var Wv=600,Hv=120,x0=34,cy=Hv/2;
    var len=b.len*(Wv-60);
    var s='<svg viewBox="0 0 '+Wv+" "+Hv+'" role="img" aria-label="wizualizacja wiązki">';
    s+='<rect width="'+Wv+'" height="'+Hv+'" fill="#101318"/>';
    s+='<line x1="0" y1="'+(Hv-14)+'" x2="'+Wv+'" y2="'+(Hv-14)+'" stroke="#2a3038" stroke-width="1"/>';
    for(var m=0;m<=4;m++){
      var mxp=x0+(len*m/4);
      s+='<line x1="'+mxp+'" y1="'+(Hv-14)+'" x2="'+mxp+'" y2="'+(Hv-9)+'" stroke="#3a424c" stroke-width="1"/>';
    }
    var gid="g"+Math.random().toString(36).slice(2,8);
    s+='<defs><linearGradient id="'+gid+'" x1="0" y1="0" x2="1" y2="0">'+
       '<stop offset="0" stop-color="'+b.color+'" stop-opacity=".85"/>'+
       '<stop offset="1" stop-color="'+b.color+'" stop-opacity="0"/></linearGradient></defs>';
    if(b.seg>0){
      var topY=cy-23,botY=cy+23;
      var n=6;
      for(var i2=0;i2<n;i2++){
        if(i2===2||i2===3)continue; /* „wycięte” segmenty — nadjeżdżające auto */
        var y1=topY+(botY-topY)*i2/n, y2=topY+(botY-topY)*(i2+1)/n-2;
        s+='<polygon points="'+x0+","+cy+" "+(x0+len)+","+(y1-((cy-y1)*1.6))+" "+(x0+len)+","+(y2-((cy-y2)*1.6))+'" fill="url(#'+gid+')"/>';
      }
      s+='<g transform="translate('+(x0+len*.72)+','+(cy)+')">'+
         '<rect x="-16" y="-7" width="32" height="14" rx="4" fill="#1c232c" stroke="#4a5560"/>'+
         '<circle cx="-10" cy="0" r="2.4" fill="#f2c14e"/><circle cx="10" cy="0" r="2.4" fill="#f2c14e"/></g>';
      s+='<text x="'+(x0+len*.72)+'" y="'+(cy-16)+'" text-anchor="middle" font-size="9" fill="#8b96a3" font-family="Segoe UI,sans-serif">auto „wycięte” z wiązki</text>';
    }else{
      s+='<polygon points="'+x0+","+cy+" "+(x0+len)+","+(cy-34)+" "+(x0+len)+","+(cy+34)+'" fill="url(#'+gid+')"/>';
      if(b.px){
        for(var px=0;px<9;px++){
          var xx=x0+len*(.25+.07*px);
          s+='<line x1="'+xx+'" y1="'+(cy-30+px)+'" x2="'+xx+'" y2="'+(cy+30-px)+'" stroke="#101318" stroke-width="1.5" opacity=".5"/>';
        }
        s+='<g transform="translate('+(x0+len*.5)+','+(Hv-24)+')" fill="none" stroke="#9fd0ff" stroke-width="2">'+
           '<path d="M-7,4 L0,-6 L7,4"/><line x1="0" y1="-6" x2="0" y2="8"/></g>';
        s+='<text x="'+(x0+len*.5)+'" y="'+(Hv-4)+'" text-anchor="middle" font-size="9" fill="#8b96a3" font-family="Segoe UI,sans-serif">projekcja symbolu na jezdni</text>';
      }
    }
    s+='<circle cx="'+x0+'" cy="'+cy+'" r="9" fill="'+b.color+'"/>'+
       '<circle cx="'+x0+'" cy="'+cy+'" r="4" fill="#fff" opacity=".8"/>';
    s+="</svg>";
    return s;
  }

  function buildLamps(){
    var lampGrid=document.getElementById("lampGrid");
    CT.LAMP_TYPES.forEach(function(t){
      var card=document.createElement("div");
      card.className="lamp";
      card.innerHTML='<div class="head"><h4>'+t.name+'</h4><div class="era">'+t.era+'</div><p>'+t.desc+'</p></div>'+
        '<div class="viz">'+beamSVG(t.beam)+'<div class="specs">'+
        t.specs.map(function(sp){return"<span>"+sp+"</span>"}).join("")+"</div>"+
        '<div class="shots"></div></div>';
      var sh=card.querySelector(".shots");
      (t.shots||[]).forEach(function(s){
        var f=document.createElement("figure");
        f.className="shot";
        f.innerHTML='<span class="simg"></span><figcaption>'+s.cap+"</figcaption>";
        sh.appendChild(f);
        CT.wikiSummary(s.titles).then(function(sm){
          if(!f.parentNode)return;
          if(!sm.thumbnail){f.parentNode.removeChild(f);return}
          var href=sm.content_urls&&sm.content_urls.desktop?sm.content_urls.desktop.page:null;
          var img='<img loading="lazy" src="'+sm.thumbnail.source+'" alt="'+s.cap.replace(/"/g,"&quot;")+'">';
          f.querySelector(".simg").innerHTML=href?'<a href="'+href+'" target="_blank" rel="noopener">'+img+"</a>":img;
        },function(){if(f.parentNode)f.parentNode.removeChild(f)});
      });
      lampGrid.appendChild(card);
    });
  }

  /* ================= START ================= */
  window.addEventListener("resize",drawWires);
  buildCatChips();
  buildSubChips();
  buildLamps();
  buildHome();
  route();
})();
