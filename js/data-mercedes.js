/* ============================================================
   CarTimeline — dane: Mercedes-Benz (klasy S, E, C)
   events: cat/sub → CT.CATS; world:true = premiera światowa.
   fl (liftingi): changes = [element, przed, po]; img = zapytania
   do wyszukiwarki Wikimedia Commons dla zdjęć przed/po.
   ============================================================ */
(function(){
  "use strict";
  var CT=window.CT=window.CT||{};
  CT.BRANDS=CT.BRANDS||{};

  CT.BRANDS.mb={
    name:"Mercedes-Benz", press:"group-media.mercedes-benz.com",
    tagline:"Pionier bezpieczeństwa: ABS, poduszka, ESP, PRE-SAFE i pierwsza certyfikowana autonomia poziomu 3.",
    lanes:[
      {cls:"S",name:"Klasa S",sub:"flagowiec Mercedesa",
       gens:[["W116",1972,1979],["W126",1979,1991],["W140",1991,1998],["W220",1998,2005],["W221",2005,2013],["W222",2013,2020],["W223",2020,2027]],
       fl:[
        {gen:"W126",year:1985,desc:"Nowe silniki, delikatnie odświeżone zderzaki i wnętrze — klasyk liftingu „po niemiecku”: zmiany głównie pod skórą.",
         changes:[
          ["Zderzaki i listwy","wąskie chromowane listwy boczne","szersze, gładkie osłony z tworzywa w kolorze szarości"],
          ["Koła","stalowe 14″ z kołpakami „Barock”","15″ felgi aluminiowe „Gullideckel”"],
          ["Silniki","gama M110/M116/M117 pierwszej serii","nowe M103 (3.0) i powiększone V8 4.2/5.6"],
          ["Technika","ABS w opcji","ABS szerzej dostępny, ASR (kontrola trakcji) od 1986"]],
         img:{before:"Mercedes-Benz W126 1981 sedan",after:"Mercedes-Benz W126 1986 560 SEL"}},
        {gen:"W140",year:1994,desc:"Zmienione atrapy i lampy, elektronika nowej generacji; do gamy wchodzi układ stabilizacji ESP (1995).",
         changes:[
          ["Atrapa","chromowana, osadzona „na” masce","węższa, płynniej zintegrowana z maską"],
          ["Kierunkowskazy","pomarańczowe klosze przednie","bezbarwne klosze, subtelniejsza grafika lamp"],
          ["Elektronika","pierwsza generacja modułów","ESP (1995) i asystent hamowania BAS (1996) — premiery światowe"]],
         img:{before:"Mercedes-Benz W140 1992",after:"Mercedes-Benz W140 1995 S-Klasse"}},
        {gen:"W220",year:2002,desc:"Lifting, który przyniósł PRE-SAFE i dopracowane zawieszenie Airmatic — jeden z ważniejszych liftów w historii klasy S.",
         changes:[
          ["Reflektory","klosze z wyraźnym podziałem soczewek","przeprojektowane, bi-ksenon z doświetlaniem zakrętów"],
          ["Zderzaki","gładkie, wąskie wloty","większe wloty powietrza, nowe progi"],
          ["Zawieszenie","AIRMATIC 1. generacji","AIRMATIC DC z szybszą regulacją tłumienia"],
          ["Bezpieczeństwo","PRE-SAFE niedostępny","PRE-SAFE — prewencyjna ochrona przed kolizją (premiera światowa)"]],
         img:{before:"Mercedes-Benz W220 1999 S 500",after:"Mercedes-Benz W220 2003 facelift"}},
        {gen:"W221",year:2009,desc:"Diodowe światła dzienne, nowe zderzaki, hybryda S 400 — pierwszy seryjny Mercedes z baterią litowo-jonową.",
         changes:[
          ["Światła dzienne","żarówkowe, w zderzaku","paski LED w reflektorach"],
          ["Lampy tylne","żarówkowe","pełny LED z nową grafiką"],
          ["Pas przedni","łagodne linie z 2005 r.","mocniej zarysowane zderzaki i atrapa"],
          ["Napęd","tylko spalinowe","S 400 HYBRID — pierwsza seryjna bateria litowo-jonowa"]],
         img:{before:"Mercedes-Benz W221 2006",after:"Mercedes-Benz W221 2010 facelift"}},
        {gen:"W222",year:2017,desc:"Nowe silniki (w tym powrót R6), Energizing Comfort, reflektory Multibeam i półautonomiczna jazda po liftingu.",
         changes:[
          ["Atrapa","pionowe lamele pojedyncze","trzy podwójne lamele w stylu Maybacha"],
          ["Reflektory","full LED, jedna „brew” dzienna","Multibeam LED z trzema modułami świateł dziennych (sygnatura „trzech pochodni”)"],
          ["Kierownica","klasyczne przyciski","nowa, z dotykowymi panelami Touch Control"],
          ["Silniki","V6 i starsze V8","nowy rzędowy R6 M256 z instalacją 48 V (ISG) i V8 M176"],
          ["Asystenci","Distronic Plus","półautonomiczna jazda z odczytem map i zmianą pasa"]],
         img:{before:"Mercedes-Benz W222 2014 S 500",after:"Mercedes-Benz W222 facelift 2018"}}
       ]},
      {cls:"E",name:"Klasa E",sub:"klasa średnia-wyższa",
       gens:[["W124",1984,1995],["W210",1995,2002],["W211",2002,2009],["W212",2009,2016],["W213",2016,2023],["W214",2023,2027]],
       fl:[
        {gen:"W210",year:1999,desc:"Odświeżenie z szerszą dostępnością COMAND i nowymi silnikami CDI — diesle common-rail zmieniają segment.",
         changes:[
          ["Pas przedni","zderzaki z 1995 r., wyraźne listwy","gładsze zderzaki, lekko przemodelowane „cztery oczy”"],
          ["Wnętrze","konsola pierwszej serii","nowa konsola, COMAND szerzej dostępny"],
          ["Silniki","diesle komorowe","CDI z common-rail — przełom w kulturze pracy i spalaniu"]],
         img:{before:"Mercedes-Benz W210 1996",after:"Mercedes-Benz W210 2000 facelift"}},
        {gen:"W211",year:2006,desc:"Po problemach z elektrohydraulicznymi hamulcami SBC lifting przywraca konwencjonalny układ — lekcja pokory dla elektroniki.",
         changes:[
          ["Hamulce","elektrohydrauliczne SBC","konwencjonalny układ hydrauliczny z Adaptive Brake"],
          ["Pas przedni","łagodna grafika reflektorów","ostrzejsze linie zderzaka i atrapy"],
          ["Wnętrze","krytykowana jakość detali","poprawione materiały i przełączniki"]],
         img:{before:"Mercedes-Benz W211 2003",after:"Mercedes-Benz W211 2007 facelift"}},
        {gen:"W212",year:2013,desc:"Duży lift: jednoczęściowe reflektory full-LED, pakiet Intelligent Drive ze stereo-kamerą — E wyprzedza klasę S o kilka miesięcy.",
         changes:[
          ["Reflektory","dwie oddzielne „oczy” po każdej stronie","jednoczęściowe reflektory, opcjonalnie full LED"],
          ["Atrapa","gwiazda na masce (wersje klasyczne)","wersja Avantgarde z dużą gwiazdą w grillu"],
          ["Asystenci","radar Distronic","Intelligent Drive: stereo-kamera, hamowanie przed pieszymi, asystent pasa"]],
         img:{before:"Mercedes-Benz W212 2010",after:"Mercedes-Benz W212 2013 facelift"}},
        {gen:"W213",year:2020,desc:"MBUX zastępuje COMAND, nowa kierownica z czujnikami pojemnościowymi, odświeżone pasy przednie.",
         changes:[
          ["Multimedia","COMAND Online","MBUX z asystentem „Hej Mercedes”"],
          ["Kierownica","czujnik dotyku w wieńcu (wibracje)","pojemnościowa detekcja dłoni na całym wieńcu"],
          ["Pas przedni","reflektory z 2016 r.","węższe reflektory, nowe zderzaki AMG-Line"]],
         img:{before:"Mercedes-Benz W213 2016 E-Klasse",after:"Mercedes-Benz W213 2021 facelift"}}
       ]},
      {cls:"C",name:"Klasa C",sub:"kompaktowy sedan (od 1993)",
       gens:[["W202",1993,2000],["W203",2000,2007],["W204",2007,2014],["W205",2014,2021],["W206",2021,2027]],
       fl:[
        {gen:"W202",year:1997,desc:"Asystent hamowania BAS w standardzie, odświeżone wnętrze i nowe silniki z rodziny M111/M112.",
         changes:[
          ["Pas przedni","zderzaki z 1993 r.","delikatnie przemodelowane zderzaki i atrapa"],
          ["Bezpieczeństwo","ABS","BAS w standardzie, ESP w opcji"],
          ["Silniki","starsze jednostki M111","nowe V6 M112, kompresorowe M111 EVO"]],
         img:{before:"Mercedes-Benz W202 1994",after:"Mercedes-Benz W202 1998 facelift"}},
        {gen:"W203",year:2004,desc:"Poprawa jakości materiałów (odpowiedź na krytykę), nowe lampy i multimedia drugiej generacji.",
         changes:[
          ["Reflektory","klosze ryflowane","przejrzyste klosze, nowa grafika"],
          ["Wnętrze","tworzywa krytykowane za jakość","nowa kierownica, lepsze materiały"],
          ["Multimedia","COMAND 1. gen","system 2. generacji z większym ekranem"]],
         img:{before:"Mercedes-Benz W203 2001",after:"Mercedes-Benz W203 2005 facelift"}},
        {gen:"W204",year:2011,desc:"Mocny lift: nowa deska rozdzielcza, diodowe światła dzienne, 10 nowych systemów asystujących.",
         changes:[
          ["Deska rozdzielcza","projekt z 2007 r.","całkowicie nowa, z ekranem wyżej osadzonym"],
          ["Światła dzienne","halogenowe","paski LED w zderzaku/reflektorach"],
          ["Asystenci","podstawowy zestaw","10 nowych systemów, m.in. asystent martwego pola i pasa"]],
         img:{before:"Mercedes-Benz W204 2008",after:"Mercedes-Benz W204 2012 facelift"}},
        {gen:"W205",year:2018,desc:"Cyfrowe zegary 12,3″, nowe multimedia i układy asystujące przeniesione z klasy S — mimo że to „tylko” lifting.",
         changes:[
          ["Zegary","analogowe z ekranem 5,5″","w pełni cyfrowe 12,3″ (opcja)"],
          ["Multimedia","ekran 7″/8,4″","ekran 10,25″, touchpad zamiast pokrętła"],
          ["Reflektory","LED High Performance","Multibeam LED z 84 diodami (opcja)"],
          ["Kierownica","klasyczna","z dotykowymi panelami jak w klasie S"]],
         img:{before:"Mercedes-Benz W205 2015",after:"Mercedes-Benz W205 2019 facelift"}}
       ]},
      {cls:"CLS",name:"CLS",sub:"czterodrzwiowe coupé (od 2004)",
       gens:[["C219",2004,2010],["C218",2011,2018],["C257",2018,2024]],
       fl:[
        {gen:"C218",year:2014,desc:"Lifting, przy którym zadebiutowały pierwsze na świecie matrycowe reflektory Multibeam LED — CLS znów wyprzedził klasę S.",
         changes:[
          ["Reflektory","bi-ksenon lub full LED z 2011 r.","Multibeam LED — 24 niezależnie sterowane diody na lampę (premiera światowa)"],
          ["Atrapa","dwie poprzeczne lamele","pojedyncza szeroka lamela i większa gwiazda"],
          ["Multimedia","COMAND z pokrętłem","COMAND Online z touchpadem nad pokrętłem"]],
         img:{before:"Mercedes-Benz C218 2012 CLS",after:"Mercedes-Benz C218 2015 facelift"}},
        {gen:"C257",year:2021,desc:"Delikatne odświeżenie trzeciej generacji: nowe zderzaki, kierownica i uporządkowana gama silników z 48 V.",
         changes:[
          ["Pas przedni","zderzaki z 2018 r.","zderzak w stylu AMG-Line w standardzie, nowa lamela atrapy"],
          ["Kierownica","klasyczna z przyciskami","kapsułowa z panelami dotykowymi"],
          ["Silniki","szeroka gama benzyn i diesli","tylko jednostki z miękką hybrydą 48 V"]],
         img:{before:"Mercedes-Benz C257 2018 CLS",after:"Mercedes-Benz C257 2021 facelift"}}
       ]},
      {cls:"GLE",name:"GLE (d. Klasa M)",sub:"SUV klasy wyższej (od 1997)",
       gens:[["W163",1997,2005],["W164",2005,2011],["W166",2011,2019],["V167",2019,2027]],
       fl:[
        {gen:"W163",year:2001,desc:"Duża poprawka pierwszej Klasy M po krytyce jakości: nowe wnętrze, lakierowane zderzaki, ESP w standardzie.",
         changes:[
          ["Zderzaki i listwy","szare, nielakierowane tworzywo","lakierowane w kolorze nadwozia"],
          ["Wnętrze","krytykowane tworzywa i spasowanie","nowa deska rozdzielcza, lepsze materiały"],
          ["Bezpieczeństwo","4ETS","ESP i asystent hamowania BAS w standardzie"]],
         img:{before:"Mercedes-Benz W163 1998 ML",after:"Mercedes-Benz W163 2002 facelift"}},
        {gen:"W166",year:2015,desc:"Lifting, który zmienił nazwę: Klasa M (ML) stała się GLE — literą „E” Mercedes uporządkował hierarchię SUV-ów.",
         changes:[
          ["Nazwa","ML — Klasa M","GLE: „GL” = SUV, „E” = pozycja odpowiadająca klasie E"],
          ["Pas przedni","reflektory i zderzaki z 2011 r.","nowe lampy full LED i zderzaki"],
          ["Skrzynia","7G-Tronic","9G-Tronic"],
          ["Napęd","benzyny i diesle","GLE 500 e — pierwszy SUV plug-in Mercedesa"]],
         img:{before:"Mercedes-Benz W166 2012 ML",after:"Mercedes-Benz W166 GLE 2016 facelift"}}
       ]},
      {cls:"GLS",name:"GLS (d. GL)",sub:"pełnowymiarowy SUV (od 2006)",
       gens:[["X164",2006,2012],["X166",2012,2019],["X167",2019,2027]],
       fl:[
        {gen:"X166",year:2016,desc:"GL staje się GLS — „klasą S wśród SUV-ów”: nowa nazwa, 9G-Tronic i odświeżony przód.",
         changes:[
          ["Nazwa","GL","GLS: „S” sygnalizuje flagowca w rodzinie SUV-ów"],
          ["Pas przedni","lampy i atrapa z 2012 r.","nowe reflektory LED i zderzaki"],
          ["Skrzynia","7G-Tronic","9G-Tronic"]],
         img:{before:"Mercedes-Benz X166 2013 GL",after:"Mercedes-Benz X166 GLS 2017 facelift"}}
       ]},
      {cls:"GT",name:"AMG GT",sub:"sportowe coupé AMG (od 2014)",
       gens:[["C190",2014,2021],["C192",2023,2027]],
       fl:[
        {gen:"C190",year:2018,desc:"Lifting z kokpitem rodem z wyścigów: cyfrowe zegary, dotykowe „klawisze” na konsoli i AMG Dynamics.",
         changes:[
          ["Zegary","analogowe ze wstawką ekranu","w pełni cyfrowe 12,3″"],
          ["Konsola","klasyczne przyciski","panele dotykowe z miniaturowymi ekranikami w kształcie V8"],
          ["Światła","full LED z 2014 r.","nowa grafika, standard w całej gamie"],
          ["Jazda","tryby DYNAMIC SELECT","AMG Dynamics — 6 charakterystyk aż po tryb driftu (GT R)"]],
         img:{before:"Mercedes-AMG GT 2015",after:"Mercedes-AMG GT 2019 facelift"}}
       ]}
    ],
    events:[
      /* ---- Klasa S ---- */
      {cls:"S",year:1978,gen:"W116",cat:"bezp",sub:"hamowanie",world:true,title:"ABS",desc:"Pierwszy na świecie seryjny układ zapobiegający blokowaniu kół, opracowany z Boschem. Dziś obowiązkowy w każdym nowym samochodzie."},
      {cls:"S",year:1981,gen:"W126",cat:"bezp",sub:"poduszki",world:true,title:"Poduszka powietrzna",desc:"Światowa premiera poduszki powietrznej kierowcy w aucie seryjnym, razem z pirotechnicznymi napinaczami pasów."},
      {cls:"S",year:1991,gen:"W140",cat:"komfort",sub:"dostep",title:"Domykanie i podwójne szyby",desc:"W140 wprowadza serwomechaniczne domykanie drzwi i bagażnika oraz podwójne szyby boczne — wzorzec wyciszenia na dwie dekady."},
      {cls:"S",year:1995,gen:"W140",cat:"bezp",sub:"stabilizacja",world:true,title:"ESP",desc:"System stabilizacji toru jazdy (z Boschem). Po „teście łosia” klasy A Mercedes wprowadził ESP do całej gamy."},
      {cls:"S",year:1998,gen:"W220",cat:"ekrany",sub:"system",title:"COMAND",desc:"Pierwszy zintegrowany, kolorowy wyświetlacz w desce rozdzielczej: nawigacja, telefon i audio w jednym systemie."},
      {cls:"S",year:1998,gen:"W220",cat:"podwozie",sub:"pneumatyka",title:"AIRMATIC",desc:"Zawieszenie pneumatyczne z adaptacyjnym tłumieniem w standardzie — początek ery „dywanu” klasy S i pozycja obowiązkowa konfiguratorów aut premium."},
      {cls:"S",year:1999,gen:"W220",cat:"asyst",sub:"tempomat",title:"Distronic",desc:"Radarowy aktywny tempomat — auto samo utrzymuje odstęp od poprzedzającego pojazdu. Fundament dzisiejszej półautonomii."},
      {cls:"S",year:1999,gen:"W220",cat:"komfort",sub:"dostep",title:"KEYLESS-GO",desc:"Bezkluczykowy dostęp i start z karty — dziś standardowa pozycja każdego konfiguratora, wtedy sensacja."},
      {cls:"S",year:2000,gen:"W220",cat:"podwozie",sub:"aktywne",title:"Active Body Control",desc:"Hydrauliczne siłowniki niemal eliminują przechyły nadwozia (debiut w CL, 1999). Pierwsze w pełni aktywne zawieszenie w produkcji seryjnej."},
      {cls:"S",year:2002,gen:"W220",cat:"bezp",sub:"prewencja",world:true,title:"PRE-SAFE",desc:"Prewencyjny system ochrony: gdy czujniki przewidują kolizję, auto napina pasy i domyka szyby przed uderzeniem."},
      {cls:"S",year:2005,gen:"W221",cat:"bezp",sub:"widocznosc",title:"Night View Assist",desc:"Aktywny noktowizor na podczerwień pokazuje drogę na ekranie zegarów — Mercedes i BMW zaprezentowały noktowizory w tym samym roku."},
      {cls:"S",year:2006,gen:"W221",cat:"bezp",sub:"hamowanie",title:"PRE-SAFE Brake",desc:"Radar hamuje autonomicznie przed przeszkodą: najpierw częściowo, od 2009 do pełnego zatrzymania. Prapoczątek dzisiejszych systemów AEB."},
      {cls:"S",year:2009,gen:"W221",cat:"naped",sub:"hybryda",world:true,title:"S 400 HYBRID",desc:"Pierwszy seryjny samochód z baterią litowo-jonową. Łagodna hybryda 48-konnym modułem elektrycznym otwiera elektryfikację klasy S."},
      {cls:"S",year:2013,gen:"W222",cat:"zegary",sub:"cyfrowe",title:"W pełni cyfrowe zegary",desc:"Pierwszy Mercedes bez analogowych wskazówek: dwa ekrany 12,3″ zastępują klasyczne zegary."},
      {cls:"S",year:2013,gen:"W222",cat:"lampy",sub:"przednie",world:true,title:"100% LED — zero żarówek",desc:"W222 to pierwszy samochód na świecie oświetlany wyłącznie diodami LED — w reflektorach, kabinie i lampach tylnych nie ma ani jednej żarówki."},
      {cls:"S",year:2013,gen:"W222",cat:"audio",sub:"premium",title:"Burmester High-End 3D",desc:"24 głośniki, 1540 W i tryb 3D — audio hi-endowej marki z Berlina staje się flagową pozycją konfiguratora klasy S."},
      {cls:"S",year:2013,gen:"W222",cat:"podwozie",sub:"aktywne",world:true,title:"Magic Body Control",desc:"Stereo-kamera skanuje nawierzchnię i przygotowuje zawieszenie na nierówności, zanim koło w nie wjedzie — pierwszy taki układ świata."},
      {cls:"S",year:2017,gen:"W222",cat:"komfort",sub:"klimat",title:"Energizing Comfort",desc:"Po liftingu klimatyzacja, aromatyzacja, masaże, oświetlenie i audio łączą się w programy „wellness” — komfort staje się systemem, nie listą opcji."},
      {cls:"S",year:2020,gen:"W223",cat:"ekrany",sub:"ekran",title:"MBUX 2. gen + OLED",desc:"Pionowy ekran OLED 12,8″, zegary z efektem 3D i wyświetlacz przezierny z rzeczywistością rozszerzoną (AR-HUD)."},
      {cls:"S",year:2020,gen:"W223",cat:"lampy",sub:"adaptacyjne",world:true,title:"Digital Light",desc:"1,3 mln mikroluster na reflektor: światła potrafią wyświetlać symbole ostrzegawcze i pasy prowadzące wprost na jezdni."},
      {cls:"S",year:2020,gen:"W223",cat:"podwozie",sub:"skret",title:"Tylna oś skrętna 10°",desc:"Tylne koła skręcają do 10 stopni: średnica zawracania długiej limuzyny spada poniżej 11 m — jak w aucie kompaktowym."},
      {cls:"S",year:2020,gen:"W223",cat:"audio",sub:"premium",title:"Burmester 4D",desc:"Przetworniki drgań w fotelach dodają do dźwięku wymiar odczuwalny ciałem; 31 głośników i 1750 W."},
      {cls:"S",year:2021,gen:"W223",cat:"bezp",sub:"poduszki",world:true,title:"Czołowe poduszki z tyłu",desc:"Pierwsze na świecie seryjne czołowe poduszki powietrzne dla pasażerów tylnej kanapy, rozwijane „miękko” z oparć przednich foteli."},
      {cls:"S",year:2022,gen:"W223",cat:"asyst",sub:"autonomia",world:true,title:"Drive Pilot — poziom 3",desc:"Pierwszy na świecie certyfikowany, sprzedawany system jazdy autonomicznej poziomu 3 — kierowca może legalnie oderwać wzrok od drogi w korku (Niemcy)."},
      /* ---- Klasa E ---- */
      {cls:"E",year:1987,gen:"W124",cat:"naped",sub:"awd",title:"4MATIC",desc:"Pierwszy napęd na cztery koła Mercedesa w limuzynie — automatycznie dołączana przednia oś z elektronicznym sterowaniem."},
      {cls:"E",year:1995,gen:"W210",cat:"lampy",sub:"przednie",title:"Ksenony w klasie E",desc:"Cztery lata po światowej premierze w BMW E32 ksenony trafiają do Mercedesa — wraz z czujnikami parkowania Parktronic."},
      {cls:"E",year:1999,gen:"W210",cat:"ekrany",sub:"system",title:"COMAND w klasie E",desc:"Rok po premierze w klasie S system multimedialny COMAND schodzi piętro niżej — klasyczne „spływanie” technologii."},
      {cls:"E",year:2002,gen:"W211",cat:"bezp",sub:"hamowanie",title:"Hamulce SBC",desc:"Elektrohydrauliczne hamowanie „by wire” z Boschem: szybsze narastanie ciśnienia, osuszanie tarcz. Po serii usterek wycofane przy liftingu — pouczająca lekcja branży."},
      {cls:"E",year:2003,gen:"W211",cat:"naped",sub:"skrzynia",world:true,title:"7G-Tronic",desc:"Pierwsza na świecie 7-biegowa skrzynia automatyczna — Mercedes odpowiada na 6-biegowy automat BMW dodatkowym przełożeniem."},
      {cls:"E",year:2009,gen:"W212",cat:"asyst",sub:"monitoring",title:"Attention Assist",desc:"Debiut systemu wykrywania zmęczenia kierowcy — w standardzie. Premiera odbyła się w klasie E, nie S."},
      {cls:"E",year:2013,gen:"W212",cat:"naped",sub:"skrzynia",world:true,title:"9G-Tronic",desc:"Pierwszy 9-biegowy automat z przekładnią hydrokinetyczną w segmencie premium — debiut w E 350 BlueTEC."},
      {cls:"E",year:2016,gen:"W213",cat:"zegary",sub:"cyfrowe",title:"Szklany kokpit",desc:"Dwa ekrany 12,3″ pod wspólną taflą — cyfrowe zegary trafiają do klasy E trzy lata po klasie S."},
      {cls:"E",year:2016,gen:"W213",cat:"lampy",sub:"adaptacyjne",title:"Multibeam LED (84 diody)",desc:"84 niezależnie sterowane diody na reflektor: wiązka omija nadjeżdżające auta, a długie mogą świecić bez przerwy."},
      {cls:"E",year:2017,gen:"W213",cat:"asyst",sub:"pas",title:"Jazda półautonomiczna",desc:"Drive Pilot utrzymuje pas, odstęp i prędkość do 210 km/h; zmiana pasa po kliknięciu kierunkowskazu."},
      {cls:"E",year:2020,gen:"W213",cat:"ekrany",sub:"system",title:"MBUX po liftingu",desc:"System MBUX z asystentem głosowym „Hej Mercedes” zastępuje COMAND w klasie E."},
      {cls:"E",year:2023,gen:"W214",cat:"ekrany",sub:"ekran",title:"Superscreen",desc:"Opcjonalny trzeci ekran dla pasażera, kamera do wideorozmów i aplikacje pokroju TikToka."},
      /* ---- Klasa C ---- */
      {cls:"C",year:2000,gen:"W203",cat:"ekrany",sub:"system",title:"COMAND w klasie C",desc:"Dwa lata po klasie S multimedia z nawigacją w kompaktowym sedanie. Łańcuch S → E → C domknięty w 24 miesiące."},
      {cls:"C",year:2014,gen:"W205",cat:"ekrany",sub:"ekran",title:"Ekran w stylu tabletu",desc:"Wolnostojący wyświetlacz nad konsolą i panel dotykowy — dwa lata po tym, jak zrobiło to BMW w serii 3 (F30)."},
      {cls:"C",year:2014,gen:"W205",cat:"podwozie",sub:"pneumatyka",title:"AIRMATIC w kompakcie",desc:"W205 jako pierwsze auto segmentu D oferuje pełne zawieszenie pneumatyczne — technologia flagowca w klasie C po 16 latach."},
      {cls:"C",year:2018,gen:"W205",cat:"zegary",sub:"cyfrowe",title:"Cyfrowe zegary (opcja)",desc:"Po liftingu klasa C dostaje w pełni cyfrowy ekran zegarów 12,3″ — pięć lat po debiucie w klasie S."},
      {cls:"C",year:2021,gen:"W206",cat:"zegary",sub:"cyfrowe",title:"Cyfrowe zegary w standardzie",desc:"Koniec analogowych wskazówek w klasie C: droga z flagowca do standardu zajęła 8 lat."},
      {cls:"C",year:2022,gen:"W206",cat:"ekrany",sub:"ekran",title:"MBUX + pionowy ekran",desc:"Pionowy ekran 11,9″ i MBUX drugiej generacji — wnętrze klasy C niemal jak w klasie S, rok po jej premierze."},
      {cls:"C",year:2022,gen:"W206",cat:"naped",sub:"hybryda",title:"Plug-in ~100 km zasięgu",desc:"C 300 e z baterią 25,4 kWh przejeżdża na prądzie ok. 100 km — kompakt premium zaczyna jeździć po mieście wyłącznie elektrycznie."},
      /* ---- CLS ---- */
      {cls:"CLS",year:2004,gen:"C219",cat:"podwozie",sub:"pneumatyka",title:"AIRMATIC w standardzie",desc:"Pierwsze czterodrzwiowe coupé świata debiutuje z pneumatycznym zawieszeniem w standardzie — komfort klasy S w nadwoziu o linii coupé. CLS zapoczątkował cały segment."},
      {cls:"CLS",year:2011,gen:"C218",cat:"lampy",sub:"przednie",world:true,title:"Pierwszy pełny LED świata",desc:"CLS drugiej generacji (pokazany w 2010 r.) jako pierwszy samochód seryjny oświetla drogę wyłącznie diodami — z charakterystyczną „brwią” świateł dziennych."},
      {cls:"CLS",year:2014,gen:"C218",cat:"lampy",sub:"adaptacyjne",world:true,title:"Multibeam LED (24 diody)",desc:"Pierwszy matrycowy reflektor Mercedesa: 24 niezależnie sterowane diody „wycinają” z wiązki nadjeżdżające auta. Dwa lata później klasa E dostała wersję z 84 diodami."},
      {cls:"CLS",year:2018,gen:"C257",cat:"naped",sub:"hybryda",title:"EQ Boost 48 V",desc:"CLS 450 z nowym R6 M256 i rozrusznikiem-alternatorem 48 V: 22 KM elektrycznej asysty, żeglowanie z wyłączonym silnikiem — miękka hybryda wchodzi do gamy na dobre."},
      /* ---- GLE ---- */
      {cls:"GLE",year:1997,gen:"W163",cat:"naped",sub:"awd",title:"4ETS zamiast blokad",desc:"Pierwszy SUV Mercedesa: elektroniczna kontrola trakcji 4ETS przyhamowuje buksujące koła zamiast ciężkich mechanicznych blokad — patent stosowany w SUV-ach do dziś."},
      {cls:"GLE",year:2005,gen:"W164",cat:"podwozie",sub:"pneumatyka",title:"AIRMATIC w SUV-ie",desc:"Druga generacja porzuca ramę na rzecz nadwozia samonośnego i oferuje pełne zawieszenie pneumatyczne z pakietem terenowym."},
      {cls:"GLE",year:2015,gen:"W166",cat:"naped",sub:"hybryda",title:"GLE 500 e — pierwszy SUV plug-in",desc:"Wraz ze zmianą nazwy z ML na GLE debiutuje pierwsza ładowana z gniazdka hybryda w SUV-ie Mercedesa: 3.0 V6 + 116-konny silnik elektryczny."},
      {cls:"GLE",year:2019,gen:"V167",cat:"podwozie",sub:"aktywne",world:true,title:"E-Active Body Control 48 V",desc:"Jedyne seryjne zawieszenie sterujące każdym kołem z osobna w sieci 48 V; tryb „bujania” potrafi uwolnić zakopane w piasku auto."},
      /* ---- GLS ---- */
      {cls:"GLS",year:2006,gen:"X164",cat:"komfort",sub:"fotele",title:"Siedem pełnowymiarowych miejsc",desc:"GL powstał z myślą o Ameryce: trzy rzędy foteli dla dorosłych i komfort limuzyny — fundament pozycji „klasy S wśród SUV-ów”."},
      {cls:"GLS",year:2019,gen:"X167",cat:"ekrany",sub:"ekran",title:"MBUX w trzech rzędach",desc:"Dwa ekrany 12,3″ z przodu, opcjonalne ekrany dla drugiego rzędu i tablet w podłokietniku, z którego pasażerowie sterują całym systemem."},
      /* ---- AMG GT ---- */
      {cls:"GT",year:2014,gen:"C190",cat:"naped",sub:"skrzynia",title:"Transaxle i „gorące V”",desc:"Skrzynia 7G-DCT przeniesiona do tylnej osi (układ transaxle) i V8 4.0 biturbo z turbosprężarkami w rozwidleniu bloku — recepta na idealny rozkład mas."},
      {cls:"GT",year:2016,gen:"C190",cat:"podwozie",sub:"skret",title:"GT R: tylna oś skrętna",desc:"„Bestia z Zielonego Piekła”: pierwsza skrętna tylna oś w Mercedesie, aktywna aerodynamika i 585 KM — wersja R rozpoczyna drabinkę GT → GT S → GT C → GT R."},
      {cls:"GT",year:2023,gen:"C192",cat:"naped",sub:"awd",title:"4MATIC+ w AMG GT",desc:"Druga generacja przechodzi na napęd obu osi z w pełni zmiennym rozdziałem momentu i trybem Drift — koniec czysto tylnonapędowego GT."}
    ]
  };
})();
