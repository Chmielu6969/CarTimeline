/* ============================================================
   CarTimeline — dane: BMW (serie 3, 5, 7)
   Ta sama struktura co data-mercedes.js.
   ============================================================ */
(function(){
  "use strict";
  var CT=window.CT=window.CT||{};
  CT.BRANDS=CT.BRANDS||{};

  CT.BRANDS.bmw={
    name:"BMW", press:"press.bmwgroup.com",
    tagline:"Pierwsze ksenony i laserowe reflektory świata, iDrive, Head-Up Display i sterowanie gestami.",
    lanes:[
      {cls:"7",name:"Seria 7",sub:"flagowiec BMW",
       gens:[["E23",1977,1986],["E32",1986,1994],["E38",1994,2001],["E65",2001,2008],["F01",2008,2015],["G11",2015,2022],["G70",2022,2027]],
       fl:[
        {gen:"E38",year:1998,desc:"Odświeżone lampy i nowe silniki; E38 do dziś uchodzi za wzór proporcji limuzyny.",
         changes:[
          ["Reflektory","szklane klosze, oddzielne wkłady","soczewkowe wkłady pod wspólnym kloszem, „ringi” w wersjach po 1998"],
          ["Silniki","V8 3.0/4.0","zmodernizowane V8 3.5/4.4, mocniejszy diesel"],
          ["Wnętrze","pierwsza nawigacja 4:3","szerokoekranowa nawigacja 16:9"]],
         img:{before:"BMW E38 1995 740i",after:"BMW E38 1999 facelift"}},
        {gen:"E65",year:2005,desc:"Złagodzenie kontrowersyjnej stylistyki Chrisa Bangle'a; do oferty wchodzi kamera termowizyjna Night Vision.",
         changes:[
          ["Tył","wysoka, ostro cięta klapa („Bangle butt”)","złagodzona linia bagażnika, nowe lampy LED"],
          ["Przód","wąskie reflektory z „powieką”","większe reflektory, przemodelowane nerki"],
          ["Technika","iDrive 1. generacji","uproszczone menu iDrive, Night Vision w opcji"]],
         img:{before:"BMW E65 2002 745i",after:"BMW E65 2006 facelift"}},
        {gen:"G11",year:2019,desc:"Grill większy o 40% — początek nowej, głośno dyskutowanej estetyki BMW; iDrive 7 i Laserlight szerzej dostępne.",
         changes:[
          ["Atrapa","nerki klasycznych proporcji","jednoczęściowa rama, powierzchnia większa o 40%"],
          ["Reflektory","podwójne ringi LED","smuklejsze lampy, Laserlight szerzej dostępny"],
          ["Kokpit","iDrive 6, zegary hybrydowe","iDrive 7 Live Cockpit Professional w standardzie"]],
         img:{before:"BMW G11 2016 750i",after:"BMW G11 2019 facelift 745e"}}
       ]},
      {cls:"5",name:"Seria 5",sub:"klasa średnia-wyższa",
       gens:[["E12",1972,1981],["E28",1981,1988],["E34",1988,1995],["E39",1995,2003],["E60",2003,2010],["F10",2010,2017],["G30",2017,2023],["G60",2023,2027]],
       fl:[
        {gen:"E39",year:2000,desc:"Debiut świetlnych ringów „angel eyes” — najbardziej rozpoznawalny motyw świetlny BMW narodził się przy liftingu.",
         changes:[
          ["Światła pozycyjne","zwykłe żarówki w reflektorze","świetlne ringi „angel eyes” — nowa sygnatura marki"],
          ["Kierunkowskazy","pomarańczowe klosze","białe klosze przednie, LED z tyłu"],
          ["Multimedia","nawigacja 4:3","szerokoekranowa 16:9"]],
         img:{before:"BMW E39 1996 528i",after:"BMW E39 2001 facelift angel eyes"}},
        {gen:"E60",year:2007,desc:"iDrive z przyciskami skrótów, lekko odświeżona stylistyka, nowe silniki.",
         changes:[
          ["iDrive","samotne pokrętło bez skrótów","przyciski bezpośredniego dostępu wokół kontrolera"],
          ["Lampy","ksenon, żarówkowe kierunkowskazy","LED-owe kierunkowskazy i „brwi” w reflektorach"],
          ["Silniki","gama z 2003 r.","nowe R6 z serii N52/N53, mocniejsze diesle"]],
         img:{before:"BMW E60 2004 530i",after:"BMW E60 2008 facelift"}},
        {gen:"F10",year:2013,desc:"Full LED w opcji, nowe multimedia z dotykowym kontrolerem iDrive Touch.",
         changes:[
          ["Reflektory","ksenon standard","adaptacyjne full LED w opcji"],
          ["iDrive","klasyczny kontroler","iDrive Touch z panelem dotykowym na pokrętle"],
          ["Asystenci","kamera cofania","Driving Assistant Plus, aktywna ochrona pieszych"]],
         img:{before:"BMW F10 2010 535i",after:"BMW F10 2014 facelift"}},
        {gen:"G30",year:2020,desc:"Live Cockpit Professional w standardzie, hybrydy plug-in w większości wersji.",
         changes:[
          ["Zegary","analogowo-cyfrowe w bazie","Live Cockpit Professional 12,3″ w standardzie"],
          ["Pas przedni","nerki z 2017 r.","większa, jednoczęściowa atrapa, węższe reflektory"],
          ["Napęd","pojedyncza hybryda 530e","plug-in 530e/545e, miękka hybryda 48 V w dieslach"]],
         img:{before:"BMW G30 2017 530d",after:"BMW G30 2021 facelift"}}
       ]},
      {cls:"3",name:"Seria 3",sub:"kompaktowy sedan",
       gens:[["E21",1975,1982],["E30",1982,1990],["E36",1990,1998],["E46",1998,2005],["E90",2005,2012],["F30",2012,2019],["G20",2019,2027]],
       fl:[
        {gen:"E46",year:2001,desc:"Nowe pasy przednie, ksenony szerzej dostępne, sztywniejsza karoseria.",
         changes:[
          ["Pas przedni","reflektory z 1998 r.","nowa maska, szersze nerki, przemodelowane lampy"],
          ["Światła","ksenon tylko w opcji topowej","bi-ksenon szerzej dostępny, LED z tyłu (coupé)"],
          ["Nadwozie","pierwsza seria","zwiększona sztywność, drobne zmiany zawieszenia"]],
         img:{before:"BMW E46 1999 328i",after:"BMW E46 2002 facelift"}},
        {gen:"E90",year:2008,desc:"iDrive nowej generacji (CIC) — pierwszy naprawdę dopracowany interfejs BMW trafia do kompaktu.",
         changes:[
          ["Multimedia","krytykowany iDrive CCC","nowy iDrive CIC z twardym dyskiem i szybkim menu"],
          ["Pas przedni","łagodne linie z 2005 r.","przetłoczenia maski, nowe zderzaki"],
          ["Lampy","żarówkowe kierunkowskazy","LED-owe paski w lampach tylnych"]],
         img:{before:"BMW E90 2005 330i",after:"BMW E90 2009 facelift"}},
        {gen:"F30",year:2015,desc:"Reflektory full-LED w opcji, poprawione zawieszenie i multimedia.",
         changes:[
          ["Reflektory","ksenon","full LED w opcji, nowa grafika świateł"],
          ["Zawieszenie","krytykowane tłumienie","przestrojone amortyzatory i układ kierowniczy"],
          ["Silniki","N20/N55","nowa modułowa rodzina B48/B58"]],
         img:{before:"BMW F30 2012 328i",after:"BMW F30 2016 facelift 340i"}},
        {gen:"G20",year:2022,desc:"Zakrzywiony Curved Display z iDrive 8 zastępuje klasyczne zegary i ekran — rewolucja w kokpicie serii 3.",
         changes:[
          ["Kokpit","zegary 12,3″ + ekran 10,25″ oddzielnie","jedna zakrzywiona tafla: 12,3″ + 14,9″ (iDrive 8)"],
          ["Konsola","dźwignia automatu","mały przełącznik zamiast lewarka"],
          ["Pas przedni","zderzaki z 2019 r.","nowe zderzaki, węższe reflektory LED"]],
         img:{before:"BMW G20 2019 330i",after:"BMW G20 2022 facelift"}}
       ]},
      {cls:"X5",name:"X5",sub:"SUV klasy wyższej (od 1999)",
       gens:[["E53",1999,2006],["E70",2006,2013],["F15",2013,2018],["G05",2018,2027]],
       fl:[
        {gen:"E53",year:2003,desc:"Lifting, przy którym zadebiutował xDrive — elektronicznie sterowany napęd 4×4, dziś znak firmowy całej gamy BMW.",
         changes:[
          ["Napęd","stały rozdział momentu 38:62","xDrive — sprzęgło wielopłytkowe o zmiennym rozdziale"],
          ["Reflektory","ksenony z klasyczną grafiką","nowa grafika z ringami „angel eyes”"],
          ["Silniki","M54/M62","nowe 4.4 V8 (N62) i mocniejszy 3.0d"]],
         img:{before:"BMW E53 2000 X5",after:"BMW E53 2004 facelift"}},
        {gen:"G05",year:2023,desc:"Curved Display z iDrive 8, przeprojektowane światła i hybrydy — X5 dogania limuzyny pod względem kokpitu.",
         changes:[
          ["Kokpit","zegary 12,3″ + osobny ekran","zakrzywiona tafla Curved Display z iDrive 8"],
          ["Światła","adaptacyjny LED","Matrix LED, opcjonalne „Iconic Glow” w atrapie"],
          ["Napęd","45e / M50i","plug-in 50e (490 KM) i miękkie hybrydy 48 V"]],
         img:{before:"BMW G05 2019 X5",after:"BMW G05 2023 facelift"}}
       ]}
    ],
    events:[
      /* ---- Seria 7 ---- */
      {cls:"7",year:1980,gen:"E23",cat:"ekrany",sub:"system",title:"Komputer pokładowy",desc:"E23 jako jedno z pierwszych aut w Europie dostaje elektroniczny komputer pokładowy i system kontroli Check Control — początek cyfryzacji kokpitu."},
      {cls:"7",year:1987,gen:"E32",cat:"podwozie",sub:"aktywne",title:"Elektroniczne amortyzatory EDC",desc:"Elektroniczna regulacja tłumienia (EDC) dostosowuje zawieszenie do drogi i stylu jazdy — elektronika wkracza do podwozia."},
      {cls:"7",year:1991,gen:"E32",cat:"lampy",sub:"przednie",world:true,title:"Pierwsze ksenony świata",desc:"BMW 750i jako pierwsze seryjne auto dostaje reflektory ksenonowe — dwukrotnie jaśniejsze od halogenów. Mercedes odpowiedział 4 lata później."},
      {cls:"7",year:1994,gen:"E38",cat:"ekrany",sub:"system",title:"Nawigacja fabryczna",desc:"E38 jako pierwsze europejskie auto oferuje zintegrowaną nawigację satelitarną z ekranem w konsoli."},
      {cls:"7",year:2001,gen:"E65",cat:"ekrany",sub:"sterowanie",title:"iDrive",desc:"Jeden kontroler-pokrętło i centralny ekran zamiast dziesiątek przycisków. Początkowo krytykowany, dziś standard w całej branży."},
      {cls:"7",year:2001,gen:"E65",cat:"naped",sub:"skrzynia",world:true,title:"6-biegowy automat",desc:"E65 z przekładnią ZF 6HP to pierwszy samochód świata z 6-biegową skrzynią automatyczną — początek „wojny na biegi”."},
      {cls:"7",year:2001,gen:"E65",cat:"podwozie",sub:"aktywne",title:"Dynamic Drive",desc:"Aktywne stabilizatory hydrauliczne niemal eliminują przechyły w zakrętach, a na prostej odsprzęgają się dla komfortu."},
      {cls:"7",year:2005,gen:"E65",cat:"bezp",sub:"widocznosc",title:"Night Vision",desc:"Kamera termowizyjna pokazuje pieszych i zwierzęta daleko poza zasięgiem reflektorów."},
      {cls:"7",year:2008,gen:"F01",cat:"podwozie",sub:"skret",title:"Integral Active Steering",desc:"Tylna oś skręca przeciwnie do przedniej przy małych prędkościach i zgodnie przy dużych — zwrotność kompaktu w 5-metrowej limuzynie."},
      {cls:"7",year:2009,gen:"F01",cat:"naped",sub:"skrzynia",title:"8-biegowy automat ZF",desc:"Przekładnia ZF 8HP debiutuje w 760i — stanie się najpopularniejszym automatem świata, montowanym od BMW po Rolls-Royce'a."},
      {cls:"7",year:2015,gen:"G11",cat:"zegary",sub:"cyfrowe",title:"Cyfrowe zegary (opcja)",desc:"Wielofunkcyjny wyświetlacz 12,3″ — cyfrowy, choć stylizowany na klasyczne zegary. Dwa lata po W222."},
      {cls:"7",year:2015,gen:"G11",cat:"ekrany",sub:"sterowanie",title:"Sterowanie gestami",desc:"Machnięcie ręką zmienia głośność, tablet dla pasażerów tylnej kanapy, klucz z wyświetlaczem Display Key."},
      {cls:"7",year:2015,gen:"G11",cat:"lampy",sub:"przednie",title:"Laserlight",desc:"Po premierze w i8 (2014) światła laserowe o zasięgu do 600 m trafiają do limuzyny — dwukrotnie dalej niż LED."},
      {cls:"7",year:2015,gen:"G11",cat:"audio",sub:"premium",title:"Bowers & Wilkins Diamond",desc:"10 głośników z membranami Kevlar i diamentowe kopułki wysokotonowe, podświetlane maskownice — audio jubilerskiej klasy w konfiguratorze serii 7."},
      {cls:"7",year:2022,gen:"G70",cat:"ekrany",sub:"ekran",title:"Theatre Screen 31″ 8K",desc:"Opuszczany z podsufitki ekran kinowy 31 cali w rozdzielczości 8K dla pasażerów drugiego rzędu."},
      {cls:"7",year:2022,gen:"G70",cat:"zegary",sub:"cyfrowe",title:"Curved Display",desc:"Zakrzywiona tafla łącząca zegary 12,3″ i ekran centralny 14,9″ — nowy kokpit wszystkich BMW."},
      {cls:"7",year:2022,gen:"G70",cat:"komfort",sub:"dostep",title:"Drzwi automatyczne",desc:"G70 otwiera i domyka drzwi elektrycznie — przyciskiem, z ekranu lub aplikacji; z czujnikami chroniącymi przed uderzeniem w przeszkodę."},
      {cls:"7",year:2024,gen:"G70",cat:"asyst",sub:"autonomia",title:"Personal Pilot — poziom 3",desc:"BMW dołącza do Mercedesa z certyfikowaną jazdą autonomiczną poziomu 3 do 60 km/h (Niemcy) — dwa lata po Drive Pilocie."},
      /* ---- Seria 5 ---- */
      {cls:"5",year:2003,gen:"E60",cat:"zegary",sub:"hud",title:"Head-Up Display",desc:"Pierwszy wyświetlacz przezierny w europejskim aucie seryjnym: prędkość i nawigacja wprost na szybie."},
      {cls:"5",year:2010,gen:"F10",cat:"audio",sub:"premium",title:"Bang & Olufsen High End",desc:"16 głośników, 1200 W i wysuwany z deski rozdzielczej głośnik centralny „Acoustic Lens” — duńskie audio wjeżdża do konfiguratora serii 5."},
      {cls:"5",year:2013,gen:"F10",cat:"asyst",sub:"tempomat",title:"Driving Assistant Plus",desc:"Pakiet kamer i radarów: aktywny tempomat z funkcją Stop&Go, ostrzeganie o kolizji i pieszych."},
      {cls:"5",year:2017,gen:"G30",cat:"asyst",sub:"parkowanie",title:"Zdalne parkowanie",desc:"G30 parkuje bez kierowcy w środku — sterowane kluczykiem Display Key; do tego półautonomia do 210 km/h."},
      {cls:"5",year:2023,gen:"G60",cat:"asyst",sub:"pas",title:"Highway Assistant",desc:"Jazda bez rąk na kierownicy do 130 km/h (poziom 2+); zmiana pasa potwierdzana… spojrzeniem w lusterko."},
      /* ---- Seria 3 ---- */
      {cls:"3",year:1985,gen:"E30",cat:"naped",sub:"awd",title:"325iX — pierwsze 4×4 BMW",desc:"Stały napęd obu osi z centralnym dyferencjałem wiskotycznym — protoplasta dzisiejszego xDrive, dwa lata przed 4MATIC."},
      {cls:"3",year:2012,gen:"F30",cat:"ekrany",sub:"ekran",title:"Wolnostojący ekran",desc:"Seria 3 wprowadza ekran „tabletowy” nad konsolą — dwa lata przed Mercedesem W205. Stylistyczny standard następnej dekady."},
      {cls:"3",year:2019,gen:"G20",cat:"zegary",sub:"cyfrowe",title:"Live Cockpit Professional",desc:"W pełni cyfrowe zegary 12,3″ w serii 3 — sześć lat po klasie S, cztery po serii 7."},
      {cls:"3",year:2019,gen:"G20",cat:"asyst",sub:"parkowanie",title:"Reversing Assistant",desc:"Auto zapamiętuje ostatnie 50 m jazdy i samo wycofuje po własnych śladach — ratunek w wąskich uliczkach i garażach."},
      /* ---- X5 ---- */
      {cls:"X5",year:1999,gen:"E53",cat:"podwozie",sub:"pneumatyka",title:"SAV z pneumatyką tylnej osi",desc:"BMW nazwało X5 „Sports Activity Vehicle”: samonośne nadwozie, prowadzenie limuzyny i opcjonalne pneumatyczne zawieszenie tylnej osi zamiast terenowej ramy."},
      {cls:"X5",year:2003,gen:"E53",cat:"naped",sub:"awd",title:"xDrive",desc:"Debiut xDrive: elektronicznie sterowane sprzęgło wielopłytkowe płynnie przerzuca moment między osiami. Dziś to najpopularniejsze oznaczenie w cennikach BMW."},
      {cls:"X5",year:2013,gen:"F15",cat:"zegary",sub:"hud",title:"Head-Up Display w X5",desc:"Kolorowy wyświetlacz przezierny trafia do SUV-a — dekadę po premierze w serii 5."},
      {cls:"X5",year:2018,gen:"G05",cat:"lampy",sub:"przednie",title:"Laserlight w SUV-ie",desc:"Reflektory laserowe o zasięgu do 500 m schodzą z limuzyn do SUV-a; do tego pakiet xOffroad z reduktorami charakterystyki napędu."}
    ]
  };
})();
