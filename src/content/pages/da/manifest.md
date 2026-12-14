---
title: Manifest for demokratisk digital frihed
description: Samfundskritiske digitale tjenester skal bygge på åbne standarder, så alle med en browser kan deltage, uden at Google eller Apple bestemmer, hvem der får lov.
key: manifest
order: 7
---

Det danske samfund er digitalt. Vi betaler, rejser, går i banken, taler med det offentlige og passer vores helbred gennem en skærm. Når adgangen til samfundet går gennem en digital dør, er det et demokratisk spørgsmål, hvem der ejer døren.

I dag ejes den i stigende grad af to amerikanske virksomheder. Deres app-butikker afgør, hvilke apps der må udgives, og deres certificering afgør, hvilke telefoner der må bruge dem. Det har ingen dansk vælger, politiker eller myndighed stemt om.

Der findes et bedre fundament, og vi har haft det i over 30 år: **det åbne net.**

## Vores principper

### 1. Åbne standarder først

Samfundskritiske tjenester skal kunne bruges fuldt ud i en almindelig browser, bygget på åbne standarder, som ingen enkelt virksomhed ejer. Nettet er den eneste platform, hvor man kan udgive til alle uden at bede nogen om lov, og hvor alle kan deltage, så længe deres enhed har en browser.

### 2. Apps må gerne findes, men må ikke være eneste vej ind

En app kan være en god oplevelse. Men hvis det *kun* er muligt at købe en billet, logge ind i banken eller bekræfte sin identitet gennem en app fra Google Play eller App Store, har man overladt adgangen til samfundet til dem, der driver butikkerne. Kernefunktionen skal også kunne klares via nettet.

### 3. Ingen leverandørgodkendelse af enheden

Ingen samfundskritisk tjeneste må kræve, at en bestemt virksomhed har godkendt den telefon eller computer, man bruger. Det gælder Googles Play Integrity, Apples App Attest og enhver fremtidig webversion af det samme.

### 4. Sikkerhed gennem åbne mekanismer

Stærk sikkerhed kræver ikke en portvogter. Passkeys (FIDO2/WebAuthn) giver hardwarebaseret login, der ikke kan phishes, direkte i browseren. Verified boot og hardwarebaseret nøgleattestering kan vise, om et styresystem er ændret, uden at Google skal godkende det. Risikovurdering, transaktionsgrænser og overvågning på serversiden beskytter, uanset hvilken enhed kunden bruger.

### 5. Din enhed, dit valg

Du ejer din telefon. Du må vælge styresystem, browser og app-butik uden at miste adgangen til dit eget samfund. Et opdateret, frit styresystem er ikke en sikkerhedsrisiko, men et legitimt valg.

### 6. Ret til at låse telefonen med egne nøgler

En låst bootloader med *verified boot* beskytter mod, at styresystemet bliver udskiftet i det skjulte. Men på langt de fleste telefoner kan bootloaderen kun låses med producentens nøgler. Vil man installere et andet styresystem, f.eks. fordi producenten er holdt op med at sende sikkerhedsopdateringer, må man lade den stå ulåst. Så bliver man afvist af apps, der kræver en låst bootloader, også selvom telefonen er bedre opdateret end før.

Kun få telefoner, f.eks. Google Pixel, lader ejeren låse bootloaderen igen med nøglerne fra et andet styresystem. Det er teknisk enkelt, og det bør være en ret på alle telefoner, der sælges i EU. Så kan apps tjekke med hardware-baseret nøgleattestering, at styresystemet ikke er ændret i det skjulte, og ejeren kan stadig selv vælge, hvilket styresystem telefonen skal køre. Sikkerhed og valgfrihed udelukker ikke hinanden.

Det hænger sammen med EU's egne mål om længere levetid for elektronik: En telefon, der stadig virker og stadig får sikkerhedsopdateringer fra et andet styresystem, skal ikke blive ubrugelig over for samfundet, fordi producenten har opgivet den.

### 7. Fra installérbar side til fuld app: PWA

En progressiv webapp (PWA) er en hjemmeside, der kan lægges på hjemmeskærmen og virke som en app: med eget ikon, offline-funktioner og notifikationer. Den kræver ingen app-butik og virker på tværs af styresystemer. For langt de fleste samfundstjenester, fra billetkøb til netbank og selvbetjening hos det offentlige, er en PWA et fuldgyldigt alternativ til en app.

## Vi er ærlige om begrænsningerne

Nettet kan ikke alt endnu:

- **Betaling med telefonen ved kortterminalen (NFC)** er ikke muligt fra en webside.
- **Automatisk check-in/check-ud i baggrunden** kræver adgang til position, som browseren ikke giver.
- **Notifikationer på iPhone** virker kun, når webappen er lagt på hjemmeskærmen.

Det er ikke et argument mod principperne. Det er en opgave. Hvor en funktion reelt kræver en app, skal kernen af tjenesten stadig kunne bruges via nettet. Og de manglende muligheder skal udvikles som åbne standarder, ikke som lukkede funktioner hos én leverandør.

## Nettet er kun frit, så længe vi forsvarer det

Det åbne net er ikke en naturlov. De samme virksomheder, der driver app-butikkerne, laver også de browsere, de fleste bruger.

- I 2023 foreslog Google *Web Environment Integrity*, reelt Play Integrity til hjemmesider. Forslaget blev trukket tilbage efter massiv modstand fra udviklere og browserproducenter.
- I 2024 var Apple tæt på at fjerne muligheden for at installere webapps på iPhones i EU. Beslutningen blev først omgjort efter kritik.
- På iPhone har alle browsere i årevis skullet bruge Apples motor. EU's forordning om digitale markeder (DMA) har åbnet for konkurrence, men forandringen går langsomt.

Derfor er dette manifest også et krav til lovgivere: Åbne webstandarder og retten til at vælge browser skal beskyttes, så nettet forbliver den fælles, frie platform, det blev bygget som.

## Vi opfordrer

- **Offentlige myndigheder** til at gøre "web først" til et krav i alle digitale løsninger, de bygger eller køber.
- **Banker, betalingstjenester og transportselskaber** til at tilbyde deres kernetjenester fuldt ud via nettet og bruge passkeys i stedet for leverandørgodkendelse.
- **Politikere i Folketinget og Europa-Parlamentet** til at sikre, at adgang til samfundskritiske tjenester aldrig forudsætter et kundeforhold hos Google eller Apple.
- **EU og telefonproducenter** til at sikre, at alle telefoner, der sælges i EU, kan låses igen med nøgler, som ejeren selv vælger.
- **Udviklere** til at bygge på åbne standarder og vælge PWA, hvor det er muligt.

Adgang til samfundet skal ikke afhænge af, hvilken virksomhed der har solgt dig din telefon.
