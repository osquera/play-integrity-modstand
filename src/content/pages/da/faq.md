---
title: Ofte stillede spørgsmål
description: Hvad er Play Integrity, hvorfor kan man ikke bare omgå det, og gælder det også iPhone?
key: faq
order: 5
---

### Hvad er Play Integrity?

Play Integrity er en tjeneste fra Google, som apps kan bruge til at spørge, om de kører på en “ægte” Android-telefon. Google svarer med en dom i flere niveauer. For at bestå de niveauer, banker typisk kræver, skal telefonen køre software, som Google har certificeret, og have Google Play-tjenester installeret. Et frit styresystem uden Googles certificering dumper, uanset hvor sikkert det er.

### Hvad er LineageOS og GrapheneOS?

Det er frie, open source-versioner af Android, som giver brugeren kontrol over sin telefon og ofte forlænger telefonens levetid med sikkerhedsopdateringer længe efter, at producenten er stoppet.

### Kan man ikke bare omgå tjekket?

Der findes værktøjer, der forsøger at narre Play Integrity. Det er et aktivt kapløb, men på det seneste er det Google som løber med sejren. At omgå Play Integrity kræver ofte, at man ændrer telefonen på måder, der *mindsker* sikkerheden. Man bør ikke skulle snyde for at kunne betale en busbillet. Løsningen er, at kritiske apps holder op med at kræve tjekket.

### Hvorfor ikke bare bruge en almindelig Android-telefon eller en iPhone?

Fordi man ikke burde være tvunget til at være kunde hos en bestemt amerikansk virksomhed for at deltage i det danske samfund. Mange vælger frie alternativer af hensyn til privatliv, digital suverænitet, bæredygtighed (længere levetid) eller simpelthen princippet.

### Gælder det også iPhone?

Apple har tilsvarende mekanismer (App Attest), men på en iPhone kan man ikke vælge et andet styresystem. Principperne på denne side gælder dog generelt: Kritisk infrastruktur bør ikke afhænge af én leverandørs godkendelse.

### Handler det her om root, pirateri eller snyd?

Nej. Et frit styresystem er ikke det samme som en rootet telefon, og målet er ikke at omgå sikkerhed. Vi beder om, at opdaterede og sikre telefoner ikke blokeres, blot fordi Google ikke har godkendt dem.

### Er det ikke rimeligt at kræve en låst bootloader?

Jo, langt hen ad vejen. En låst bootloader med *verified boot* sikrer, at ingen ubemærket kan udskifte styresystemet, og at telefonen ikke kan lyve over for appen om sin egen tilstand. Det er et rimeligt krav at stille til en bank- eller identitetsapp.

Men to ting gør kravet urimeligt i praksis:

**Play Integrity tjekker noget andet.** Den spørger ikke, om bootloaderen er låst, men om Google har godkendt softwaren. GrapheneOS kan låses med sine egne nøgler og har fuld verified boot, men dumper alligevel de niveauer, banker typisk kræver. Omvendt består en certificeret telefon, der ikke har fået sikkerhedsopdateringer i årevis.

**De fleste telefoner kan kun låses med producentens software.** Tag en telefon, der er købt i god tro, men hvor producenten ikke længere sender opdateringer. Med LineageOS er den opdateret, men bootloaderen kan ikke låses igen med andet end producentens nøgler. Resultatet: AltID, Danmarks officielle digitale identitetstegnebog, afviser telefonen. I telefonens log står der "Bootloader Unlocked". Ejeren kan vælge mellem en opdateret telefon, der afvises, og en låst telefon uden sikkerhedsopdateringer, der accepteres. "Bare lås den" er altså ikke et svar. Det betyder i praksis "brug producentens software, også når den er forældet".

Et rimeligt krav ville lyde: *Telefonen skal have verified boot, og vi tjekker med hardware-baseret nøgleattestering, hvilken nøgle styresystemet er signeret med.* Så kan udbyderen selv beslutte, hvilke styresystemer den stoler på. Og alle telefoner, der sælges i EU, bør kunne låses igen med nøgler, ejeren selv vælger. Se [manifestet](/manifest/).

### Er siden imod Google?

Siden er for valgfrihed. Google må gerne tilbyde Play Integrity. Problemet opstår, når kritisk infrastruktur *kræver* det.

### Hvem står bag?

Se [Om siden](/om/).
