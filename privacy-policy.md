---
layout: default
title: Privacy Policy
permalink: /privacy-policy.html
---

# Privacy Policy of PerVolume

Last updated: 6 December 2026

This page explains what the PerVolume app for macOS ("PerVolume") keeps on your Mac and what
it sends over the internet.

**In short:** PerVolume has no analytics and no tracking. Its settings stay on your Mac. It
uses the internet for two things only: to check your licence and to look for updates. Nothing
you hear is recorded, kept or sent.

## 1. What PerVolume keeps on your Mac

| What | Where |
|---|---|
| Settings: accent colour, panel background and its opacity, Auto-Pause (on or off, delay, ignored apps, music player), chosen output device | The preferences of the app in macOS |
| Licence key, the date the trial started, an install identifier | A file in your Library folder; any program running under your macOS account can read it |

The install identifier is a code of 32 characters derived from the hardware identifier of
your Mac, or a random code if the Mac has none. It lets the licence service tell your Mac
apart from others, so that activating your licence again on the same Mac does not use up a
second activation.

**Audio.** PerVolume changes the loudness, the balance and the mute state of the sound that
other apps play. It does this in memory, while the sound plays. Nothing is recorded, written
to disk or sent anywhere.

## 2. Licence and payment: Freemius

PerVolume sells and checks licences through [Freemius](https://freemius.com). During the free
trial nothing is sent. PerVolume contacts Freemius (`api.freemius.com`) only from the moment a
licence key is entered.

**When a licence is activated**, PerVolume sends:

- the licence key;
- the install identifier;
- the name of your Mac — the "Computer Name" of macOS — so that this activation can be told
  apart from others in the list of your licence's activations;
- the version of PerVolume.

**After that**, PerVolume asks whether the licence is still valid: at every launch, when its
panel is opened (not more often than once a minute) and every five minutes while PerVolume
runs. Each request carries the licence key and the install identifier.

**Payment.** The Purchase button opens the checkout page of Freemius in your browser. The
payment happens on Freemius's servers: the name, e-mail address and payment details you enter
there go to Freemius. The developer of PerVolume never sees your payment details; in the
sales list of Freemius the developer can see the e-mail address of each purchase. Freemius
handles this data under its own [Privacy Policy](https://freemius.com/privacy-policy/).

A licence that Freemius confirmed once keeps working while your Mac is offline.

## 3. Updates: Sparkle

PerVolume looks for new versions with the open-source [Sparkle](https://sparkle-project.org)
framework. For that it downloads a small file with the list of versions from the update feed
of PerVolume. Like any request on the internet, this tells the server the IP address of your
connection, the version of PerVolume and of Sparkle, and the language of your system. These
requests are checked at the launch of PerVolume when you agreed to automatic checks (about
once a day), and whenever you click **Check for Updates**.

When a new version is found, the update window has the checkbox **Send anonymous system
profile**. Only if you tick it, the later checks also send the model of your Mac and the
version of macOS. Never your name, your e-mail address or anything you play.

## 4. What PerVolume never does

- It collects no usage statistics and creates no tracking or advertising identifiers.
- It does not ask for the microphone and has no access to it.
- It does not sell or share data with anyone, apart from the two services above and for the
  purposes described here.

## 5. Your choices

- You can try PerVolume for the full trial period without any data leaving your Mac.
- You can decline automatic update checks: PerVolume then looks for updates only when you ask
  it to.
- Removing the app from the Applications folder deletes the program. To remove the settings
  and the licence records it keeps on your Mac as well, write to the address below and you
  will get the steps.

## 6. Changes to this policy and contact

If this policy changes, the new version is published on this page with a new date. Questions
about privacy: **iagmurov.ln.alex@gmail.com**.
