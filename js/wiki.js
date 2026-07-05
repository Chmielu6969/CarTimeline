/* ============================================================
   CarTimeline — warstwa zdjęć: Wikipedia REST API + Wikimedia Commons
   Miniatury i galerie pobierane na żywo (wolne licencje).
   Kolejka ogranicza równoległość (limit API), localStorage cache'uje 7 dni.
   ============================================================ */
(function(){
  "use strict";
  var CT=window.CT=window.CT||{};
  var WIKI="https://en.wikipedia.org/api/rest_v1/";
  var wq=[],wact=0,wmem={};

  function enc(s){return encodeURIComponent(s)}
  CT.enc=enc;

  function wpump(){
    if(wact>=3||!wq.length)return;
    var j=wq.shift();wact++;
    j.fn().then(
      function(v){wact--;wpump();j.res(v)},
      function(e){wact--;wpump();j.rej(e)}
    );
    wpump();
  }
  function wjson(url){
    if(wmem[url])return wmem[url];
    try{
      var raw=localStorage.getItem("wk:"+url);
      if(raw){
        var c=JSON.parse(raw);
        if(Date.now()-c.t<7*864e5){wmem[url]=Promise.resolve(c.d);return wmem[url]}
      }
    }catch(e){}
    var p=new Promise(function(res,rej){
      wq.push({fn:function(){
        return fetch(url).then(function(r){if(!r.ok)throw r.status;return r.json()});
      },res:res,rej:rej});
      wpump();
    }).then(function(d){
      try{localStorage.setItem("wk:"+url,JSON.stringify({t:Date.now(),d:d}))}catch(e){}
      return d;
    });
    wmem[url]=p;
    p.catch(function(st){if(st!==404)delete wmem[url]});
    return p;
  }
  CT.wjson=wjson;

  /* streszczenie artykułu — z listą tytułów zapasowych */
  function wikiSummary(titles){
    return wjson(WIKI+"page/summary/"+titles[0]).catch(function(err){
      if(titles.length>1)return wikiSummary(titles.slice(1));
      throw err;
    });
  }
  CT.wikiSummary=wikiSummary;
  CT.WIKI=WIKI;

  /* wstawia miniaturę artykułu do elementu; przy braku zdjęcia usuwa element */
  CT.thumbInto=function(el,titles,alt,withLink){
    wikiSummary(titles).then(function(s){
      if(!el.parentNode)return;
      if(!s.thumbnail){el.parentNode.removeChild(el);return}
      var img='<img loading="lazy" src="'+s.thumbnail.source+'" alt="'+alt.replace(/"/g,"&quot;")+'">';
      if(withLink&&s.content_urls&&s.content_urls.desktop){
        el.innerHTML='<a href="'+s.content_urls.desktop.page+'" target="_blank" rel="noopener">'+img+"</a>";
      }else{
        el.innerHTML=img;
      }
    },function(){if(el.parentNode)el.parentNode.removeChild(el)});
  };

  /* wyszukiwarka zdjęć w Wikimedia Commons.
     opts.detail  — szukamy zdjęcia ELEMENTU (wnętrze, reflektor…): nie
                    odrzucamy wtedy plików „interior/cockpit/engine”.
     opts.trim    — false = jedna próba; true/undefined = gdy brak wyników,
                    skracamy zapytanie od końca. Zwraca {src, page}. */
  function commonsQuery(query,detail){
    var url="https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*"+
      "&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch="+enc(query)+
      "&prop=imageinfo&iiprop=url&iiurlwidth=800";
    return wjson(url).then(function(d){
      var pages=d.query&&d.query.pages;
      if(!pages)throw 404;
      var best=null;
      /* zapytanie bez słowa „facelift” = szukamy wersji przedliftowej —
         odrzucamy pliki opisane jako facelift/FL */
      var noFl=!/facelift/i.test(query);
      Object.keys(pages).forEach(function(k){
        var pg=pages[k];
        if(!pg.imageinfo||!pg.imageinfo[0])return;
        var t=pg.title||"";
        if(!/\.(jpe?g|png|webp)$/i.test(t))return;
        if(/logo|icon|badge|emblem|brochure|timeline|montage|collage/i.test(t))return;
        if(!detail&&/interi[oe]r|engine|motorraum|dashboard|cockpit/i.test(t))return;
        if(noFl&&/facelift|\bFL\b/i.test(t))return;
        if(best===null||pg.index<best.index)best={index:pg.index,info:pg.imageinfo[0],title:pg.title};
      });
      if(!best)throw 404;
      return{
        src:best.info.thumburl||best.info.url,
        page:best.info.descriptionurl||("https://commons.wikimedia.org/wiki/"+enc(best.title))
      };
    });
  }
  CT.commonsSearch=function(query,opts){
    opts=opts||{};
    return commonsQuery(query,!!opts.detail).catch(function(err){
      if(opts.trim===false)throw err;
      var words=query.trim().split(/\s+/);
      if(words.length<=2)throw err;
      return CT.commonsSearch(words.slice(0,-1).join(" "),opts);
    });
  };

  /* lista zdjęć z artykułu Wikipedii (media-list) po odfiltrowaniu śmieci */
  CT.mediaItems=function(titles){
    return wikiSummary(titles).then(function(sum){
      var canon=(sum.titles&&sum.titles.canonical)||sum.title;
      return wjson(WIKI+"page/media-list/"+enc(canon));
    }).then(function(ml){
      var seen={},out=[];
      (ml.items||[]).forEach(function(it){
        if(it.type!=="image"||!it.srcset||!it.srcset[0])return;
        var t=it.title||"";
        if(!/\.(jpe?g|png|webp)$/i.test(t))return;
        if(/logo|icon|flag|map|badge|emblem|montage/i.test(t))return;
        if(seen[t])return;
        seen[t]=1;out.push(it);
      });
      return out;
    });
  };

  /* pierwsze zdjęcie z artykułu, którego nazwa pliku pasuje do wzorca —
     np. /interior|cockpit/ wyłuskuje fotografię wnętrza danej generacji;
     notRe (opcjonalne) odrzuca pliki, np. warianty po liftingu */
  CT.mediaFind=function(titles,re,notRe){
    return CT.mediaItems(titles).then(function(items){
      for(var i=0;i<items.length;i++){
        if(notRe&&notRe.test(items[i].title))continue;
        if(re.test(items[i].title)){
          var src=items[i].srcset[0].src;
          if(src.indexOf("//")===0)src="https:"+src;
          return{src:src,page:"https://commons.wikimedia.org/wiki/"+enc(items[i].title)};
        }
      }
      throw 404;
    });
  };
})();
