---
title: Konsekvenser
description: Hvilke danske apps virker ikke på telefoner, som Google ikke har godkendt, og hvad betyder det i hverdagen?
key: consequences
order: 1
---

Når en app kræver Google Play Integrity, spørger den Googles servere, om telefonen er “godkendt”. Svarer Google nej, nægter appen at starte, eller den slår vigtige funktioner fra. Det sker, uanset om telefonen er opdateret og sikker.

I Danmark er det især et problem, fordi så meget af hverdagen kun findes som app:

- **Betaling:** Mange betaler, deler regninger og modtager penge via MobilePay.
- **Bank:** Bankapps er ofte den primære adgang til egen økonomi og bruges til at godkende betalinger.
- **Transport:** Billetter til bus, tog og metro købes i stigende grad kun i en app.
- **Digital identitet:** MitID bruges til næsten alt, fra Digital Post og skat til sundhed og bank.

For den, der bruger et frit styresystem, betyder det i praksis: ingen MobilePay, ingen bankapp og ingen billet-app  eller en ekstra telefon fra Google eller Apple *kun* for at kunne deltage i samfundet.

## Registrerede apps

Listen er baseret på konkrete tests. Hvert punkt angiver, hvornår den er testet, på hvilket styresystem, om Google Play-tjenester (eller microG) var installeret, og om bootloaderen var låst. Hvor det er muligt, dokumenterer vi med en logcat-linje, at det faktisk er Play Integrity, der blokerer, og ikke f.eks. appens egen root-detektion. Indgange uden den dokumentation er markeret som “årsag endnu ikke bekræftet”. Apps ændrer sig, så tjek datoen. Alle kan bidrage med nye tests via GitHub.
