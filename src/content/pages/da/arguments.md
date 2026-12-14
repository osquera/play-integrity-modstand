---
title: Argumenter
description: Hvorfor kritisk infrastruktur ikke bør kræve Play Integrity og svar på de indvendinger, banker og udbydere typisk har.
key: arguments
order: 2
---

Vi tager sikkerhed alvorligt. Det er netop derfor, vi mener, at Google Play Integrity er det forkerte værktøj til kritisk infrastruktur.

## 1. Play Integrity er kun Google's godkendelse, ikke sikkerhed

Play Integrity svarer på spørgsmålet: *“Er det her en enhed og software, som Google har certificeret?”* Det er ikke det samme som *“Er den her telefon sikker?”*

- En certificeret telefon, der ikke har fået sikkerhedsopdateringer i årevis, kan stadig bestå det niveau, de fleste apps tjekker for.
- En telefon med et opdateret, sikkerhedsfokuseret styresystem som GrapheneOS eller LineageOS bliver afvist, fordi Google ikke har certificeret det.

Et tjek, der lukker den gamle, usikre telefon ind og smider den opdaterede ud, er ikke et sikkerhedstjek. Det er en licens-kontrol.

## 2. Én privat, udenlandsk virksomhed får vetoret over samfundets infrastruktur

Når en dansk bank, MobilePay eller et transportselskab kræver Play Integrity, overlader de beslutningen om, *hvem der må bruge tjenesten*, til Google. Google kan ændre reglerne, og har gjort det flere gange, uden at spørge banken, kunden eller danske myndigheder.

Det er svært at forene med ønsket om europæisk digital suverænitet. Kritisk infrastruktur bør ikke have en afhængighed, som ingen i Danmark kan kontrollere.

## 3. Det cementerer et duopol

På mobilen findes reelt kun to valg: Google og Apple. Når samfundskritiske apps kræver et af dem, bliver det umuligt for alternativer — europæiske eller frie — at få fodfæste. EU har udpeget Alphabet (Google) som *gatekeeper* under forordningen om digitale markeder (DMA), netop fordi deres kontrol over Android har den slags effekter.

## 4. Det udelukker mennesker, ikke kun "nørder"

Det er ikke kun brugere af frie styresystemer, der rammes:

- Ældre telefoner, som ikke længere opfylder Googles krav.
- Telefoner uden Googles tjenester, f.eks. visse Huawei-modeller.
- Alternative platforme som Sailfish OS og Linux-telefoner.
- Folk, der af principielle eller privatlivsmæssige grunde ikke vil have en Google-konto.

Hvis man skal være kunde hos Google for at betale en busbillet eller tjekke sin saldo, er det ikke længere et frit valg.

## 5. Webversionen virker jo allerede

Mange af de samme banker tilbyder netbank i en almindelig browser, også på en computer, hvor der intet Play Integrity-tjek er. Hvis tjenesten kan drives sikkert på en pc, kan den også drives sikkert på en telefon uden Googles godkendelse.

## 6. Der findes bedre alternativer

Sikkerhed bør bygges på mekanismer, der ikke afhænger af én leverandørs forretningsinteresser: hardware-baseret nøgleattestering, passkeys/FIDO2, transaktionsgrænser og risikovurdering på serveren. Se [For udviklere](/alternativer/).

---

## Typiske indvendinger og vores svar

### “Vi har brug for det for at bekæmpe svindel.”

Svindel er et reelt problem. Men langt det meste svindel sker ved, at kunden bliver narret til selv at godkende en betaling eller udlevere koder (såkaldt social engineering), ikke ved at en angriber kører appen på et usædvanligt styresystem. Det beskytter Play Integrity ikke imod.

### “Root og modificerede telefoner er usikre.”

En telefon kan være kompromitteret, uanset om den er certificeret af Google, og et frit styresystem er ikke det samme som en roottet telefon. Vurdér den reelle risiko, ikke om Google har sat et stempel. Ønsker man at kende telefonens tilstand, kan hardware-baseret nøgleattestering give konkrete oplysninger (f.eks. om bootloaderen er låst) uden at gøre Google til dørmand.

### “PSD2 og myndighederne kræver det.”

Lad os citere reglen direkte. [Delegeret forordning (EU) 2018/389](https://eur-lex.europa.eu/legal-content/DA/TXT/?uri=CELEX:32018R0389), artikel 9, stk. 3, siger, at når stærk kundeautentifikation sker på en multifunktionel anordning (f.eks. en mobiltelefon), skal de afbødende foranstaltninger omfatte:

> a) brug af adskilte sikre gennemførelsesmiljøer gennem det software, som er installeret i den multifunktionelle anordning
>
> b) mekanismer til at sikre, at hverken software eller anordning er blevet ændret af betaleren eller af tredjemand
>
> c) mekanismer til at afbøde følgerne af eventuelle ændringer.

Punkt b) er det, banker vil henvise til, og det er rigtigt, at et selvvalgt styresystem er en ændring foretaget af betaleren. Men læs reglen til ende:

- **Den nævner ikke Google, Play Integrity eller nogen anden leverandør.** Den kræver *mekanismer*, ikke en bestemt virksomheds godkendelse.
- **Punkt b) kan opfyldes uden Google.** Verified boot og hardware-baseret nøgleattestering fortæller præcist, om styresystemet er ændret, og med hvilken nøgle det er signeret. Det er et mere direkte svar på spørgsmålet end Googles certificeringsdom.
- **Punkt c) forudsætter, at ændringer sker, og kræver, at følgerne *afbødes*, ikke at kunden udelukkes.** Lavere beløbsgrænser, ekstra bekræftelse og risikovurdering er netop afbødende foranstaltninger.
- **Punkt a) handler om et adskilt sikkert miljø**, dvs. telefonens hardware-beskyttede nøglebeholder (TEE/StrongBox). Det findes uafhængigt af Google Play-tjenester.
- **Kravene gælder kun, når telefonen er den anden faktor.** Bruges en separat enhed, f.eks. MitID-kodeviser eller -chip, er der slet ingen multifunktionel anordning at sikre.

### “Det er kun en lille gruppe, det handler om.”

Det er rigtigt, at de fleste bruger Google eller Apple. Men kritisk infrastruktur skal virke for alle, ligesom en kontantautomat eller et billetkontor ikke kun betjener flertallet. Og jo flere tjenester der kræver Google, jo mindre bliver gruppen, der tør vælge noget andet. Det er netop problemet.

### “Vi kan ikke understøtte alle mulige telefoner.”

Det beder ingen om. Vi beder om, at man ikke *aktivt blokerer* telefoner, som er opdaterede og sikre, blot fordi de ikke er godkendt af Google.
