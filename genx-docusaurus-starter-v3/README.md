## Gen-X Docusaurus Starter (React ⚛️ Book + Embedded Gen-X Studio)

Ready-to-run Docusaurus v3 project preconfigured with:
- **1 Book:** `React ⚛️` (`docs/react/`)
- **1 Book:** `Spring🌱🧩` (`docs/spring-microservice/`)
- **Embedded Gen-X App:** `static/genx/Gen-X-v4-Docusaurus-v24.html`
- **Gen-X Studio Page:** `/genx-studio` (`src/pages/genx-studio.tsx`)
- **ZIP Merge Script:** `scripts/merge-genx-zip.mjs` (`npm run genx:merge -- <zip>`)

## GitHub Pages

The site is deployed from the `AwesomeStudy` repository using GitHub Actions:
[Open Gen-X Docs Hub](https://MayurNagarkar.github.io/AwesomeStudy/).
The workflow builds this project on pushes to `main`.

## Quick Start

```bash
npm install
npm start
```

Open `http://localhost:3000/genx-studio` to use Gen-X inside Docusaurus, export a ZIP, and merge it with:

```bash
npm run genx:merge -- ~/Downloads/react-docusaurus.zip
```

## How to Add Book / Section / Lecture / Sublecture

1. **Book (`docs/<book>/_category_.json`)**
   - Create `docs/react/_category_.json` with `{"label": "React ⚛️", "position": 1}`.
2. **Section (`docs/<book>/<section>/_category_.json`)**
   - Create `docs/react/01-fundamentals/_category_.json` with `{"label": "01 Fundamentals", "position": 1}`.
3. **Lecture (`docs/<book>/<section>/<lecture>/_category_.json` + `.md`)**
   - Create `docs/react/01-fundamentals/01-jsx-and-components/_category_.json` and place lecture `.md` files inside it.
4. **Sublecture (optional nested folder + `.md`)**
   - Create `docs/react/01-fundamentals/01-jsx-and-components/01-props-vs-state/_category_.json` and set `Sublecture` in Gen-X to `01-props-vs-state`.

## Files Updated / Added When Adding Docs, Images, or PDFs

- **New Markdown doc:** `docs/<book>/<section>/<lecture>/<file>.md` (or `.../01-<page>.md` for PDFs)
- **Category metadata:** `docs/<book>/.../_category_.json` (if enabled)
- **Images & extracted figures:** `static/img/<slugDir>/<section>_page-XXXX.jpg`
- **Uploaded PDF archive:** `static/pdf/<slugDir>/<pdf-name>.pdf`
- **Sidebar:** Auto-generated via `sidebars.ts` (`dirName: '.'`); no manual sidebar edit required unless overriding order.
- **Config / CSS (only if adding new code languages or styles):** `docusaurus.config.ts`, `src/css/custom.css`.

## Safe Selective ZIP Merger (`/genx-merge`)

1. Open `http://localhost:3000/genx-merge`.
2. Upload your Gen-X export ZIP to inspect every file (`docs/`, `static/img/`, `static/pdf/`, `_category_.json`).
3. Uncheck any file you do **not** want to overwrite (by default `_category_.json` is unchecked so existing sidebar labels/positions are preserved).
4. Click **Merge (Download Manifest)** to save `genx-merge-manifest.json`, then apply it safely without deleting existing pages:

```bash
npm run genx:merge:manifest -- ~/Downloads/genx-merge-manifest.json
```
