# img/ — własne zdjęcia elementów

Tu wrzucaj własne zdjęcia elementów do porównań liftingów (reflektory, ekrany, głośniki itd.).

Żeby użyć zdjęcia w porównaniu „przed / po”, w pliku `js/data-mercedes.js` (lub `data-bmw.js`)
dodaj czwarty element do wiersza `changes` danego liftingu:

```js
changes:[
  ["Reflektory","halogenowe","full LED", {before:"img/w205-lampa-przed.jpg", after:"img/w205-lampa-po.jpg"}],
  ...
]
```

Można podać ścieżkę lokalną (`img/...`) albo pełny URL. Jeśli czwartego elementu nie ma,
strona sama szuka zdjęcia elementu w Wikimedia Commons, a gdy go nie znajdzie — pokazuje
przycisk wyszukiwania w Google Grafika.
