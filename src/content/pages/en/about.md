---
title: About
description: Who is behind this site, how the list is maintained, and how you can contribute.
key: about
order: 6
---

This site was started by a Danish developer ([osquera](https://github.com/osquera)) who maintains a LineageOS 23.2 port for their phone, and discovered that the most important everyday apps refuse to work on it. It is a private initiative and is not affiliated with any company or organisation.

## How the list is maintained

Each app on the list is a small data file in the [project’s GitHub repository](https://github.com/osquera/play-integrity-modstand). Every entry records when the app was tested, on which operating system and with what result. We only publish what has been tested. The [testing guide](https://github.com/osquera/play-integrity-modstand/blob/main/TESTING.md) explains how to document that Play Integrity is what blocks the app. If you find an error, or an app has changed, please [file a report](https://github.com/osquera/play-integrity-modstand/issues/new?template=app-report.yml) or send a pull request.

## Test setup

This site asks app providers for transparency, so here is transparency about our own test phone. Each app on the list states its own setup, but the first tests were done on:

- **Phone:** Unihertz Jelly Star running an unofficial LineageOS 23.2 port (Android 16), built as `userdebug`.
- **Play services:** microG instead of Google Play services.
- **Bootloader:** unlocked. The phone only trusts the manufacturer’s key, so it cannot be relocked with a different operating system. Hardware attestation honestly reports the bootloader as unlocked.
- **Root:** Magisk is installed and hidden from the tested apps. Play Integrity gives the same verdict (`NO_INTEGRITY`, not even the lowest level) with and without root hidden.
- **Build fingerprint:** The build currently reports the manufacturer’s original fingerprint, inherited from the device tree the port is based on. It is not an attempt to spoof, and it does not make the phone pass.
- **No cheating:** We use no borrowed certified fingerprints, leaked keys or other tools to fool Play Integrity. The point is to show what happens to an honest phone.

## Licence

All content and code is released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), i.e. dedicated to the public domain. You may copy, translate and reuse it without asking. App names and trademarks belong to their respective owners.

## Privacy

This site uses no cookies, no analytics and loads nothing from third parties. It is hosted on Cloudflare Pages, which may keep ordinary technical server logs. Yes, Cloudflare is an American company. We chose it because it is free and simple. The site is just static files under CC0, so it can move to a European host at any time, and anyone may mirror it.
