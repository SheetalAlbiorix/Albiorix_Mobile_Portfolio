# Albiorix Technology — Mobile App Development Portfolio

**Live Website:** [https://albiorixmobileportfolio.web.app](https://albiorixmobileportfolio.web.app)

Official 3D interactive mobile product showcase and engineering engagement portfolio for **Albiorix Technology Pvt Ltd**, supporting both Dark Mode (Black & Red) and Light Mode (White & Red) themes with an integrated project enquiry pipeline.

## Live Demo & Highlights

- **Visit Live Site:** [https://albiorixmobileportfolio.web.app](https://albiorixmobileportfolio.web.app)
- **Dark & Light Themes:** Seamless Black & Red Dark Mode and White & Red Light Mode with header Sun/Moon toggle, system preference detection, and `localStorage` persistence.
- **3 Engagement Offerings:** Clear positioning and enquiry pre-fill flows across *End-to-End Product Development*, *Dedicated Development Teams*, and *Mobile Team Extension*.
- **Interactive 3D Hero Carousel & 5 Case Studies:** 3-smartphone 3D stage and filterable portfolio showcasing *Daisy / Snappoo*, *Konga*, *BARBRI Study Plan*, *Crunch Fitness*, and *AI Gill* with expandable case brief details and fullscreen lightbox previews.
- **Mobile Engineering & Kotlin Multiplatform:** Interactive modules across Flutter, React Native, Kotlin Multiplatform (KMM), Native Android, and Native iOS, 8-domain tech ecosystem, 6 capabilities, 6-stage Mobile Product Lifecycle (*Discover → Strategize → Design → Develop → Validate → Launch & Evolve*), 6 partner pillars, company overview, and 10-item FAQ accordion.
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
