# Nousu

Salitreenien kirjaussovellus puhelimelle: oma treenijako, sarjat ja painot, kehityskäyrät ja treenihistoria. Toimii ilman nettiä, ja treenit tallentuvat vain omaan puhelimeen.

## Asennus iPhoneen

1. Avaa sovelluksen osoite Safarissa.
2. Napauta Jaa ja valitse Lisää Koti-valikkoon.

Treenit ovat vain puhelimessa. Tallenna varmuuskopio silloin tällöin: Historia → Varmuuskopio.

## Kehitys

Muokkaa tiedostoa `src/index.html` ja aja sitten:

```bash
python3 build.py
```

Komento päivittää juuren tiedostot `index.html`, `sw.js` ja `manifest.webmanifest`, jotka GitHub Pages julkaisee.

Testit (vaatii Playwrightin): `for t in treeni ohjelma esimerkki; do node tests/$t.js; done`

Fontti: Archivo, SIL Open Font License (`archivo-LICENSE.txt`).
