# CarTimeline — oś czasu technologii motoryzacyjnych

Interaktywna strona dla fanów motoryzacji: historia premier technologii w samochodach
pokazana na osi czasu, z porównaniami marek, modeli i liftingów „przed / po”
element po elemencie.

## Funkcje

- **Oś czasu premier technologii** — 9 kategorii z podkategoriami (zegary i wyświetlacze,
  multimedia i łączność, systemy audio, oświetlenie, bezpieczeństwo, asystenci jazdy,
  napęd i skrzynie, zawieszenie i podwozie, komfort wnętrza), wzorowanych na sekcjach
  konfiguratorów aut premium. Filtrowanie kategorii podświetla punkty i rysuje linię
  trendu; podkategorie zawężają oś.
- **Tryb porównania marek** — Mercedes vs BMW: modele parami na jednej osi
  (Klasa S vs Seria 7, E vs 5, C vs 3). Kto pierwszy dał ksenony, cyfrowe zegary,
  autonomię poziomu 3?
- **Porównania liftingów „przed / po”** — każdy lifting (romb na pasku generacji) otwiera
  zestawienie zmian element po elemencie: atrapa, reflektory, kierownica, silniki…
  Każdy element ma sloty na zdjęcia przed/po: wolne zdjęcia detali ładują się
  z Wikimedia Commons / Wikipedii, a przy ich braku pojawia się celowany odnośnik
  do wyszukiwarki grafiki.
- **Zdjęcia elementów przy premierach** — punkty z kategorii lampy / zegary / ekrany /
  audio / komfort pokazują w szczegółach zdjęcie konkretnego elementu
  (np. głośnik Burmester, kokpit, reflektor), nie tylko sylwetkę auta.
- **Porównanie technologii reflektorów** — schematy wiązek (halogen → ksenon → LED →
  Matrix → laser/Digital Light) ze zdjęciami aut, na których debiutowały; sekcja
  pojawia się po wybraniu kategorii Oświetlenie.
- **Katalog wszystkich marek** — ponad 50 marek z profilami (kraj, rok założenia, linie
  modelowe, technologie-wizytówki) i wyszukiwarką. Pełne osie czasu mają na razie
  Mercedes-Benz i BMW; schemat danych jest wspólny, więc kolejne marki dokłada się
  jednym plikiem danych.

## Uruchomienie

Strona jest w pełni statyczna — bez bundlera i zależności:

```
python -m http.server 8000
# → http://localhost:8000
```

albo po prostu otwórz `index.html` w przeglądarce (zdjęcia z Wikipedii/Commons
wymagają internetu).

## Struktura

```
index.html            — szkielet strony
css/styles.css        — style (motyw jasny/ciemny)
js/wiki.js            — zdjęcia na żywo: Wikipedia REST + wyszukiwarka Wikimedia Commons
js/categories.js      — taksonomia technologii (kategorie, podkategorie, lampy)
js/catalog.js         — katalog wszystkich marek
js/data-mercedes.js   — pełna oś: Mercedes (S, E, C) + liftingi ze zmianami
js/data-bmw.js        — pełna oś: BMW (7, 5, 3) + liftingi ze zmianami
js/app.js             — routing (hash), rendering osi, detale, porównania
```

## Dodanie nowej marki

1. Utwórz `js/data-<marka>.js` według schematu z `data-mercedes.js`
   (`lanes` z generacjami i liftingami, `events` z `cat`/`sub`/`world`).
2. Dołącz plik w `index.html` i ustaw `timeline:true` w `js/catalog.js`.
3. Uogólnij mapowanie klucza marki w `route()` i `wikiTitles()` w `js/app.js`.

## Źródła zdjęć

Zdjęcia pobierane są na żywo z Wikipedii i Wikimedia Commons (wolne licencje);
kliknięcie zdjęcia prowadzi do strony pliku z autorem i licencją. Daty odnoszą się
do premier rynkowych.
