# Definisjonen av ferdig og kodereglene

Vedtatt av hele gruppa mandag 14. desember, i starten av sprint 3.

## Definisjonen av ferdig

For hver lapp med kode:

1. Laget på egen branch og sendt som pull request.
2. Git-master har godkjent den mot Figma og kodereglene. Scrum master godkjenner pull requestene til git-master.
3. Akseptkriteriene er oppfylt, og en annen enn den som kodet, har sjekket det.
4. Den som godkjente, har klikket seg gjennom hele flyten.
5. Testet sammen med det som ligger på main.
6. Merget og synlig på testlenka.
7. Det som blir igjen etter reviewen, går på lista over veien videre.
8. Lappen er Done, timene er ført, og Remaining er 0.

For hele appen: Flyten virker på testlenka fra start til slutt, og PO har godkjent leveransetesten.

## Kodereglene

1. main er låst. Alt kommer inn gjennom en pull request med minst en godkjenning.
2. Branchen heter dag og navn, for eksempel `tirsdag-jonas`.
3. Commit-meldingen starter med saken, for eksempel «F11: Rapportutkastet».
4. Nye skjermer ligger i `src/screens` og nye komponenter i `src/components`, med en css-fil som heter det samme.
5. Bruk felleskomponentene (Skjerm, Topplinje, knappene, StatusKort og BeskjedKort) før du lager nye.
6. Farger hentes fra variablene i `src/styles/stil.css`, ikke som hex-koder.
7. Dato og klokkeslett skrives med `skrivTid()` fra `src/state/tid.js`, så tida er lik på alle skjermene.
8. Øverst i hver ny komponent står en kommentar om hvilke props den tar imot, og hva de betyr.
9. Kjør appen og klikk deg gjennom hele flyten før du åpner pull requesten, og legg ved skjermbilder av skjermene du har endret.
