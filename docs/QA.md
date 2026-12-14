# Vol. 02 · Release checks

The gallery was opened directly from a local file with Chromium offline. Browser checks are reproducible via `node tests/browser.cjs` in a development environment with Playwright and Chromium available. The distributed HTML needs neither dependency.

- Six cards tested at 13 viewport widths from 320 to 1920 px, with label overlap and horizontal overflow checks. Touch was simulated at 390 px; the 320 × 680 layout also received all six navigation taps.
- Rendered pixels change after keyboard activation on all six downloaded cards. All six prebuilt standalone files also reopen without the gallery.
- All six still-image exports measured 1590 × 1180 px.
- Rain: mouse and touch, reset, keyboard heart. Coast: 17:42 and 18:43 endpoints. Letter: tap, fold, unfold.
- Vinyl: 3 visually distinct tracks, zero audio contexts before opt-in; after a click, a waveform analyser detected non-silent output from each track. Stopping the turntable turns listening off.
- Snow: held crystal, release, three keyboard/button drifts and clearing. Wheat: separate touch points generate different images and a moving wavefront.
- Reduced-motion mode begins still. Animated mode changes live frames; pause stops the frame loop. No application exceptions or HTTP requests observed.
- A browser preview inside a messaging app is not the same as a browser opening a downloaded HTML file. Only Chromium was exercised, not physical mobile devices.
