<p align="center">
  <img height="150" src="assets/icon-512.png" alt="iChaos icon" />
</p>

<h1 align="center">iChaos</h1>

<p align="center"><strong>Sign, install, refresh and manage iOS apps from your Mac.</strong><br />
Xcode automatic signing or Apple ID with local/remote Anisette. Native SwiftUI app, Rust engine, sponsor JIT with a local JIT server, preserved permissions and a companion tweak for LiveContainer.</p>

<p align="center">
  <img alt="macOS 14+" src="https://img.shields.io/badge/macOS-14%2B-black?logo=apple&logoColor=white" />
  <img alt="Apple silicon" src="https://img.shields.io/badge/Apple%20silicon-arm64-blue" />
  <img alt="SwiftUI" src="https://img.shields.io/badge/UI-SwiftUI-F05138?logo=swift&logoColor=white" />
  <img alt="Rust engine" src="https://img.shields.io/badge/engine-Rust-000000?logo=rust&logoColor=white" />
  <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-informational" />
  <a href="https://github.com/sponsors/YanxReal"><img alt="Sponsor YanxReal" src="https://img.shields.io/badge/Sponsor-YanxReal-ea4aaa?logo=githubsponsors&logoColor=white" /></a>
  <a href="https://www.patreon.com/YanxReal"><img alt="Patreon YanxReal" src="https://img.shields.io/badge/Patreon-YanxReal-F96854?logo=patreon&logoColor=white" /></a>
</p>

<p align="center"><strong>English</strong> · <a href="README.es.md">Español</a></p>

<p align="center">
  <a href="#overview">Overview</a> •
  <a href="#features">Features</a> •
  <a href="#requirements">Requirements</a> •
  <a href="#download">Download</a> •
  <a href="#install">Install</a> •
  <a href="#auto-updates">Auto-updates</a> •
  <a href="#website">Website</a> •
  <a href="#quick-start">Quick start</a> •
  <a href="#troubleshooting">Troubleshooting</a> •
  <a href="#support-the-project">Support</a>
</p>

---

## Overview

**iChaos** is a macOS app for signing, installing, renewing and organizing iOS apps on an iPhone, iPad or an Apple silicon Mac (“Designed for iPad”). It combines three Apple ID signing methods with a native SwiftUI front end and a Rust command-line engine, so the same logic works from the app and from scripts.

