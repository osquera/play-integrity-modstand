# Testing an app

The site's headline claim is that apps fail **because of Play Integrity**. A bank's first answer will often be
"that's our root detection" or "you're missing Google Play services". Each entry should therefore record the test
setup and, ideally, evidence of the integrity check itself.

Everything below uses `adb` with USB debugging enabled. Replace `<pkg>` with the app's package name.

## 1. Record the setup

```sh
# Find the package name
adb shell pm list packages | grep -i <part-of-name>

# OS and Android version
adb shell getprop ro.lineage.build.version     # LineageOS version (empty on other ROMs)
adb shell getprop ro.build.version.release     # Android version

# Bootloader: "orange" = unlocked, "yellow" = locked with a custom key, "green" = locked with the stock key
adb shell getprop ro.boot.verifiedbootstate

# Build fingerprint the phone reports to apps. If it copies the manufacturer's stock fingerprint, say so in `notes`.
adb shell getprop ro.build.fingerprint

# App version
adb shell dumpsys package <pkg> | grep versionName
```

**Play services** (`play_services` in the YAML):

- `gapps` means Google's own Play services are installed.
- `microg` means microG is installed. It also uses the package name `com.google.android.gms`, so look for
  "microG Services" under Settings → Apps.
- `none` means neither is installed.

This matters. Without any Play services the app can't even *ask* for a verdict, and that proves something different
from a failed verdict. Both are worth listing, but they shouldn't be confused.

**Root** (`root`): `none`, `hidden` (rooted, but hidden from the app, e.g. with Magisk's DenyList), or `visible`.
Be honest here. "It's our root detection" is the first thing a bank will say, so a result from a rooted phone
is far stronger if it says so, ideally with a note that the verdict is the same without root.

## 2. Capture the evidence

```sh
adb logcat -c                                   # clear the log
# now open the app and reproduce the error
adb logcat -d | grep -iE 'integrity|attest|droidguard|safetynet|gms'
```

Paste the relevant lines into `evidence.logcat`, and copy the app's exact error text into `evidence.error_message`.
Remove anything personal first, such as account names, phone numbers or tokens.

How to read the result:

| You see | It means |
| --- | --- |
| A Play Integrity request followed by the error | The cause is Play Integrity. This is the strongest evidence. |
| Errors about Play services missing or unavailable | The app requires Google Play services. Note this in `notes`. |
| Nothing integrity-related, and the error mentions root or modification | Probably the app's own root or tamper detection. |

Entries without a logcat line show as "cause not yet confirmed" on the site. That's fine, and better than guessing.

## 3. Add the entry

```sh
task new-app -- <app-name>
task build
```

## Apps to test

The review that prompted this guide named these candidates. None are on the site yet, because each needs a test
or a primary source.

- [ ] DSB (`dk.dsb.nda.android`): train tickets
- [ ] e-Boks (`com.eboks.activities`): official mail and Digital Post
- [ ] MitID. Forum reports say new activations fail while existing installs keep working. Cite a statement from
      mitid.dk or Digitaliseringsstyrelsen, if one exists, rather than the forum.
- [ ] Digital driving licence (Kørekort-appen)
- [ ] Health insurance card (Sundhedskort-appen)
- [ ] Banks: Danske Bank, Nordea, Jyske Bank, Lunar, Nykredit, Sydbank, Arbejdernes Landsbank
