<p align="center">
  <img src="images/icon.png" alt="PerVolume icon" width="128" height="128">
</p>
<h1 align="center">PerVolume</h1>
<p align="center"><strong>Easy control every app's volume on your Mac.</strong></p>

PerVolume is a menu bar app for macOS that gives every application its own volume, balance
and mute. Turn a game down without touching your music, silence the browser while a call is
on, or set the balance of each app separately — all from one panel.

<img src="images/per-app-volume.gif" alt="The volume slider of one application, Discord, goes from 100 % to 10 %" width="328">

## Features

- **Per-app volume, balance and mute.** Every application that plays sound appears in the list
  with its own slider. Open a row to get its volume and balance sliders and a mute button.
- **System volume and output device** are in the same panel, so no other window is needed.
- **Auto-Pause.** Music or Spotify is paused while another app plays audio — a call, a video,
  a game — and starts again when the other sound is over. You choose the delay and the apps
  that do not count.
- **Looks the way you like it.** Accent colour, panel background (the macOS material, dark,
  light or your own colour) and its opacity.
- **Stays out of the way.** PerVolume lives in the menu bar, can start at login and updates
  itself.

## Screenshots

<img src="images/panel.png" alt="The PerVolume panel with one application, Discord, at 54 %" width="328">

<img src="images/settings-appearance.png" alt="Settings, the Appearance tab: preview of the panel, panel background and accent colour" width="860">

<details>
<summary><strong>More: the General and Auto-Pause tabs of Settings</strong></summary>

<img src="images/settings-general.png" alt="Settings, the General tab" width="860">

<img src="images/settings-autopause.png" alt="Settings, the Auto-Pause tab" width="860">

</details>

## Requirements

- macOS 14.2 Sonoma or later.
- Apple Silicon or Intel Mac: the app is made for both.

## How to install

**1. Download.** Open the [Releases](https://github.com/Brolly500/PerVolume-macOS/releases/latest)
page: it always offers the newest version. Under **Assets**, click the file whose name starts
with `PerVolume` and ends in `.zip` (in the picture it is `PerVolume-1.0-1.zip`).

<img src="images/install/releases.png" alt="The Releases page: under Assets lies PerVolume-1.0-1.zip" width="900">

**2. Move PerVolume to the Applications folder.** Open the downloaded zip and drag **PerVolume**
into **Applications**.

**3. Open PerVolume once: macOS refuses.** Double-click PerVolume in the Applications folder.
macOS says it cannot verify PerVolume, because the app is not notarized by Apple. Click **Done**.
Do not click *Move to Bin*.

<img src="images/install/not-opened.png" alt="The window of macOS: “PerVolume” Not Opened — Apple could not verify “PerVolume” is free of malware that may harm your Mac or compromise your privacy" width="300">

**4. Allow PerVolume in System Settings.** Open **System Settings → Privacy & Security** and
scroll all the way down to the **Security** section. There it says: “PerVolume” was blocked to
protect your Mac. Click **Open Anyway** next to it and confirm with your password if macOS
asks for it.

<img src="images/install/security.png" alt="System Settings, the Security section: “PerVolume” was blocked to protect your Mac, with the button Open Anyway" width="760">

**5. Confirm.** macOS shows the window *Open “PerVolume”?*. Click **Open Anyway** there. If
PerVolume has not opened by itself, double-click it in the Applications folder: macOS lets it
start now. Its icon appears in the menu bar.

<img src="images/install/open-anyway.png" alt="The window of macOS: Open “PerVolume”? with the buttons Move to Bin, Open Anyway and Done" width="360">

**6. Allow the system audio permission.** The first time PerVolume starts, macOS asks:
“PerVolume” would like access to record your system audio. Click **Allow**. PerVolume needs it
to change the loudness of what each app plays. It records nothing, and it never asks for the
microphone.

<img src="images/install/system-audio.png" alt="The window of macOS: “PerVolume” Would Like Access to Record Your System Audio" width="300">

Without this permission the per-app sliders cannot work. PerVolume then shows a hint in its
panel with a button that opens System Settings.

**7. Allow control of your music player.** If Apple Music or Spotify is running, macOS asks
whether PerVolume may control it — for Auto-Pause. Click **Allow**. If your music player is not
running at that moment, the question comes when it starts.

<img src="images/install/automation.png" alt="The window of macOS: “PerVolume” wants access to control “Music”" width="320">

With **Don't Allow** everything else keeps working; only Auto-Pause stays off. The answer can be
changed later in **System Settings → Privacy & Security → Automation**.

That is all: PerVolume has opened its panel. Later, click the PerVolume icon in the menu bar
to open it again — or open PerVolume from the Applications folder.

## Using PerVolume

- **System volume** is the loudness of the whole Mac.
- **Output** is where the sound goes: the device macOS uses by default, or one you choose.
- **Applications** lists every app that is playing sound right now. Drag a slider to set the
  app's volume. Click the row to open **Volume**, **Balance** and the mute button for that app.
- The gear opens **Settings**. To quit PerVolume, use **Settings → General → Quit PerVolume**.

## Trial and licence

PerVolume is free to try for **3 days** from its first launch. After that it needs a licence:
a **lifetime licence — you pay once**. The price is shown on the checkout page.

1. When the trial is over, the panel shows **Purchase**. It opens the checkout page in your
   browser. The payment is handled by [Freemius](https://freemius.com).
2. You receive the licence key by e-mail.
3. Paste the key into the field in the panel and click **Activate License**.

PerVolume confirms the licence online when it starts and then from time to time. A licence
that was confirmed once keeps working while your Mac is offline.

## Updates

PerVolume looks for new versions itself and offers to install them. To check at any moment,
use **Settings → About → Check for Updates**.

## Uninstall

Quit PerVolume and move it from the Applications folder to the Trash.

## Support

A question or a problem? Write to **iagmurov.ln.alex@gmail.com**.

## Privacy

PerVolume has no analytics and no tracking. What it stores and what it sends is described in
the [Privacy Policy](https://brolly500.github.io/PerVolume-macOS/privacy-policy.html).
