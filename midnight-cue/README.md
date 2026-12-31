# FMIM Midnight Cue — Public Guest Page

This folder contains the self-contained public phone follower page for the FMIM New Year event.

**Public address:** https://odekina-david-eiojo.github.io/portfolio/midnight-cue/

## What guests can do

- Follow the official time for Africa/Lagos.
- See a normal digital clock until the final minute.
- See the exact sequence 60, 59, ... 2, 1.
- See 00:00:00 held before the celebration message.
- See Happy New Year, followed by the 2027 theme reveal: ALL-ROUND POSSIBILITIES · Luke 1:37.
- Opt into a supported Android rear LED torch or screen-light fallback.
- Opt into browser notification and vibration.
- Stop the celebration and open the personal FMIM greeting generator.

## Accuracy

The page requests a read-only server timestamp from the Supabase Edge Function and estimates network delay. It refreshes the estimate periodically. If the time service cannot be reached, the page falls back to the phone's local clock and reports that state.

## Privacy and browser limits

Guest photos are not requested on this page. The personal greeting page handles the selected photo in the browser and does not upload it. Camera permission is only requested if a guest explicitly enables flashlight control. The application does not record or upload camera video.

System notifications are not guaranteed after a guest closes the page. A page must remain active for its in-page alert and browser-managed effects. Flashing is optional; anyone sensitive to flashing lights should leave it disabled.

## Full operator application

The complete local Windows operator console, stage output, media vault, Windows launcher, test suite, backend source and original Midnight Cue reference bundle are included in the separate FMIM Midnight Cue Pro release ZIP.

The public page is intentionally self-contained, so it can load without installing React, Vite, npm packages, or a build toolchain.
