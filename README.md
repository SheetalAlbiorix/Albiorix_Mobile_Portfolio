# Albiorix Technology — Mobile App Development Portfolio

**Live Website:** [https://albiorixmobileportfolio.web.app](https://albiorixmobileportfolio.web.app)

Official 3D interactive mobile product showcase for **Albiorix Technology Pvt Ltd**, built with a Red, Black, and White theme, interactive device previews, and an integrated project enquiry pipeline.

## Live Demo & Highlights

- **Visit Live Site:** [https://albiorixmobileportfolio.web.app](https://albiorixmobileportfolio.web.app)
- **Interactive 3D Hero Carousel:** 3-smartphone 3D stage featuring 5 mobile case studies with drag, click, arrow, and pagination controls.
- **5 Portfolio Case Studies:** *Daisy / Snappoo*, *Konga*, *BARBRI Study Plan*, *Crunch Fitness*, and *AI Gill*, with expandable case brief details, multi-screen switchers, and fullscreen lightbox previews.
- **Mobile Engineering & Kotlin Multiplatform:** Interactive capabilities across Flutter, React Native, Kotlin Multiplatform (KMM), Native Android, and Native iOS, structured 8-domain tech stack, 6 service offerings, industry showcase, 6-stage Mobile Product Lifecycle (*Discover → Strategize → Design → Develop → Validate → Launch & Evolve*), and 11-item FAQ accordion.
- **Project Enquiry System:** Real-time inline validation saving enquiries to Firebase Cloud Firestore (`project_enquiries` on the Spark plan) with automated admin and client emails via EmailJS.

## Project Structure

- `index.html` — Main responsive portfolio experience (styles, markup, 3D carousel, interactive sections, and enquiry workflow).
- `preview.html` / `albiorix_mobile_app_development_portfolio_complete.html` — Synchronized standalone HTML builds.
- `assets/` — Brand logo (`albiorix_logo.png`), app screenshots (`.webp`), embedded `imageData.js`, and `firebase-config.js`.
- `firebase.json`, `firestore.rules`, `firestore.indexes.json` — Firebase Hosting and Firestore Spark security configuration.
- `FIREBASE_SETUP.md` — Configuration guide for Firestore rules and EmailJS templates.

## Deploying Updates to Firebase Hosting

```powershell
firebase deploy --only hosting --project albiorixmobileportfolio
```