This public repository hosts the official **[iChaos website](https://yanxreal.github.io/iChaos/)**, downloads, release notes and the **[Sparkle update feed](https://raw.githubusercontent.com/YanxReal/iChaos/main/appcast.xml)**. The application source code is maintained in a private repository.

| Method | How it signs |
| --- | --- |
| **Xcode** | Uses the Apple ID already signed in to Xcode. A minimal stub project makes Xcode register the App ID, device and provisioning profile; iChaos patches the payload, signs it with `codesign`, verifies it and stores a workspace for future renewals. No password or 2FA is requested by iChaos. |
| **Anisette (local)** | Signs in once with Apple ID (SRP + 2FA) using Anisette data generated locally by the bundled macOS CoreADI backend. Registers the device, creates or reuses the Apple Development certificate, registers the App ID/profile, signs and installs. |
| **Remote** | Same Apple ID flow, but Anisette data comes from a remote server chosen at runtime from a JSON catalog. Its session, keys, Anisette identity and managed installs are completely separate from the local method. |

Two additional signing modes are available in **Install**: **Ad-hoc** (no Apple ID) and **Normal Install** (installs an already-signed IPA without re-signing it).

iChaos also ships extra tools that make it more than a signer:

- **AltStore/SideStore sources** (`Sources`): add source URLs, browse suggested and custom repositories and install updates for apps managed by iChaos.
- **Entitlements and permissions editor**: original entitlements are read before patching and preserved across Xcode, Anisette, Remote and Ad-hoc signing; a searchable catalog of public permissions lets you adjust defaults and values or supply a custom plist.
- **Sponsor-only JIT**: verified active sponsors unlock a collapsible **JIT** section in **Apps** for sideloaded `get-task-allow` apps (USB or Wi-Fi, automatic DDI download/mount, Universal/Legacy handlers and custom JS scripts), plus a built-in **SideJITServer / JITStreamer 2.0** local JIT server.
- **LiveContainer integration**: an optional bundled tweak adds a redesigned dark **Refresh / JIT** sheet to LiveContainer (standalone or with SideStore). It refreshes managed apps over Bonjour, controls the local JIT server, copies its URL/UDID, requests JIT for any eligible app and supports long-press uninstall with confirmation.
- **Local Anisette server** for SideStore over LAN, with a `/servers.json` catalog.
- **App management**: automatic signature renewal, refresh-all, certificates, provisioning profiles and IPA export.
- **Connection recovery**: restart macOS CoreDevice, RemotePairing and usbmuxd from the sidebar without rebooting the Mac when a network iPhone is hidden from usbmuxd or JIT.
- **Automatic app updates** (Sparkle 2, EdDSA-signed): check for new iChaos releases from GitHub Releases and install them from the menu-bar panel, About window or Settings.
- **Bilingual UI** (Spanish/English) with live language switching, and a full command-line engine under `bin/ichaos` in source builds.

> **Not affiliated** with Apple, SideStore, AltStore, LiveContainer or Xcode. Use it only with apps and accounts you are allowed to sign.

## Features

| | |
| --- | --- |
| **Three Apple ID methods** | Xcode automatic signing, local Anisette and independent Remote Anisette. |
| **Ad-hoc and Normal Install** | Sign without an Apple ID, or install an already-signed IPA unchanged. |
| **IPA and repository installs** | Pick an `.ipa` file or browse AltStore/SideStore sources from `Sources`. |
| **Sources** | Suggested sources (SideStore Community, AltStore, LiveContainer), custom URLs, caching, search, filters and update detection for managed apps. |
| **Apps dashboard** | Per-device installed apps, workspaces and Apple ID installs, expiry status, auto-renewal, refresh-all, launch, uninstall and IPA export. |
| **Permissions & entitlements** | Original entitlements preserved across Xcode, Anisette, Remote and Ad-hoc; searchable catalog with default/on/off controls, value editors and custom plist support. |
| **LiveContainer tweak 2.0** | Redesigned dark onboarding-inspired **Refresh / JIT** sheet: renew one app or all, control the local JIT server, copy its URL/UDID, request JIT for any eligible app, view the active session and long-press to uninstall with confirmation. |
| **Local Anisette server** | Runs a V1/V3 Anisette server on the Mac for SideStore, including `/servers.json`. |
| **Certificates & profiles** | Export Apple Development certificates as `.p12`, `.cer` or `.pem`; export managed `.mobileprovision` files. |
| **Connection recovery** | Restart CoreDevice, RemotePairing and usbmuxd from the sidebar to recover network iPhones without rebooting the Mac. |
| **Native macOS app** | SwiftUI UI, menu-bar extra, Dock menu, background operation, login item support, Sparkle auto-updates and a full log console. |
| **Optional sponsor verification** | Sign in from **Settings → Sponsorship** with GitHub Sponsors or Patreon to verify an active membership; the session is stored encrypted on this Mac and verified sponsors see a thank-you card. No account is required for normal use; verified sponsors also unlock JIT in **Apps** and in the LiveContainer tweak. |
| **Sponsor-only JIT** | Verified active sponsors can enable Just-In-Time compilation for sideloaded apps from the collapsible **JIT** section inside **Apps** (closed by default) or the paired LiveContainer tweak: USB/Wi-Fi, automatic DDI download and mount, native Universal/Legacy handlers, optional custom JS scripts, stop control and a built-in **SideJITServer / JITStreamer 2.0** local server. See the [website FAQ](https://yanxreal.github.io/iChaos/#faq). |
| **Rust engine** | Native Rust signing engine behind the app; source builds also expose it as a CLI (`bin/ichaos`) with JSON output for scripting. |

## Requirements

- **macOS 14 or later on Apple silicon** (installing apps on the Mac as “Designed for iPad” requires Apple silicon).
- **Xcode** installed and opened at least once for the **Xcode** signing mode, with your Apple ID added in *Xcode → Settings → Accounts*. Xcode manages the certificate, App IDs and profiles for this mode.
- **Apple ID with two-factor authentication** for Anisette/Remote modes (the account does not need to be added to Xcode).
- **iPhone/iPad** for iOS targets: unlocked, Developer Mode enabled, connected by USB and trusted by this Mac.
- **Decrypted IPAs** (not FairPlay/App Store encrypted) to re-sign; for Apple ID modes the main binary must be arm64.

### Free account limits

- Development provisioning profiles expire after **7 days**.
- Up to **3 active apps** per device/account.
- Up to **10 new App IDs every 7 days**.
- Paid capabilities (HealthKit, Push, iCloud, etc.) are not available; App Groups and Keychain Sharing work.
- In Anisette mode, extensions are signed with the main profile by default so they do not consume extra App IDs.

## Download

Get the latest release from the [Releases page](https://github.com/YanxReal/iChaos/releases/latest). Each release publishes:

- `iChaos-<version>-<build>.dmg` — manual installer with an Applications shortcut and a bilingual `README.txt` (English and Spanish).
- `iChaos-<version>-<build>.dmg.sha256` — SHA-256 checksum for the DMG.
- `iChaos-<version>-<build>.zip` — EdDSA-signed Sparkle auto-update archive.

Verify the DMG before opening it:

```sh
shasum -a 256 -c iChaos-<version>-<build>.dmg.sha256
```

## Install

1. Open the DMG and drag **iChaos** into **Applications** (or unzip the archive and move `iChaos.app` there).
2. Open iChaos from Applications.
3. Pick an IPA, choose a signing method and press install.

### First launch: ad-hoc signature and quarantine

Release builds are **ad-hoc signed and not notarized**, so macOS Gatekeeper may block the first launch. Use either option:

- **Open Anyway (recommended):** open **System Settings → Privacy & Security**, scroll to Security, click **Open Anyway** next to the iChaos notice, then confirm **Open**.
- **Remove the quarantine flag from Terminal:**

  ```sh
  xattr -dr com.apple.quarantine /Applications/iChaos.app
  open /Applications/iChaos.app
  ```

  If macOS still reports the app as damaged, clear all extended attributes:

  ```sh
  xattr -cr /Applications/iChaos.app
  open /Applications/iChaos.app
  ```

The DMG includes these same English and Spanish instructions in `README.txt`, and every generated release note appends them as well.

## Auto-updates

The app uses [Sparkle 2](https://sparkle-project.org/) and reads the update feed from:

```text
https://raw.githubusercontent.com/YanxReal/iChaos/main/appcast.xml
```

Every published archive (`iChaos-<version>-<build>.zip`) is signed with Sparkle's EdDSA key; the public key is embedded in iChaos (`SUPublicEDKey`). The fixed **Check for Updates… / Buscar actualizaciones…** action is available in the menu-bar panel, About window and Settings, and automatic checks are enabled by default. DMG downloads are for manual installs; Sparkle uses the signed ZIP archive.

## Website

The official site lives in this repository and is published with GitHub Pages at **[yanxreal.github.io/iChaos](https://yanxreal.github.io/iChaos/)**. It includes the feature overview, signing methods, screenshots, requirements, three-step install guide, quarantine command with copy button, FAQ, support links and a bilingual English/Spanish interface.

```text
├── index.html                      Website page
├── styles.css, app.js, i18n.js     Styles, interactions and English/Spanish translations
├── assets/                         App icon, favicon and screenshots
├── llms.txt, robots.txt            AI context and crawler rules
├── README.md, README.es.md         Public README in English and Spanish
├── appcast.xml                     Sparkle update feed (updated by releases)
└── .github/workflows/release.yml   Manually triggered release workflow
```

## Quick start

1. **Open `iChaos.app`** and complete the short introduction.
2. **Pick a target** in the sidebar (*DESTINATION*): a connected iPhone/iPad or this Mac (“Designed for iPad”). The badge at the top of each page shows device status. If a network iPhone appears in Finder but JIT cannot see it, use **Restart connection services** at the bottom of the sidebar.
3. **Install an app** from **Install**:
   - choose an IPA (or go to **Sources → Browse apps**),
   - pick a signing method (**Xcode**, **Anisette**, **Remote**, **Ad-hoc** or **Normal**),
   - inspect the detected bundle ID, name, version, icon and extensions; use **Advanced options → Permissions & entitlements** to review permissions or enter a custom plist,
   - press the main install button. For LiveContainer, the primary button is **Install + refresh menu**, which adds the companion tweak; plain **Install** remains as a secondary option without the menu.
4. **Manage, renew and extend** from **Apps**: see installed apps and managed signatures for the selected device, renew one app or **Refresh all apps**, and expand **JIT** (active sponsors) to enable Just-In-Time compilation or its local server. Automatic renewal checks every 15 minutes and renews signatures with 3 days or less remaining.
5. **Optional extras**:
   - **Sources**: add AltStore/SideStore/LiveContainer sources, browse apps and update only iChaos-managed apps.
   - **LiveContainer tweak**: pair once from **Settings → LiveContainer** to renew apps, control the local JIT server, request JIT for eligible apps and long-press to uninstall.
   - **Anisette Server**: start the local Anisette server for SideStore and create its pairing/Anisette files.
   - **Certificates**: export certificates and provisioning profiles.
   - **Settings**: choose signing team, language, startup/background options and the LiveContainer bridge.

## Troubleshooting

- **Gatekeeper blocks the first launch**: use **System Settings → Privacy & Security → Open Anyway**, or remove the quarantine flag with `xattr -dr com.apple.quarantine /Applications/iChaos.app`. If macOS says the app is damaged, run `xattr -cr /Applications/iChaos.app` and open it again.
- **`-20970` at Apple ID sign-in**: Apple began requiring app identification in `init`/`complete`; iChaos already sends it. For SideStore 0.7.0, use another server/account flow or the patched IPA notes in the private source documentation.
- **`-29004` identity error**: refresh the Anisette identity (log out/in) or switch to a working server; the engine retries identity generation up to 20 times.
- **Source returns HTTP 403**: some third-party sources sit behind a browser challenge. Try another source or open the URL in a browser to verify it is a raw AltSource JSON.
- **LiveContainer button missing**: install or refresh LiveContainer from **Install → Install + refresh menu** (its primary button) with this version of iChaos.
- **LiveContainer cannot reach the Mac**: keep iChaos open, enable **Settings → LiveContainer → Refresh bridge**, and keep both devices on the same Wi-Fi/LAN; allow Local Network access if prompted.
- **LiveContainer JIT says sponsorship is required**: verify an active sponsor account in **Settings → Sponsorship** on the Mac. JIT actions from the tweak are gated by that sponsorship and stop when it lapses.

More answers are on the [website FAQ](https://yanxreal.github.io/iChaos/#faq); report bugs or request features via [Issues](https://github.com/YanxReal/iChaos/issues).

## Support the project

iChaos is an independent project with no ads, required accounts or paid tier. Sponsorship is optional and helps cover development, testing and release infrastructure.

- [GitHub Sponsors](https://github.com/sponsors/YanxReal) — monthly or one-time
- [Patreon](https://www.patreon.com/YanxReal)
- [Discord](https://discord.gg/Mzn8PTGrgx) — community, support and discussion

The shared sponsor card in **Settings**, **About iChaos** and step 2 of **Install** links to both pages and to the official site, [`yanxreal.github.io/iChaos/`](https://yanxreal.github.io/iChaos/). Sponsorship verification is optional: open **Settings → Sponsorship**, sign in with GitHub or Patreon in your default browser, and iChaos checks for an active membership. The session is stored encrypted and bound to this Mac; while a membership is verified active, the support card switches to a thank-you card and the sponsor-only **JIT** section in **Apps** unlocks. Signing out deletes the session. Everything else works without an account.

Prefer another way to help? Star the repository, report a bug with clear steps, or test installs, sources and the LiveContainer refresh flow. Contact [@YanxReal](https://github.com/YanxReal) or open an issue.

## Credits

iChaos builds on excellent open-source work:

- [Sideroad](https://github.com/jleroy/sideroad) (MIT) for Apple ID authentication, signing and packaging utilities, vendored with local patches.
- [Sparkle](https://sparkle-project.org/) 2.11.1 (MIT) for EdDSA-signed app updates.
- [idevice](https://github.com/jkcoxson/idevice) (MIT) and [srp](https://github.com/RustCrypto/PAKEs) (MIT/Apache-2.0) for device pairing and SRP, vendored with local patches.
- [anisette-server-rs](https://github.com/fdkevin0/anisette-server-rs) (GPL-2.0-only) for the local Anisette server, run as a separate executable with local patches.
- Apple's open-source `libimobiledevice`/`usbmuxd` tooling is not bundled; iChaos uses Apple's `devicectl`, `codesign`, `xcodebuild` and related system tools.

## Contributing

The application source code is maintained in a private repository. Bug reports, feature requests and fixes to this public website, documentation and release workflow are welcome through [Issues](https://github.com/YanxReal/iChaos/issues) and pull requests.
