# Nazm Kit Support Portal (`nazm-kit-docs`) — Architecture Index

Static bilingual (Arabic RTL / English LTR) support website and merchant documentation hosted via GitHub Pages for the **نَظْم (`Nazm Kit`)** Salla Twilight Bundle.

## File Tree

- `index.html` — Public support landing portal (`موقع الدعم`): hero overview, 5-component visual showcase, 3-step Salla installation guide, FAQ accordion, and direct support/SLA section.
- `guide.html` — Interactive & print-ready merchant manual with component presets, customization rules, and recommended image dimensions.
- `nazm-kit-guide.pdf` — Exported A4 PDF manual (`ملف المساعدة`) generated from `guide.html`.
- `styles/tokens.css` — Semantic color variables, 4px spacing scale, concentric border radii, elevation shadows, and font tokens.
- `styles/layout.css` — Header, De-AI technical grid hero, showcase cards, support/SLA grid, FAQ styles, and responsive rules.
- `styles/guide.css` — Documentation typography, spec tables, and `@media print` A4 page layout rules.
- `scripts/i18n.js` — Lightweight AR/EN switcher (`dir="rtl"` / `dir="ltr"`), copy-email action, and print trigger.
- `assets/01..05-*.jpg` — Verified `1600×1200` preview screenshots for the 5 bundle components.
