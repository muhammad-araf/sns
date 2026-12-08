# SnS Seeds — SnS Agro Company (v2)

New UI build for SnS Agro Company (Pvt.) Ltd., Gujranwala — the Tricky Tech
UI system re-themed in green / black / white, with full English + Urdu
(dual language, RTL) support and a black/white theme toggle.

## Pages
- `/` Home — hero, stats, categories, featured varieties, gallery, leadership
- `/products/` Store — search (mirch/lauki/karela synonyms), category filter,
  product modal, enquiry satchel → WhatsApp
- `/about/` About — company story, mission/vision/promise, leadership
- `/contact/` Contact — contact cards + enquiry form (opens WhatsApp)

## Features
- English ⇄ Urdu toggle (persisted), full RTL layout, self-hosted Noto Nastaliq Urdu
- Black / white theme toggle (persisted)
- Enquiry-only store: no prices — "Call for price and availability"
- Rule-based chatbot (English + Urdu), no API key needed
- Static site: HTML/CSS/JS, no build step

## Run locally
```
python3 -m http.server 3551
```
Then open http://localhost:3551

## Deploy
Static hosting (Vercel/Netlify). `vercel.json` included for clean URLs.

## Content rules
- Catalogue: 10 hybrid varieties / 4 crops (client's Ready packets)
- Pack sizes shown only where published: Black Hot-F1 10g; Shaharyar-F1,
  S9711-F1, Ajooba-F1 50g
- Contacts: WhatsApp 0300 0616689 · Office 055-4256189 · 0313 6523428 ·
  info@sns-agro.com · support@sns-agro.com · Sheikhupura Road Near Mini
  Stadium, Gujranwala

Developed by Tricky Tech | 03256126935
