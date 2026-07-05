/* ============================================================
   CarTimeline — taksonomia technologii
   Kategorie i podkategorie odwzorowują sekcje konfiguratorów
   (Mercedes, BMW, Audi): wyświetlacze, multimedia, audio, światła,
   asystenci, bezpieczeństwo, napęd, podwozie, komfort.
   ============================================================ */
(function(){
  "use strict";
  var CT=window.CT=window.CT||{};

  CT.CATS={
    zegary:{name:"Zegary i wyświetlacze",css:"--cat-zegary",
      subs:{cyfrowe:"Cyfrowe zegary",hud:"Head-Up Display / AR"}},
    ekrany:{name:"Multimedia i łączność",css:"--cat-ekrany",
      subs:{system:"Systemy multimedialne",ekran:"Ekrany",sterowanie:"Sterowanie i głos",conn:"Łączność i aplikacje"}},
    audio:{name:"Systemy audio",css:"--cat-audio",
      subs:{premium:"Audio premium",zrodla:"Radio i nośniki"}},
    lampy:{name:"Oświetlenie",css:"--cat-lampy",
      subs:{przednie:"Reflektory",adaptacyjne:"Światła adaptacyjne",sygnatura:"Sygnatura świetlna"}},
    bezp:{name:"Bezpieczeństwo",css:"--cat-bezp",
      subs:{hamowanie:"Hamowanie",stabilizacja:"Stabilizacja",poduszki:"Poduszki i pasy",prewencja:"Prewencja",widocznosc:"Widoczność"}},
    asyst:{name:"Asystenci jazdy",css:"--cat-asyst",
      subs:{tempomat:"Tempomaty",pas:"Utrzymanie pasa",parkowanie:"Parkowanie",monitoring:"Monitorowanie kierowcy",autonomia:"Autonomia"}},
    naped:{name:"Napęd i skrzynie",css:"--cat-naped",
      subs:{skrzynia:"Skrzynie biegów",awd:"Napęd 4×4",hybryda:"Hybrydy",ev:"Elektryczne"}},
    podwozie:{name:"Zawieszenie i podwozie",css:"--cat-podwozie",
      subs:{pneumatyka:"Zawieszenie pneumatyczne",aktywne:"Zawieszenie aktywne",skret:"Układ kierowniczy"}},
    komfort:{name:"Komfort wnętrza",css:"--cat-komfort",
      subs:{fotele:"Fotele",klimat:"Klimatyzacja",dostep:"Dostęp i zamykanie",ambient:"Ambient i dach"}}
  };

  CT.CAT_SUMMARY={
    zegary:{title:"Zegary i wyświetlacze: Mercedes był pierwszy",
      desc:"Mercedes porzucił wskazówki w klasie S w 2013 roku i systematycznie schodził w dół gamy (E 2016, C 2018/2021). BMW odpowiedziało opcjonalnym wyświetlaczem w serii 7 (2015), pełny cyfrowy kokpit dało serii 3 w 2019 — a w 2022 przeskoczyło wszystkich zakrzywionym Curved Display. Za to Head-Up Display w Europie to zasługa BMW (E60, 2003)."},
    ekrany:{title:"Multimedia: wymiana ciosów",
      desc:"Pierwszy zintegrowany ekran dał Mercedes (COMAND, 1998), ale to iDrive BMW (2001) zdefiniował sterowanie pokrętłem. Wolnostojący „tablet” — BMW F30 (2012) przed W205 (2014). Kino dla pasażerów: Theatre Screen 31″ (2022) kontra Superscreen (2023). MBUX zadebiutował… w klasie A (2018)."},
    audio:{title:"Audio premium: era markowych systemów",
      desc:"Współczesny konfigurator bez markowego audio nie istnieje: Mercedes od W222 (2013) montuje Burmester High-End 3D, a w W223 (2020) Burmester 4D z przetwornikami w fotelach. BMW odpowiada systemami Harman Kardon i flagowym Bowers & Wilkins Diamond (G11, 2015) z podświetlanymi głośnikami."},
    bezp:{title:"Bezpieczeństwo: domena Mercedesa",
      desc:"ABS (1978), poduszka (1981), ESP (1995), PRE-SAFE (2002) — wielkie premiery bezpieczeństwa niemal zawsze debiutowały w klasie S i stawały się standardem całej motoryzacji. Obie marki pokazały noktowizory w tym samym 2005 roku. Wyjątek od reguły flagowca: Attention Assist wszedł najpierw w klasie E (2009)."},
    asyst:{title:"Asystenci: od Distronica do poziomu 3",
      desc:"Mercedes otworzył erę radarów Distronikiem (1999) i jako pierwszy na świecie sprzedał certyfikowaną autonomię poziomu 3 (2022). BMW odpowiedziało Personal Pilotem dwa lata później. Po drodze: półautonomia w E W213 (2017), zdalne parkowanie G30 (2017) i cofanie po własnych śladach w G20 (2019)."},
    lampy:{title:"Oświetlenie: BMW zaczyna, Mercedes kończy",
      desc:"Ksenony — pierwsze na świecie BMW E32 (1991), Mercedes 4 lata później. Za to auto w 100% LED (W222, 2013), Multibeam (2016) i Digital Light z 1,3 mln pikseli (2020) to Mercedes; BMW kontrowało laserami o zasięgu 600 m (2014–2015). Porównanie technologii lamp znajdziesz pod osią ↓"},
    naped:{title:"Napęd: wojna na biegi",
      desc:"Kto da więcej przełożeń: pierwszy 6-biegowy automat świata dało BMW (E65, 2001, ZF), pierwszy 7-biegowy — Mercedes (7G-Tronic, 2003), ośmiobiegowy ZF 8HP wrócił do BMW (2009), a 9G-Tronic (2013) znów do Mercedesa. Napęd 4×4: BMW 325iX (1985) przed 4MATIC (1987). Pierwsza produkcyjna hybryda z baterią litowo-jonową — Mercedes S 400 (2009)."},
    podwozie:{title:"Podwozie: od pneumatyki po skrętną tylną oś",
      desc:"Mercedes od ćwierćwiecza rozwija zawieszenie pneumatyczne AIRMATIC (1998) i aktywne układy: ABC (1999), Magic Body Control z kamerą skanującą nawierzchnię (2013), aż po tylną oś skrętną 10° w W223 (2020). BMW stawiało na elektronikę amortyzatorów (EDC, 1987), aktywne stabilizatory Dynamic Drive (2001) i cztery skrętne koła Integral Active Steering (2008)."},
    komfort:{title:"Komfort: cichy wyścig konfiguratorów",
      desc:"To pozycje, którymi żyją konfiguratory: domykanie drzwi i podwójne szyby (W140, 1991), bezkluczykowy dostęp KEYLESS-GO (W220), aromatyzacja i programy Energizing (W222 po liftingu), panoramiczny dach Sky Lounge i klucz z ekranem w BMW G11, automatycznie otwierane drzwi G70 (2022)."}
  };

  CT.LAMP_TYPES=[
    {name:"Halogen",era:"od 1962 · standard przez 40 lat",
     desc:"Żarówka z żarnikiem w halogenowym gazie. Tania i łatwa w wymianie, ale żółtawa i krótka wiązka. Do dziś montowana w wersjach bazowych.",
     specs:["zasięg <b>~90 m</b>","barwa <b>3200 K</b> (żółtawa)","sterowanie <b>brak</b>"],
     beam:{len:.38,color:"#f2c14e",seg:0,px:false},
     shots:[{titles:["Mercedes-Benz_W123"],cap:"Mercedes W123 — szerokie prostokątne halogeny epoki lat 70./80."},
            {titles:["BMW_E30","BMW_3_Series_(E30)"],cap:"BMW E30 — klasyczne podwójne okrągłe reflektory"}]},
    {name:"Ksenon / Bi-ksenon",era:"BMW E32 · 1991 — pierwszy na świecie · Mercedes W210 · 1995",
     desc:"Łuk elektryczny zamiast żarnika: ~2× więcej światła i chłodniejsza barwa. Wymusił spryskiwacze i samopoziomowanie reflektorów.",
     specs:["zasięg <b>~150 m</b>","barwa <b>4300 K</b>","sterowanie <b>doświetlanie zakrętów</b>"],
     beam:{len:.55,color:"#cfe4ff",seg:0,px:false},
     shots:[{titles:["BMW_E32","BMW_7_Series_(E32)"],cap:"BMW 750i (E32) — pierwsze ksenony świata (1991), z wycieraczkami reflektorów"},
            {titles:["Mercedes-Benz_W210"],cap:"Mercedes W210 — „czterooki” przód, ksenony od 1995"}]},
    {name:"Full LED",era:"Mercedes CLS · 2010 — pierwszy pełny LED · W222 (2013) bez ani jednej żarówki",
     desc:"Diody zamiast żarówek: natychmiastowe świecenie, niski pobór prądu, dowolne kształty. Otworzyły drogę do świateł adaptacyjnych.",
     specs:["zasięg <b>~300 m</b>","barwa <b>5500 K</b> (biała)","sterowanie <b>adaptacyjne</b>"],
     beam:{len:.68,color:"#eef4ff",seg:0,px:false},
     shots:[{titles:["Mercedes-Benz_C218","Mercedes-Benz_CLS-Class_(C218)"],cap:"Mercedes CLS (C218) — pierwszy pełny LED z charakterystyczną „brwią” LED (2010)"},
            {titles:["Mercedes-Benz_W222","Mercedes-Benz_S-Class_(W222)"],cap:"Klasa S W222 — auto w 100% LED, podwójna sygnatura świateł dziennych (2013)"}]},
    {name:"Matrix / Multibeam LED",era:"Mercedes CLS · 2014 (24 diody) · klasa E 2016 (84 diody) · BMW Selective Beam",
     desc:"Wiązka podzielona na niezależne segmenty: długie światła mogą być włączone cały czas, a system „wycina” z wiązki nadjeżdżające auta.",
     specs:["zasięg <b>~480 m</b>","segmenty <b>24–84 na lampę</b>","sterowanie <b>kamera + mapa</b>"],
     beam:{len:.8,color:"#ffffff",seg:3,px:false},
     shots:[{titles:["Mercedes-Benz_W213","Mercedes-Benz_E-Class_(W213)"],cap:"Klasa E W213 — Multibeam LED, 84 diody na reflektor (2016)"},
            {titles:["BMW_G11","BMW_7_Series_(G11)"],cap:"BMW G11 — Adaptive LED z Selective Beam"}]},
    {name:"Laser / Digital Light",era:"BMW i8 · 2014 (laser, 600 m) · Mercedes 2018–2020 (Digital Light, 1,3 mln px)",
     desc:"BMW poszło w zasięg (laser do 600 m), Mercedes w rozdzielczość: 1,3 mln mikroluster na lampę pozwala wyświetlać na jezdni symbole i pasy prowadzące.",
     specs:["zasięg <b>do 600 m</b>","rozdzielczość <b>1,3 mln px/lampę</b>","sterowanie <b>projekcje na jezdni</b>"],
     beam:{len:.95,color:"#ffffff",seg:0,px:true},
     shots:[{titles:["BMW_i8"],cap:"BMW i8 — pierwsze seryjne światła laserowe z niebieskim akcentem (2014)"},
            {titles:["Mercedes-Benz_W223","Mercedes-Benz_S-Class_(W223)"],cap:"Klasa S W223 — Digital Light, trzy punktowe moduły projekcyjne (2020)"}]}
  ];
})();
