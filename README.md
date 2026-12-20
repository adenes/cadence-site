# cadence-site

Marketing, Support, Privacy Policy, and Terms of Use pages for **Cadence: Workout & EMOM Timer** (iOS).

Website: https://cadence.notchworks.app/

## Structure

- `index.html` — Landing page with hero iPhone mockups, 6-part feature showcase, Free vs. Cadence Pro comparison, Smart App Banner, and mobile sticky CTA.
- `support.html` — Direct email support and FAQ accordion (audio mixing, folder queues, JSON import/export, iCloud Sync, restoring purchases, Live Activities).
- `privacy.html` — Privacy Policy (zero accounts, zero ads, local storage & private Apple iCloud Sync).
- `terms.html` — Terms of Use (EULA), auto-renewing subscriptions, 7-day free trial, and one-time Lifetime unlock terms.
- `styles.css` — Vanilla CSS obsidian-and-ember design system.
- `main.js` — Progressive enhancement for sticky header state and mobile CTA bar.
- `assets/mockups/` — Optimized WebP (with PNG fallback) iPhone UI mockups.
- `assets/og-image.jpg` — `1200×630` Open Graph / Twitter social preview image.

## Local Preview

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765/` in your browser.
