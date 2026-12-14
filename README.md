# Pifer

Coming-soon site for Pifer, made-to-order fishing gear and boat accessories from Saginaw, Michigan.

The QR code on products should point at the `/go/` path. That page redirects to the home page today. When the shop is ready — or if it moves to another host — only `/go/index.html` needs to change. Existing printed codes keep working.

## Assets

- `img/walleye-hero.webp` (and `.jpg` fallback): wide hero photograph (sunset over water, walleye and baitfish below). `img/walleye-hero-mobile.webp` is the same wide frame at 1200px, used on phones at its natural 16:9 aspect so the whole scene stays in view.
- `img/pifer-logo.webp` (and `.png` fallback): header logo — a full-color walleye over a chrome PIFER plate. `img/pifer-logo-full.webp` is the higher-resolution version used in the desktop hero.
- `img/pifer-social.png`: square social share image (black background) for `og:image`.
- Favicon (`favicon.ico`, `img/favicon-32.png`) and Apple touch icon are the fish-head crop from the same mark.
- `img/michigan-made-metal.png` (and `@2x` / `.webp`): metallic Michigan Made badge, shown under the bookmark line.

## Local preview

```
python3 -m http.server 8080
```

## Free hosting (GitHub Pages)

1. Connect GitHub, then create a public repository named `<your-github-username>.github.io`.
2. Push the files in this folder to the `main` branch.
3. In the repository settings, enable GitHub Pages from `main` (root).
4. The site will be `https://<your-github-username>.github.io/` and the lasting QR address will be `https://<your-github-username>.github.io/go/`.

If that user-site name is already taken, a public repo named `pifer` works too, with Pages enabled from `main`. The URLs then become `https://<username>.github.io/pifer/` and `https://<username>.github.io/pifer/go/`.

Printed QR artwork should keep the existing layout (logo 71.04 × 26.24 mm, QR 32.8 × 32.8 mm, 4 mm gap; see the brand README) and only change the encoded URL to the live `/go/` address.
