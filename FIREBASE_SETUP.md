# Albiorix Technology – Firebase Spark + EmailJS Free Setup Guide

## Architecture Overview (100% Free Tier)
- **Database:** Firebase Cloud Firestore (`project_enquiries` collection) on the **Firebase Spark (Free)** plan.
- **Emails:** Official **EmailJS Browser SDK** (Free plan) sending:
  - Admin Notification (`template_p4vqygj`) → `sheetal.albiorix@gmail.com`
  - Client Confirmation (`template_e8yyxv9`) → submitted `{{email}}`
- **Zero Cloud Functions / Zero Blaze Upgrade required.**

## 1. Firebase Spark Setup (`albiorixmobileportfolio`)
1. Web App Config (`assets/firebase-config.js`) is linked to:
   - Project ID: `albiorixmobileportfolio`
   - App ID: `1:976150553044:web:65e45b5d4ee1bb5e87f641`
2. Deploy Firestore Security Rules & Indexes (works on Spark Free plan):
   ```powershell
   cd "C:\Users\Albiorix Technology\Downloads\albiorix_portfolio_3d"
   firebase deploy --only firestore:rules,firestore:indexes --project albiorixmobileportfolio
   ```
3. *(Recommended)* Enable **Firebase App Check** (reCAPTCHA v3 / Enterprise) in Firebase Console → App Check to protect Firestore writes against automated abuse once hosted on your live domain.

## 2. EmailJS Free Dashboard Configuration
1. Verify **Service ID** `service_w3q54hh` is active.
2. Confirm **Admin Notification Template** (`template_p4vqygj`) uses parameters:
   - `{{name}}`, `{{email}}`, `{{phone}}`, `{{company}}`, `{{service}}`, `{{budget}}`, `{{timeline}}`, `{{message}}`, `{{created_at}}`
   - Set **To Email** to `sheetal.albiorix@gmail.com`.
3. Confirm **Client Confirmation Template** (`template_e8yyxv9`) uses parameters:
   - `{{name}}`, `{{email}}`
   - Set **To Email** to `{{email}}`.
4. **Allowed Origins (Security):** In EmailJS Account → Security, whitelist your official portfolio domain(s) (e.g. `https://albiorixmobileportfolio.web.app`, your custom domain, and `http://localhost` during local testing).

## 3. Testing a Real Enquiry
1. Open the website over `http://` or `https://` (or local preview `http://127.0.0.1:8789/`).
2. Scroll to `#contact`, fill out the required fields (`Full Name`, `Business Email`, `Mobile Number`, `Service Required`, `Project Description`), and click **Submit Enquiry**.
3. Verify:
   - Success banner displays the Firestore document ID (`project_enquiries/<docId>`) and individual email delivery status.
   - New document appears in Firebase Console → Firestore → `project_enquiries` with `status: "New"`, `source: "Website"`, and `createdAt`.
   - `sheetal.albiorix@gmail.com` receives the Admin Notification and the submitted email address receives the Client Confirmation.
