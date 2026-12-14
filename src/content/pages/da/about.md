---
title: Om siden
description: Hvem står bag, hvordan listen vedligeholdes, og hvordan du kan bidrage.
key: about
order: 6
---

Siden er startet af en dansk udvikler ([osquera](https://github.com/osquera)), der vedligeholder en LineageOS 23.2-port til sin telefon, og som opdagede, at hverdagens vigtigste apps nægter at virke på den. Siden er et privat initiativ og er ikke tilknyttet nogen virksomhed eller organisation.

## Sådan vedligeholdes listen

Hver app på listen er en lille datafil i [projektets GitHub-repo](https://github.com/osquera/play-integrity-modstand). Hvert punkt angiver, hvornår appen er testet, på hvilket styresystem og med hvilket resultat. Vi skriver kun det, der er testet. [Testvejledningen](https://github.com/osquera/play-integrity-modstand/blob/main/TESTING.md) beskriver, hvordan man dokumenterer, at det er Play Integrity, der blokerer. Finder du en fejl, eller har appen ændret sig, så [opret en indrapportering](https://github.com/osquera/play-integrity-modstand/issues/new?template=app-report.yml) eller send en pull request.

## Testopsætning

Siden kræver åbenhed af app-udbyderne, så her er åbenhed om vores egen testtelefon. Hver app på listen angiver sin egen opsætning, men de første tests er lavet på:

- **Telefon:** Unihertz Jelly Star med en uofficiel LineageOS 23.2-port (Android 16), bygget som `userdebug`.
- **Play-tjenester:** microG i stedet for Googles Play-tjenester.
- **Bootloader:** åben. Telefonen stoler kun på producentens nøgle, så den kan ikke låses igen med et andet styresystem. Hardware-attesteringen rapporterer ærligt, at bootloaderen er åben.
- **Root:** Magisk er installeret og skjult for de testede apps. Play Integrity giver samme dom (`NO_INTEGRITY`, ikke engang det laveste niveau) med og uden root skjult.
- **Build-fingerprint:** Buildet rapporterer i øjeblikket producentens oprindelige fingerprint, arvet fra den device tree, porten bygger på. Det er ikke et forsøg på at snyde, og det får ikke telefonen til at bestå.
- **Ingen snyd:** Vi bruger ingen lånte certificerede fingerprints, lækkede nøgler eller andre værktøjer til at narre Play Integrity. Pointen er netop at vise, hvad der sker for en ærlig telefon.

## Licens

Alt indhold og al kode er frigivet under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/deed.da), dvs. i det offentlige domæne. Du må kopiere, oversætte og genbruge det uden at spørge. App-navne og varemærker tilhører deres respektive ejere.

## Privatliv

Siden bruger ingen cookies, ingen analyseværktøjer og henter intet fra tredjeparter. Den hostes på Cloudflare Pages, som kan føre almindelige tekniske serverlogs.
