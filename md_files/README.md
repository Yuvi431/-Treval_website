# Marudhar Tours India (MTI) — Enterprise Portal

Welcome to the official repository of the **Marudhar Tours India** web application. This platform provides custom itinerary planning, blog posts, destination galleries, and real-time content management backed by a serverless Google Sheets CMS database.

---

## 1. System & Architecture

The application is built on **Next.js (App Router)** and utilizes a serverless proxy architecture to connect with Google Sheets, Formspree, and Vercel Blob.

```mermaid
graph TD
    User([End User / Client]) <-->|HTTPS| Vercel[Vercel Frontend CDN]
    subgraph Vercel Next.js Server
        Vercel <--> RouteProxy[API Proxy: /api/admin]
        Vercel <--> RouteBlob[API Upload: /api/upload]
    end
    RouteProxy <-->|Fetch with SECRET_TOKEN| AppsScript[Google Apps Script Web App]
    AppsScript <-->|CRUD| GoogleSheets[(Google Sheets Database)]
    RouteBlob <-->|put() file stream| VercelBlob[(Vercel Blob Storage)]
    Vercel <-->|Inquiry Submissions| Formspree[Formspree Form Endpoints]
```

* **Frontend**: Next.js (App Router), React, TypeScript, TailwindCSS / Custom CSS.
* **Content Management**: Google Sheets API via Google Apps Script Web App.
* **Lead Capturing**: Formspree API integration.
* **Assets Storage**: Vercel Blob storage.

---

## 2. Directory Structure

```directory
├── src/
│   ├── app/                  # App Router Pages & API Routes
│   │   ├── admin/            # CMS Dashboard Portal
│   │   ├── api/              # Server-side API Endpoints (/admin, /upload)
│   │   ├── custom-package/   # Bespoke Itinerary Customizer
│   │   ├── packages/         # Travel Packages Listings & Detail Pages
│   │   └── destinations/     # Destination Showcases
│   ├── components/           # Reusable Client/Server React Components
│   │   ├── ui/               # Core design tokens & UI library (Button, Accordion)
│   │   ├── layout/           # Global site blocks (Header, Footer, Sliders)
│   │   └── package/          # Search filters, inquiry forms
│   └── lib/                  # Services, API adapters, SEO schema generators
├── public/                   # Static branding media assets
├── google-sheet-db.js        # Serverless Apps Script Database controller
└── README.md                 # System overview & technical handbook
```

---

## 3. Local Setup & Onboarding

Follow these steps to set up the development workspace on your local machine:

### Prerequisites
* Node.js (v18.x or later)
* npm, yarn, or pnpm

### Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/marudhartoursindia/website.git
   cd website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and update the credentials:
   ```env
   # API Proxy endpoint (generated during Apps Script Web App deployment)
   NEXT_PUBLIC_GOOGLE_SHEET_API=https://script.google.com/macros/s/your_deployment_id/exec

   # Formspree Endpoint for lead capture forms
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id

   # Live URL of the deployed application (for sitemaps and SEO schemas)
   NEXT_PUBLIC_SITE_URL=https://marudhartoursindia.com
   ```

4. **Run the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the portal.

---

## 4. API Integrations

### A. Google Sheets Database Sync
To avoid CORS blockages from web browsers, all requests to Google Apps Script go through `/api/admin`. This route handles:
* Forwarding authentication payloads.
* Appending data rows to spreadsheet tabs.
* Parsing stringified cells into JSON.

### B. Formspree Email Delivery
User bookings and message inquiries are validated locally using `Zod` and submitted directly to Formspree, which instantly forwards notifications to the support mailbox.

---

## 5. Performance Optimizations

* **Dynamic Rendering & ISR**: Package listing routes fetch content dynamically, with client fallback states to preserve responsive load times.
* **Next.js Image (`next/image`)**: Images are automatically served in next-gen formats (WebP/AVIF), resized dynamically, and lazyloaded.
* **Component Code-Splitting**: Heavy interactive assets like testimonial sliders are dynamically imported to decrease the initial JS bundle size.
* **Font Optimization**: Google Fonts are preloaded and self-hosted locally via `next/font/google` to minimize layout shift (CLS).

---

## 6. Accessibility (A11y)

The application adheres to WCAG 2.1 AA accessibility guidelines:
* **Semantic Elements**: Built using standard HTML5 tags (`<main>`, `<nav>`, `<section>`, `<article>`) to ensure structural clarity.
* **Keyboard Control**: Navigation drop-downs, mobile drawers, and buttons support keyboard focus states (`outline-focus`) and keyboard tab actions.
* **Aria Attributes**: Form inputs are decorated with appropriate helper labels and `aria-invalid` bindings to support screen readers.
* **Contrast Ratios**: Font colors conform to standard visibility contrast requirements on both light and dark layouts.

---

## 7. Design System & Styling

The interface features custom styled visual tokens driven by global CSS variables inside [globals.css](file:///e:/claude/Treval_website/src/app/globals.css).

```css
:root {
  --background: #fafaf9;      /* Stone background */
  --foreground: #1c1917;      /* Dark granite */
  --accent: #d97706;          /* Rich Amber gold */
  --card-bg: #ffffff;
  --border-color: #e7e5e4;
}
```

Typography relies on a premium serif typeface (**Playfair Display**) for high-end headings and a clean sans-serif typeface (**Inter**) for body text readability.

---

## 8. Testing & Quality Assurance

### Code Quality Verification
Verify TypeScript constraints and code formatting quality:
```bash
# Type check the codebase
npm run build

# Run ESLint validation checks
npm run lint
```

---

## 9. Deployment Workflow

We leverage **Vercel** for automated CI/CD deployments:

```mermaid
graph LR
    DevCommit[Developer Commits Code] -->|Git Push| GitHub[GitHub Repository]
    GitHub -->|Trigger Build Hook| VercelCI[Vercel Preview Build]
    VercelCI -->|Verify Code Compiler| TestResult{Build Successful?}
    TestResult -->|No| Reject[Build Failed Notification]
    TestResult -->|Yes| Production[Deploy Live to Production]
```

* **Staging Previews**: Every pull request generates a unique preview URL.
* **Production Releases**: Pushing or merging code into the `main` branch initiates a production build.

---

## 10. Changelog & Release History

### [1.1.0] - 2026-07-02
* Added Next.js server-side API proxy routes `/api/admin` to resolve client-side CORS issues.
* Configured direct media upload routes targeting Vercel Blob Storage.
* Integrated Zod validations inside the lead capture forms.

### [1.0.0] - 2026-06-25
* Initial prototype launch featuring custom package builders, gallery components, and Google Sheets integration.
