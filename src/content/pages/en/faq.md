---
title: Frequently asked questions
description: What is Play Integrity, why not just bypass it, and does this apply to iPhone too?
key: faq
order: 5
---

### What is Play Integrity?

Play Integrity is a Google service that apps can use to ask whether they are running on a “genuine” Android phone. Google responds with a multi-level verdict. To pass the levels banks typically require, the phone must run software Google has certified and have Google Play services installed. A free operating system without Google’s certification fails, no matter how secure it is.

### What are LineageOS and GrapheneOS?

They are free, open source versions of Android that give users control over their phones, and often extend a phone’s life with security updates long after the manufacturer has stopped. GrapheneOS is especially focused on security and privacy.

### Can’t you just bypass the check?

There are tools that try to fool Play Integrity. It is an arms race that Google keeps making harder, and the tools often require modifying the phone in ways that *reduce* security. Nobody should have to cheat to pay for a bus ticket. The solution is for critical apps to stop requiring the check.

### Why not just use a regular Android phone or an iPhone?

Because nobody should be forced to be a customer of a particular American company to take part in society. Many people choose free alternatives for reasons of privacy, digital sovereignty, sustainability (longer device life) or simply principle.

### Does this apply to iPhone too?

Apple has similar mechanisms (App Attest), but on an iPhone you cannot choose another operating system. The principles on this site apply generally, though: critical infrastructure should not depend on one vendor’s approval.

### Is this about rooting, piracy or cheating?

No. A free operating system is not the same as a rooted phone, and the goal is not to bypass security. We ask that up-to-date, secure phones are not blocked just because Google has not approved them.

### Isn't it reasonable to require a locked bootloader?

Largely, yes. A locked bootloader with *verified boot* ensures nobody can quietly replace the operating system, and that the phone cannot lie to the app about its own state. That is a reasonable thing for a banking or identity app to ask for.

But two things make the requirement unreasonable in practice:

**Play Integrity checks something else.** It does not ask whether the bootloader is locked, but whether Google has approved the software. GrapheneOS can be locked with its own keys and has full verified boot, yet it still fails the levels banks usually require. Meanwhile, a certified phone that has not had a security update in years passes.

**Most phones can only be locked with the manufacturer's software.** Take a phone that was bought in good faith, but whose manufacturer no longer sends updates. With LineageOS it is up to date, but the bootloader cannot be relocked with anything except the manufacturer's keys. The result: AltID, Denmark's official digital identity wallet, rejects the phone. The phone's log says "Bootloader Unlocked". The owner can choose between an up-to-date phone that is rejected and a locked phone without security updates that is accepted. "Just lock it" is therefore not an answer. In practice it means "use the manufacturer's software, even when it is outdated".

A reasonable requirement would be: *the phone must have verified boot, and we use hardware-based key attestation to check which key the operating system is signed with.* The provider can then decide for itself which operating systems it trusts. And every phone sold in the EU should be relockable with keys chosen by its owner. See the [manifesto](/en/manifesto/).

### Is this site against Google?

This site is for freedom of choice. Google is welcome to offer Play Integrity. The problem arises when critical infrastructure *requires* it.

### Who is behind this?

See [About](/en/about/).
