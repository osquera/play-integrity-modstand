---
title: For developers and decision-makers
description: How to secure a banking, payment or transit app without making Google the gatekeeper.
key: alternatives
order: 3
---

The goal is not less security. The goal is security that you control, and that does not exclude up-to-date, secure phones.

## Principle: assess the risk, not the vendor

Ask: *What are we trying to protect against, and which signal actually tells us something about it?* Play Integrity mainly tells you whether Google has certified the device. That is a poor signal for most threats a bank or transit operator faces.

## Concrete alternatives

### Server-side risk scoring

Most fraud is best detected from the transaction itself: amount, recipient, behaviour patterns, a new device, an unusual time. This works on every platform and also catches fraud where the customer has been tricked.

### Hardware-backed keys and passkeys (FIDO2/WebAuthn)

Have the app generate a key in the phone’s hardware-backed keystore at enrolment, and bind the account to that key. A stolen password then cannot be used from another device. Passkeys/FIDO2 are an open standard that works across platforms.

### Android Key Attestation without Google’s verdict

Android can provide a hardware-signed attestation of a key, which reports among other things whether the bootloader is locked and which key the operating system was verified with. It requires neither Google Play services nor Google’s approval of the operating system. You can therefore choose to accept secure alternative operating systems yourself, for example by allowing GrapheneOS’s official verified boot keys. GrapheneOS has a [guide for exactly this](https://grapheneos.org/articles/attestation-compatibility-guide).

> **Note:** Attestation helps operating systems that run with a locked bootloader. Many community ports (e.g. LineageOS on many phones) run with an unlocked bootloader. For them, what matters most is that the app does not *require* attestation at all, but uses the signal as one factor in an overall risk assessment.

### Graduated limits instead of blocking

If a device cannot be attested, consider lower transaction limits, extra confirmation for new recipients or a delay on large transfers rather than blocking outright. Let the user make an informed choice.

### A fully featured alternative

Offer the whole service through the web plus a hardware token or code display. MitID shows it can be done: in addition to the app, there are physical alternatives such as a code display, an audio code reader and the MitID chip.

## Good examples

We would love to highlight apps and services that get this right. Know a Danish app that works on free operating systems or uses open attestation? [Tell us about it](https://github.com/osquera/play-integrity-modstand/issues/new?template=app-report.yml).

## For public authorities and procurement

- Require **vendor neutrality** when procuring digital services for citizens.
- Make sure new solutions, including the **EU Digital Identity Wallet**, do not repeat the mistake of requiring Google or Apple.
- Require **transparency** about which integrity checks citizen-facing apps perform.
