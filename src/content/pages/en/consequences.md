---
title: Consequences
description: Which Danish apps refuse to run on phones Google has not approved — and what that means in everyday life.
key: consequences
order: 1
---

When an app requires Google Play Integrity, it asks Google’s servers whether the phone is “approved”. If Google says no, the app refuses to start, or disables essential features. This happens regardless of whether the phone is up to date and secure.

In Denmark this is a particularly big problem, because so much of everyday life only exists as an app:

- **Payments:** Many people pay, split bills and receive money through MobilePay.
- **Banking:** Bank apps are often the primary way to access your own money and to approve payments.
- **Transport:** Bus, train and metro tickets are increasingly sold only through an app.
- **Digital identity:** MitID is used for almost everything — from Digital Post and taxes to healthcare and banking.

For someone using a free operating system, that means in practice: no MobilePay, no banking app and no ticket app — or buying a second phone from Google or Apple *just* to take part in society.

## Listed apps

The list is based on concrete tests. Each entry states when it was tested, on which operating system, whether Google Play services (or microG) were installed, and whether the bootloader was locked. Where possible, we document with a logcat line that it really is Play Integrity doing the blocking, and not, say, the app’s own root detection. Entries without that evidence are marked “cause not yet confirmed”. Apps change, so check the date. Anyone can contribute new test results via GitHub.
