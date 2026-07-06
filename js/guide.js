/* ============================================================
   CarTimeline — przewodnik po nazwach i wersjach silnikowych
   Tłumaczy oznaczenia tak, żeby każdy się w nich odnalazł:
   klasy, liczby (dawniej pojemność, dziś poziom osiągów),
   drabinka AMG 35/43/53/63/65, hierarchia GT / GT S / GT R,
   serie BMW, xDrive i drabinka M.
   ============================================================ */
(function(){
  "use strict";
  var CT=window.CT=window.CT||{};

  var GUIDE=[
    {brand:"Mercedes-Benz",intro:"Nazwa Mercedesa czyta się od lewej: litera(y) = klasa nadwozia, liczba = poziom osiągów, końcówki = napęd i wersja.",
     decoders:[
      {badge:["Mercedes-AMG","C","43","4MATIC+"],
       notes:["pełnoprawne AMG — auto rozwijane przez AMG, nie pakiet stylistyczny","klasa: wielkość i segment (tu: kompaktowy sedan)","poziom w drabince AMG — patrz tabela niżej","napęd 4×4; „+” = w pełni zmienny rozdział momentu"]},
      {badge:["S","580","e","L","4MATIC"],
       notes:["klasa S — flagowa limuzyna","poziom osiągów (to NIE pojemność — pod maską 4.0 V8)","hybryda plug-in — ładowana z gniazdka","wersja przedłużona (long)","napęd na cztery koła"]}
     ],
     sections:[
      {title:"Klasy — litery mówią, jakie to auto",rows:[
        ["A / B","kompakty (hatchback / minivan); od nich zaczyna się gama"],
        ["C / E / S","sedany: C — kompaktowy, E — średni-wyższy, S — flagowiec. Litera wyznacza całą hierarchię marki"],
        ["CLA / CLS","czterodrzwiowe „coupé”: CLA na bazie klasy A, CLS na bazie E. CLS (2004) stworzył ten segment"],
        ["GLA / GLB / GLC / GLE / GLS","SUV-y: „GL” = SUV, ostatnia litera = odpowiednik klasy (GLC≈C, GLE≈E, GLS≈S). Do 2015: GLK, ML/Klasa M, GL"],
        ["G","Klasa G („Gelände”) — terenowa ikona produkowana od 1979 r. praktycznie bez zmian sylwetki"],
        ["SL / SLC","roadstery; SL = „Sport Leicht”, historia od 300 SL „Gullwing” (1954)"],
        ["AMG GT","samodzielne sportowe coupé zbudowane od zera przez AMG (nie ma „cywilnego” odpowiednika)"],
        ["EQ / EQA / EQE / EQS","elektryczne; EQE i EQS to elektryczne odpowiedniki klas E i S"],
        ["Maybach","ultraluksusowe wersje S i GLS — osobna marka w ramach Mercedesa"],
        ["V / Vito / Sprinter","vany i dostawcze"]]},
      {title:"Liczby i końcówki — co naprawdę znaczą",rows:[
        ["dawniej: 500 SE = 5.0 l","do lat 90. liczba ≈ pojemność silnika: 230 = 2.3 l, 560 SEL = 5.6 l. „D” = diesel, „E” = wtrysk (Einspritzung), „L” = długi"],
        ["dziś: C 300 ≠ 3.0 l","liczba to poziom osiągów w gamie — C 300 ma silnik 2.0 turbo. Wyższa liczba = mocniejsza wersja, nie większy silnik"],
        ["d","diesel (dawniej: CDI, BlueTEC)"],
        ["e","hybryda plug-in — ładowana z gniazdka (np. C 300 e)"],
        ["EQ Boost","miękka hybryda 48 V — rozrusznik-alternator dodaje ~20 KM, nie jeździ na samym prądzie"],
        ["4MATIC / 4MATIC+","napęd 4×4; „+” = zmienny rozdział momentu (potrafi być w 100% tylnonapędowy)"],
        ["L","wersja przedłużona (więcej miejsca z tyłu)"],
        ["Coupé / Cabriolet / T (kombi)","warianty nadwozia; „T” przy kombi = Touring"]]},
      {title:"Drabinka AMG — od pakietu po tor wyścigowy",rows:[
        ["AMG Line","tylko pakiet stylistyczny (zderzaki, felgi, kierownica) — zwykły silnik, to NIE jest AMG"],
        ["35 / 45","pełne AMG w kompaktach: 2.0 turbo, 306 KM (35) i do 421 KM (45 S) — najmocniejszy seryjny 4-cylinder świata"],
        ["43","wejście do „dużego” AMG: dawniej 3.0 V6 biturbo (367–390 KM), od 2022 w klasie C — 2.0 turbo 408 KM z elektryczną turbosprężarką rodem z F1"],
        ["53","3.0 R6 biturbo + EQ Boost 48 V (435–449 KM) — szybkie GT w codziennym wydaniu"],
        ["63","serce AMG: 4.0 V8 biturbo (do ~612 KM); wcześniej legendarne wolnossące 6.2 (M156) i 5.5 biturbo. „63 S E Performance” = V8 + hybryda plug-in (ponad 800 KM)"],
        ["65","6.0 V12 biturbo (630 KM) — wycofany ok. 2019 r.; V12 został tylko w Maybachu"],
        ["S","dopisek „S” = mocniejszy wariant danego poziomu (np. GT S, 63 S)"],
        ["Black Series","najbardziej torowa wersja — limitowana, przebudowana aerodynamika (GT Black Series: 730 KM)"]]},
      {title:"AMG GT — hierarchia wersji",rows:[
        ["GT","wersja bazowa: 4.0 V8 biturbo, 476 KM (pierwsza generacja C190)"],
        ["GT S","522 KM, elektronicznie sterowana blokada tylnego mostu"],
        ["GT C","557 KM, szersze nadwozie i tylna oś skrętna z GT R"],
        ["GT R","585 KM, „Bestia z Zielonego Piekła”: aktywna aerodynamika, 9-stopniowa kontrola trakcji z DTM"],
        ["GT Black Series","730 KM, płaska wałkorba (flat-plane) jak w autach wyścigowych — rekord Nürburgringu (2020)"],
        ["GT 4-Door (X290)","osobny model: 4-drzwiowe gran turismo na płycie klasy E (GT 63 S: 639 KM)"]]}
     ]},
    {brand:"BMW",intro:"BMW: pierwsza cyfra (lub litera) = seria, kolejne dwie = poziom osiągów, końcówki = paliwo i napęd.",
     decoders:[
      {badge:["M","340","d","xDrive"],
       notes:["litera M przed liczbą = M Performance — pomost między zwykłą wersją a pełnym M","seria 3, poziom osiągów „40” (3.0 R6)","diesel","napęd 4×4"]},
      {badge:["i7","M70","",""],
       notes:["„i” przed liczbą = model elektryczny (i4, i5, i7, iX)","najmocniejsza wersja M Performance (660 KM)","",""]}
     ],
     sections:[
      {title:"Serie i rodziny",rows:[
        ["1 / 2","kompakty; „2” to także coupé i Gran Coupé"],
        ["3 / 4","klasa średnia: 3 = sedan/kombi, 4 = coupé/kabriolet/Gran Coupé"],
        ["5 / 6 / 7 / 8","wyższe klasy: 5 — biznesowa, 7 — flagowiec, 8 — luksusowe GT"],
        ["X1 – X7","SUV-y (BMW mówi „SAV”); nieparzyste bardziej praktyczne, parzyste (X2, X4, X6) — „coupé”"],
        ["Z4","roadster"],
        ["i + liczba","elektryczne: i4, i5, i7, iX1… oraz osobne iX; historycznie i3/i8 (2013–2014) otworzyły erę EV w BMW"],
        ["Touring / Gran Coupé / GT","kombi / 4-drzwiowe coupé / (dawniej) podwyższony liftback"]]},
      {title:"Liczby i końcówki",rows:[
        ["dawniej: 318i = 1.8 l","historycznie dwie ostatnie cyfry = pojemność: 325i = 2.5 l, 750i = 5.0 l"],
        ["dziś: 330i = 2.0 turbo","liczba to poziom osiągów: 20 < 30 < 40 < 50; 340i i 540i mają ten sam silnik, inną skalę auta"],
        ["i","benzyna (historycznie: wtrysk paliwa)"],
        ["d","diesel (330d, M50d — diesel z 4 turbosprężarkami!)"],
        ["e","hybryda plug-in (330e, X5 50e); dawniej także „eDrive”"],
        ["sDrive / xDrive","napęd na jedną oś / na cztery koła"],
        ["Li","wersja przedłużona (seria 7 na rynki azjatyckie i nie tylko)"]]},
      {title:"Drabinka M — od pakietu po CSL",rows:[
        ["Pakiet M Sport","stylizacja i zawieszenie — zwykłe silniki; odpowiednik AMG Line"],
        ["M Performance (M340i, M50d, M60i)","fabryczny „półkrok”: mocniejszy silnik, mocniejsze hamulce, ale nie pełne M — odpowiednik AMG 43/53"],
        ["M (M2–M8, X5 M…)","pełnoprawne auta M GmbH: własne silniki, zawieszenie, blokady — odpowiednik AMG 63"],
        ["Competition","mocniejszy wariant M (np. M5 Competition: +25 KM, twardsze zawieszenie)"],
        ["CS / CSL","limitowane, odchudzone wersje torowe — odpowiednik Black Series; CSL = „Coupé Sport Leichtbau”"]]}
     ]}
  ];

  CT.buildGuide=function(root){
    var html="";
    GUIDE.forEach(function(g){
      html+='<section class="gsec"><h3>'+g.brand+"</h3>"+
        '<p class="gintro">'+g.intro+"</p>";
      g.decoders.forEach(function(d){
        html+='<div class="decoder">';
        d.badge.forEach(function(seg,i){
          if(!seg)return;
          html+='<span class="dseg"><b>'+seg+"</b><span>"+d.notes[i]+"</span></span>";
          if(i<d.badge.length-1&&d.badge[i+1])html+='<span class="dplus">+</span>';
        });
        html+="</div>";
      });
      g.sections.forEach(function(s){
        html+='<h4 class="gsub">'+s.title+"</h4>"+
          '<table class="gtable"><tbody>'+
          s.rows.map(function(r){
            return'<tr><td class="bdgcell"><span class="bdg">'+r[0]+"</span></td><td>"+r[1]+"</td></tr>";
          }).join("")+"</tbody></table>";
      });
      html+="</section>";
    });
    root.innerHTML=html;
  };
})();
