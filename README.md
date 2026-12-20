# Personlig flylogg ✈️

En enkel nettside for å føre logg over flyturene dine – for eksempel paragliding, hanggliding eller småfly.

## Hva den kan

- Registrere flyturer med **dato, sted, varighet og maks høyde**
- Vise en **oversikt** med antall turer, total flytid, lengste tur og høyeste høyde
- Vise et **stolpediagram** over maks høyde for de siste turene
- **Slette** turer, med mulighet til å angre
- Legge inn tre **eksempelturer** så du kan prøve siden

Alt lagres i nettleserens `localStorage`, så loggen er der neste gang du åpner siden. Ingenting sendes til en server.

## Slik kjører du den

Last ned prosjektet og åpne `index.html` i en nettleser. Du trenger ikke installere noe.

## Filer

| Fil | Hva den gjør |
|---|---|
| `index.html` | Selve nettsiden med skjemaet |
| `style.css` | Farger og utseende |
| `js/lagring.js` | Lagrer og henter flyturer fra nettleseren |
| `js/format.js` | Viser dato, tid og høyde på norsk |
| `js/visning.js` | Tegner oversikten, diagrammet og listen |
| `js/skjema.js` | Skjemaet, sletting, angre og oppstart |
