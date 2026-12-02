# Pifer

Coming-soon site for Pifer, 3D printed fishing gear from Saginaw, Michigan.

The QR code on products should point at the `/go/` path. That page redirects to the home page today. When the shop is ready — or if it moves to another host — only `/go/index.html` needs to change. Existing printed codes keep working.

## Assets

- `img/walleye-shad-background.webp` (and `.jpg` fallback): hero photograph from the earlier ChatGPT-hosted site (`/assets/walleye-shad-background.webp`).
- `img/pifer-logo.svg` and `img/pifer-logo.png`: Josh’s official white walleye-in-badge logo, cropped from the logo+QR artwork (QR removed). Source files in `/workspace/pifer-brand` were left unchanged.
- Favicon and Apple touch icon are cropped from the same logo (fish head).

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
