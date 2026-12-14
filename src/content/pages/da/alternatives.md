---
title: For udviklere og beslutningstagere
description: Sådan sikrer du en app til bank, betaling eller transport uden at gøre Google til dørmand.
key: alternatives
order: 3
---

Målet er ikke mindre sikkerhed. Målet er sikkerhed, som du selv kontrollerer, og som ikke udelukker opdaterede, sikre telefoner.

## Princip: vurdér risikoen, ikke leverandøren

Spørg: *Hvad forsøger vi at beskytte imod, og hvilket signal siger faktisk noget om det?* Google Play Integrity siger primært noget om, hvorvidt Google har certificeret enheden. Det er et dårligt signal for de fleste trusler, en bank eller et transportselskab står over for.

## Konkrete alternativer

### Risikovurdering på serveren

Det meste svindel opdages bedst ud fra selve transaktionen: beløb, modtager, adfærdsmønstre, ny enhed, usædvanligt tidspunkt. Det virker på alle platforme og rammer også svindel, hvor kunden selv er blevet narret.

### Hardware-baserede nøgler og passkeys (FIDO2/WebAuthn)

Lad appen generere en nøgle i telefonens hardware-beskyttede keystore ved registrering, og bind kontoen til den nøgle. Så kan en stjålet adgangskode ikke bruges fra en anden enhed. Passkeys/FIDO2 er en åben standard, der virker på tværs af platforme.

### Android Key Attestation uden Googles dom

Android kan levere en hardware-signeret attestering af en nøgle, som bl.a. fortæller, om bootloaderen er låst, og hvilken nøgle styresystemet er verificeret med. Det kræver hverken Google Play-tjenester eller Googles godkendelse af styresystemet. Du kan derfor selv vælge at godkende sikre alternative styresystemer, f.eks. ved at tillade GrapheneOS’ officielle verified boot-nøgler. GrapheneOS har en [vejledning til netop dette](https://grapheneos.org/articles/attestation-compatibility-guide).

> **Vær opmærksom:** Attestering hjælper styresystemer, der kører med låst bootloader. Mange community-porte (f.eks. LineageOS på mange telefoner) kører med åben bootloader. For dem er det vigtigste, at appen slet ikke *kræver* attestering, men bruger signalet som én faktor i en samlet risikovurdering.

### Graduerede begrænsninger i stedet for blokering

Hvis en enhed ikke kan attesteres, så overvej lavere beløbsgrænser, ekstra bekræftelse ved nye modtagere eller en forsinkelse ved store overførsler i stedet for at blokere helt. Lad brugeren tage et informeret valg.

### En fuldgyldig alternativ adgang

Tilbyd hele tjenesten via web og en hardware-nøgle eller anden kodeviser. MitID viser, at det kan lade sig gøre: Ud over appen findes der fysiske alternativer som kodeviser, kodeoplæser og MitID-chip.

## Gode eksempler

Vi vil meget gerne fremhæve apps og tjenester, der gør det rigtigt. Kender du en dansk app, der virker på frie styresystemer eller bruger åben attestering? [Fortæl os om den](https://github.com/osquera/play-integrity-modstand/issues/new?template=app-report.yml).

## Til offentlige myndigheder og indkøbere

- Stil krav om **leverandørneutralitet** i udbud af digitale løsninger til borgerne.
- Sørg for, at nye løsninger, herunder **EU’s digitale identitetstegnebog**, ikke gentager fejlen med at kræve Google eller Apple.
- Kræv **åbenhed** om, hvilke integritetstjek borgerrettede apps udfører.
