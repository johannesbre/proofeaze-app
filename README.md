# ProofEaze: innflyttingsbildet av ovnen

En app der leietakeren tar et bilde av ovnen ved innflytting, og utleieren bekrefter bildet eller ber om et nytt med en beskjed. Laget av gruppe 2 i PRO203 Smidig prosjekt, Høyskolen Kristiania Bergen, høsten 2026. Skjermene og tekstene følger Figma-designet vårt.

## Prøv appen

Testlenka: **https://johannesbre.github.io/proofeaze-app/**

Åpne den på mobilen. Lenka oppdateres hver gang noe merges til main.

Appen har ingen server ennå. Derfor spiller samme mobil både leietakeren Alex Berg og utleieren Kari Nilsen, med knappene «Gå videre som Kari (utleier)» og «Gå videre som Alex (leietaker)». Ingenting blir lagret: lastes siden på nytt, starter appen fra begynnelsen.

Slik ser du alle åtte skjermene: ta bilde og send, be om nytt bilde som Kari og skriv en beskjed, ta nytt bilde og send, og bekreft det nye bildet som Kari.

## Kjør appen selv

Du trenger Node.js 20.19 eller nyere i 20-serien, eller 22.12 eller nyere (vi bruker 24). Node 21 og 22.0 til 22.11 virker ikke, fordi Vite krever disse versjonene. Sjekk med `node -v`. npm følger med Node.

```sh
git clone https://github.com/johannesbre/proofeaze-app.git
cd proofeaze-app
npm ci
npm run dev
```

Åpne adressen som vises i terminalen, vanligvis http://localhost:5173.

| Kommando | Hva den gjør |
|---|---|
| `npm run dev` | Starter appen lokalt og oppdaterer den når du lagrer |
| `npm run build` | Bygger appen til mappa `dist` |
| `npm run preview` | Viser den bygde appen |
| `npm run lint` | Sjekker koden med oxlint |

Vil du åpne rett på en skjerm, legger du `?skjerm=navn` bak adressen, for eksempel http://localhost:5173/?skjerm=bildetErSendt. Det virker også på testlenka.

## Skjermene

| Nr. | Navn i appen | Tittel | Hvem |
|---|---|---|---|
| 1 | `taBilde` | Ta bilde av ovnen | Alex (leietaker) |
| 2 | `seOverBildet` | Se over bildet | Alex |
| 3 | `bildetErSendt` | Bildet er sendt | Alex |
| 4 | `innflyttingsbilde` | Innflyttingsbilde | Kari (utleier) |
| 5 | `bildetErBekreftet` | Bildet er bekreftet | Kari |
| 6 | `bedtOmNyttBilde` | Du har bedt om nytt bilde | Kari |
| 7 | `ovnenVedInnflytting` | Ovnen ved innflytting | Alex |
| 8 | `kariVilHaNyttBilde` | Kari vil ha et nytt bilde | Alex |

«Ferdig» på skjerm 7 åpner spørreskjemaet til testerne.

## Mappene

- `src/screens`: de åtte skjermene.
- `src/components`: delene skjermene deler: topplinja, skjermrammen, knappene, statuskortet, beskjedkortet, tekstfeltet, kameraet og lista over hvem som har bekreftet.
- `src/state`: det felles stedet for bildet, tida, statusen og beskjeden (`useSak()`), og `skrivTid()`, som skriver tida slik Figma gjør.
- `src/styles`: fargene og skrifta fra designsystemet i Figma.
- `src/App.jsx`: skjermkartet og tilbakeknappen.
- `.github/workflows/testlenka.yml`: bygger appen og legger den ut på GitHub Pages ved hver merge til main.

## Slik jobber vi

- main er låst. Alt kommer inn gjennom en pull request med minst én godkjenning.
- Hver lager sin egen branch for dagen og pusher én commit per levering, med saken først i meldingen, for eksempel «F15: Levering 2, skjerm 6».
- En av oss går gjennom alle pull requester mot Figma og klikker seg gjennom flyten før de merges. Den personens egne pull requester går en annen gjennom.
- Lappene og timene står i Scrumwise, og hver lapp settes til Done når pull requesten er merget.
- Definisjonen av ferdig og kodereglene står i [KODEREGLER.md](KODEREGLER.md).
