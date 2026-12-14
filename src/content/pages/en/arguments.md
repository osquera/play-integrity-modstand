---
title: Arguments
description: Why critical infrastructure should not require Google Play Integrity - and answers to the objections banks and providers usually raise.
key: arguments
order: 2
---

We take security seriously. That is exactly why we think Google Play Integrity is the wrong tool for critical infrastructure.

## 1. Google Play Integrity measures approval, not security

Google Play Integrity answers the question: *“Is this a device and software Google has certified?”* That is not the same as *“Is this phone secure?”*

- A certified phone that has not received security updates for years can still pass the level most apps check for.
- A phone running a fully patched, security-focused operating system such as GrapheneOS or LineageOS is rejected, because Google has not certified it.

A check that lets in the old, insecure phone and throws out the up-to-date one is not a security check. It is a licence check.

## 2. One private, foreign company gets a veto over society’s infrastructure

When a Danish bank, MobilePay or a transit operator requires Play Integrity, they hand the decision about *who may use the service* to Google. Google can change the rules, and has done so several times, without asking the bank, the customer or Danish authorities.

That is hard to reconcile with the goal of European digital sovereignty. Critical infrastructure should not depend on something nobody in Denmark can control.

## 3. It entrenches a duopoly

On mobile there are really only two choices: Google and Apple. When essential apps require one of them, alternatives, whether European or free software, cannot gain a foothold. The EU designated Alphabet (Google) a *gatekeeper* under the Digital Markets Act (DMA) precisely because its control over Android has effects like this.

## 4. It excludes people, not just nerds

It is not only users of free operating systems who are affected:

- Older phones that no longer meet Google’s requirements.
- Phones without Google services, e.g. some Huawei models.
- Alternative platforms such as Sailfish OS and Linux phones.
- People who, for principled or privacy reasons, do not want a Google account.

If you must be a Google customer to pay for a bus ticket or check your balance, it is no longer a free choice.

## 5. The web version already works

Many of the same banks offer online banking in an ordinary browser, including on a computer where there is no Play Integrity check at all. If the service can run securely on a PC, it can run securely on a phone without Google’s approval.

## 6. Better alternatives exist

Security should be built on mechanisms that do not depend on one vendor’s business interests: hardware-backed key attestation, passkeys/FIDO2, transaction limits and server-side risk scoring. See [For developers](/en/alternatives/).

---

## Common objections and our answers

### “We need it to fight fraud.”

Fraud is a real problem. But most fraud happens when customers are tricked into approving a payment or handing over codes themselves (social engineering), not because an attacker runs the app on an unusual operating system. Play Integrity does not protect against that. Risk assessment of the transaction itself does.

### “Rooted and modified phones are insecure.”

A phone can be compromised whether or not Google has certified it, and a free operating system is not the same as a rooted phone. Assess the actual risk, not whether Google has given its stamp. If you want to know the phone’s state, hardware-backed key attestation can provide concrete information (e.g. whether the bootloader is locked) without making Google the gatekeeper.

### “PSD2 and the regulators require it.”

This is the objection we hear most, so let us quote the rule directly. [Delegated Regulation (EU) 2018/389](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32018R0389), Article 9(3), says that when strong customer authentication happens on a multi-purpose device (such as a phone), the mitigating measures shall include each of the following:

> (a) the use of separated secure execution environments through the software installed inside the multi-purpose device;
>
> (b) mechanisms to ensure that the software or device has not been altered by the payer or by a third party;
>
> (c) where alterations have taken place, mechanisms to mitigate the consequences thereof.

Point (b) is what banks will point to, and it is true that an operating system the user installed is an alteration by the payer. But read the rule to the end:

- **It names neither Google, Play Integrity nor any other vendor.** It requires *mechanisms*, not one company’s approval.
- **Point (b) can be met without Google.** Verified boot and hardware-backed key attestation report exactly whether the operating system has been altered and which key it is signed with. That answers the question more directly than Google’s certification verdict.
- **Point (c) assumes alterations happen, and requires their consequences to be *mitigated*, not the customer excluded.** Lower limits, extra confirmation and risk scoring are exactly such mitigating measures.
- **Point (a) is about a separated secure environment**, i.e. the phone’s hardware-backed keystore (TEE/StrongBox). That exists independently of Google Play services.
- **These requirements only apply when the phone is the second factor.** With a separate device, such as a MitID code display or chip, there is no multi-purpose device to secure.

### “It only affects a small group.”

It is true that most people use Google or Apple. But critical infrastructure must work for everyone, just as a cash machine or a ticket office does not only serve the majority. And the more services require Google, the smaller the group that dares to choose anything else. That is exactly the problem.

### “We cannot support every possible phone.”

Nobody is asking for that. We are asking you not to *actively block* phones that are up to date and secure simply because Google has not approved them.
