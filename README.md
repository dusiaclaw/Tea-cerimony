# Tea Ceremony 茶道

A calm Gongfu cha steep timer for the phone. It guides a whole session step by step: warm the teaware, add the leaves, rinse, then timed steeps that lengthen each round. Presets are included for Tie Guan Yin (铁观音) and for loose-leaf tea in general.

While a steep runs, a soft breeze and distant temple bells play, and a gong sounds when it is time to pour into the fairness pitcher. All sounds are generated in the browser, with no audio files.

**Version:** 1.3.0

## Features

- Step-by-step session: Warm → Leaves → Rinse → Steep 1–8 → Finish
- Big cup timer: tap the cup or Start; ±5 s adjustment for the current steep
- “What to notice” tasting notes and a “Did you know?” fact for every steep
- Five steeping tunes (temple bells, guzheng, bamboo flute, rain on the roof, singing bowl) or Rotation, which plays a different tune each steep; a gong when it is time to pour, plus vibration on phones that support it
- Settings window: theme (Auto / Light / Dark), steeps per ceremony (3–15, default 8), sounds, version number and **Check for updates**
- Opening splash screen and a celadon teapot app icon
- Works offline and installs to the home screen (Progressive Web App)
- Remembers your tea, step and settings on the device

## Installation

### On your phone (recommended)

1. Open **https://dusiaclaw.github.io/Tea-cerimony/** in your phone's browser.
2. Add it to your home screen:
   - **iPhone (Safari):** tap Share → *Add to Home Screen*.
   - **Android (Chrome):** tap ⋮ → *Install app* (or *Add to Home screen*).
3. Open it from the home-screen icon. After the first visit it also works offline.

Keep the screen on while brewing: some phones mute sounds when the screen is locked.

### Run it locally

No build step is needed. It is plain HTML, CSS and JavaScript.

```bash
git clone https://github.com/dusiaclaw/Tea-cerimony.git
cd Tea-cerimony
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly also works, but offline mode needs a web server.

### Publish your own copy with GitHub Pages

In the repository, go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Updates

The app compares its own version with `version.json` on the `main` branch. Open **Settings → Check for updates**. If a newer version is available, tap **Update now** to clear the offline cache and reload. A dot on the settings button means an update was found.

### Releasing a new version

Change the version number in all three places, then push to `main`:

1. `APP_VERSION` in `index.html`
2. `VERSION` in `sw.js`
3. `version` (and optionally `notes`) in `version.json`

## Licence

GNU General Public License v3.0. See [LICENSE](LICENSE).
