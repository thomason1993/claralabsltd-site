# ClaraLabs Corporate Website

Static multi-page website generated from the research blueprint.

## Run locally

From `d:\Project\ClaraLabs`:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Site map

- `index.html` - Home
- `products.html` - Products
- `case-study.html` - DealSupermarket case study
- `ai-consulting.html` - AI consulting
- `openclaw-systems.html` - OpenClaw + AI systems
- `insights.html` - Insights
- `company.html` - Company
- `contact.html` - Contact
- `legal.html` - Privacy, cookies, terms, disclosures

## Shared assets

- `assets/css/styles.css` - design system + responsive layout + animation
- `assets/js/main.js` - nav, active link state, reveal animation, contact form demo handling
- `robots.txt` and `sitemap.xml` - SEO basics

## Production TODO

- Connect `contact.html` form to CRM/webhook backend.
- Replace placeholder email/domain values with final production addresses.
- Legal counsel review of policy text before launch.
