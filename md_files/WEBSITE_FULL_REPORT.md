# Marudhar Tours India — Complete Website Architecture, Technical & Functional Report (A-to-Z)

> **Purpose of Document:** Is document mein **Marudhar Tours India** (`marudhartoursindia.com`) website ka poora A-to-Z technical architecture, languages, backend, Google Sheets CMS, Admin Panel, Vercel deployment, SEO setup (`robots.txt`, `sitemap.xml`, `llms.txt`, target keywords, JSON-LD), har page ka flow, sabhi buttons/CTAs, APIs, forms, contact page working, aur **Project Costing nikalne ka complete module-wise breakdown** step-by-step detail mein diya gaya hai.

---

## 1. High-Level System Architecture (Website Kaise Kaam Karti Hai)

Yeh website ek **Modern Headless / Serverless Web Application** architecture par bani hai. Iska matlab hai ki ismein traditional heavy server ya paid SQL database (jaise MySQL/MongoDB hosting) ki zaroorat nahi padti; iski jagah **Next.js Frontend + Serverless API Routes + Google Sheets Database + Vercel Blob Media Storage + Formspree Lead Handling** ka combination use kiya gaya hai.

### Step-by-Step End-to-End Request Flow
1. **User Browser Request:** Jab koi visitor `https://marudhartoursindia.com` (ya koi bhi sub-page) open karta hai, request sabse pehle **Vercel Edge Network / CDN** par jaati hai.
2. **Next.js App Router (Server Components):** Next.js server par page render hota hai (`revalidate = 0` ya `force-dynamic` ki wajah se har visit par fresh data fetch hota hai).
3. **3-Tier Data Fetching Layer (`src/lib/api.ts`):**
   - **Tier 1 (WordPress Headless API — Optional):** Sabse pehle check hota hai ki kya `NEXT_PUBLIC_WORDPRESS_URL` (ya `WORDPRESS_URL`) valid live WordPress backend par set hai. Agar haan, to `/wp-json/wp/v2/...` se data fetch hota hai. (Filhaal `.env.example` aur `project_report.md` ke mutabik placeholder URL `https://your-wordpress-domain.com` hai, isliye WP fetch fail/skip hokar automatically Tier 2 par fallback hota hai.)
   - **Tier 2 (Google Sheets Apps Script Web App — Active Primary CMS):** Agar WordPress se data nahi milta, to `NEXT_PUBLIC_GOOGLE_SHEET_API` endpoint par `fetch(..., { cache: "no-store" })` call jaati hai. Google Apps Script (`google-sheet-db.js`) Google Sheet ke sabhi tabs read karke JSON return karta hai.
   - **Tier 3 (Local Fallback Mock Data):** Agar Google Sheets API bhi unreachable ho ya kisi sheet mein data empty ho, to `src/lib/api.ts` ke andar hardcoded `MOCK_PACKAGES`, `MOCK_DESTINATIONS`, `MOCK_BLOGS`, `MOCK_TESTIMONIALS`, `MOCK_FAQS`, `MOCK_GALLERY`, aur `DEFAULT_SITE_SETTINGS` fallback ke roop mein merge/return ho jaate hain taaki website kabhi crash ya blank na ho.
   - **Merge Behaviour:** `getDestinations()`, `getTravelPackages()`, `getTestimonials()`, `getFAQs()`, aur `getBlogs()` mein jab live data milta hai, to live items ke saath missing `MOCK_*` items (by `slug` ya `id`) merge kar diye jaate hain. `getSiteSettings()` aur `getGalleryItems()` direct source/fallback return karte hain.
4. **Client Hydration & Interactivity:** Page HTML ke saath React client components (`HomeClient`, `PackagesClient`, `Header`, `FloatingButtons`, `ContactForm`, `InquiryForm`, `GalleryClient`) browser mein active ho jaate hain.
5. **Lead Submission & Support Flow:**
   - Jab user koi **Form** (Contact, Package Inquiry, Custom Package) submit karta hai, to browser se seedha **Formspree API** par `POST` request jaati hai aur owner ke email par inquiry notification aati hai.
   - Quick support ke liye **LINE**, **WhatsApp**, aur **Tawk.to Live Chat** widgets har page par available rehte hain.

---

## 2. Languages, Frameworks & Libraries Used (Kaun-Kaun Si Languages & Tech Stack Use Hui Hai)

### A. Programming & Markup Languages
1. **TypeScript (`^5`)** — Poori website ka primary codebase (`.ts` aur `.tsx` files) TypeScript mein likha gaya hai, jisse strict type-safety (`TravelPackage`, `Destination`, `Blog`, `Testimonial`, `FAQ`, `GalleryItem`, `SiteSettings` interfaces) milti hai.
2. **TSX / React (`19.2.4`)** — UI components aur interactive pages banane ke liye.
3. **JavaScript (ES6+ / Google Apps Script `.js`)** —
   - `google-sheet-db.js`: Google Sheets ko REST-like database banane ke liye Google Apps Script (JavaScript runtime).
   - `import_same_day_packages.js`: Bulk data import utility script.
   - Inline client scripts: Google Translate initialization aur Tawk.to widget script.
4. **PHP (`headless-travel-cms.php`)** — Optional Headless WordPress plugin file jo WordPress mein Custom Post Types (`destination`, `travel-package`, `testimonial`, `faq`, `site-setting`) aur custom REST API meta fields register karne ke liye banayi gayi hai.
5. **CSS3 / Tailwind CSS (`^4` via `@tailwindcss/postcss`)** — Complete styling, responsive grids, custom CSS variables (`--color-primary`, `--color-accent`, `--background`, `--foreground`), glassmorphism, aur shimmer animations (`src/app/globals.css`).
6. **HTML5 / Semantic JSX** — SEO-friendly semantic structure (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`).
7. **JSON & XML** —
   - JSON: Google Sheets nested fields (`day_wise_itinerary`, `faq`), API payloads, aur SEO JSON-LD `<script type="application/ld+json">`.
   - XML: `public/sitemap.xml` search engine indexing ke liye.
   - Markdown / Plaintext: `public/llms.txt` aur documentation (`md_files/`).

### B. Core Frameworks & NPM Packages (`package.json`)
| Package / Library | Version | Website Mein Role |
| :--- | :--- | :--- |
| **Next.js** | `16.2.9` | Full-stack React framework (App Router, SSR/Dynamic rendering, API Routes, Image Optimization, Metadata & `robots.ts`) |
| **React & React-DOM** | `19.2.4` | UI rendering engine (Server + Client Components) |
| **Tailwind CSS** | `^4` | Utility-first styling system |
| **Framer Motion** | `^12.40.0` | Smooth animations (Packages grid filter transitions, Accordion expand/collapse, Travel Guide UI animations) |
| **React Hook Form** | `^7.79.0` | High-performance form state handling (`ContactForm` aur `InquiryForm`) |
| **Zod** | `^4.4.3` | Strict schema-based form field validation |
| **@hookform/resolvers** | `^5.4.0` | React Hook Form aur Zod ko connect karne wala bridge |
| **Lucide React** | `^1.18.0` | Clean vector icons (Phone, Mail, MapPin, Calendar, Search, Lock, Edit, Trash, etc.) |
| **jsPDF** | `^4.2.1` | Client-side instant PDF generator (`Rajasthan_Travel_Guide.pdf` download karne ke liye) |
| **@vercel/blob** | `^2.4.1` | Admin Panel se upload ki gayi images ko Vercel Blob Cloud Storage par store karne ke liye |
| **clsx** & **tailwind-merge** | `^2.1.1` / `^3.6.0` | Conditional CSS classes safely merge karne ke liye (`cn()` helper in `src/lib/utils.ts`) |
| **ESLint** & **eslint-config-next** | `^9` / `16.2.9` | Code quality aur Next.js lint rules checking |

### C. Typography (Google Fonts via `next/font/google`)
`src/app/layout.tsx` mein 5 Google Fonts optimize karke load kiye gaye hain:
- **Inter** (`--font-sans`)
- **Playfair Display** (`--font-playfair`)
- **Plus Jakarta Sans** (`--font-modern-sans` — modern theme default body font)
- **Averia Serif Libre** (`--font-modern-serif` — modern theme headings `h1`–`h6`)
- **Kaushan Script** (`--font-modern-script` — script accents)

---

## 3. Backend & Database Architecture (Kaise Bana Hai & Kaise Kaam Karta Hai)

Is website mein **Serverless Multi-Backend Architecture** use hua hai:

### Component 1: Google Sheets + Google Apps Script (`google-sheet-db.js`) — Primary Live Database
- **Spreadsheet ID:** `1Hc_bv2ram_FtV_E9zT25Af65ZtdSxPzC2EDIWILYOuA`
- **Database Tables (6 Sheet Tabs):**
  1. **`packages`** — 24 columns: `id`, `slug`, `title`, `content`, `excerpt`, `featured_media_url`, `duration`, `price`, `discount_price`, `highlights`, `overview`, `day_wise_itinerary` (JSON), `included_services`, `excluded_services`, `hotel_information`, `transportation_information`, `faq` (JSON), `map_location`, `booking_cta`, `gallery_images`, `destination_id`, `categories_names`, `seo_title`, `seo_description`.
  2. **`destinations`** — 10 columns: `id`, `slug`, `title`, `content`, `excerpt`, `featured_media_url`, `gallery`, `popular_attractions`, `best_time_to_visit`, `travel_tips`.
  3. **`blogs`** — 11 columns: `id`, `slug`, `title`, `content`, `excerpt`, `featured_media_url`, `date`, `categories_names`, `tags_names`, `seo_title`, `seo_description`.
  4. **`testimonials`** — 6 columns: `id`, `title`, `content`, `rating`, `location`, `photo`.
  5. **`faqs`** — 4 columns: `id`, `title`, `answer`, `category`.
  6. **`gallery`** — 5 columns: `id`, `title`, `image_url`, `category`, `created_at`.
- **Kaise Kaam Karta Hai:**
  - `setupDatabase()`: Ek baar run karne par saari 6 sheets aur unke bold header rows automatically create kar deta hai.
  - `doGet(e)`: Har sheet ka data read karta hai, JSON strings (`[...]` ya `{...}`) ko automatically parse karta hai, aur ek combined JSON object `{ packages, destinations, blogs, testimonials, faqs, gallery }` return karta hai.
  - `doPost(e)`: Request body parse karke `payload.token` ko `SECRET_TOKEN` (`MarudharToursSecureToken2026`) se match karta hai. Match hone par `action` ke hisab se:
    - `"create"`: Highest existing ID + 1 auto-generate karke `sheet.appendRow(row)` karta hai.
    - `"update"`: `id` ke base par exact row number dhoondh kar `sheet.getRange(...).setValues([updatedRow])` se update karta hai.
    - `"delete"`: Matching row number ko `sheet.deleteRow(rowNumber)` se delete karta hai.

### Component 2: Next.js Serverless API Proxy (`src/app/api/admin/route.ts`)
- **Problem Solved:** Browser se direct Google Apps Script URL par `POST` request bhejne par **CORS errors** aur **302 Redirect issues** aate hain.
- **Solution:** `/api/admin` route server-side proxy ka kaam karta hai:
  - `GET /api/admin?endpoint=...`: Server se Google Sheets Web App URL fetch karke clean JSON frontend ko deta hai (`force-dynamic`, `cache: "no-store"`).
  - `POST /api/admin?endpoint=...`: Admin panel ka JSON payload receive karke Google Apps Script ko `Content-Type: text/plain;charset=utf-8` aur `redirect: "follow"` ke saath forward karta hai aur response JSON parse karke wapas bhejta hai.

### Component 3: Vercel Blob Media Upload API (`src/app/api/upload/route.ts`)
- **Kaam:** Admin panel mein jab image upload ki jaati hai, to file `FormData` ke roop mein `POST /api/upload` par jaati hai.
- **Process:** `@vercel/blob` ka `put(file.name, file, { access: "public", addRandomSuffix: true })` server-side `BLOB_READ_WRITE_TOKEN` use karke image ko Vercel Blob CDN par upload karta hai aur permanent public HTTPS URL (`https://...public.blob.vercel-storage.com/...`) return karta hai.

### Component 4: Optional WordPress Headless CMS (`headless-travel-cms.php`)
- Yeh ek custom WordPress plugin file hai jo agar kabhi client WordPress backend activate karna chahe to kaam aati hai. Yeh WordPress mein 5 Custom Post Types (`destination`, `travel-package`, `testimonial`, `faq`, `site-setting`), WP Admin metaboxes, aur `/wp-json/wp/v2/` REST fields register karti hai.
- Jab tak `NEXT_PUBLIC_WORDPRESS_URL` real WordPress domain par point nahi karta, website Google Sheets + Local Mock Data par smoothly chalti rehti hai.

---

## 4. Admin Panel (`/admin`) — Kaise Bana Hai Aur Kaise Kaam Karta Hai

**File:** `src/app/admin/page.tsx` (`"use client"`)

### Step-by-Step Admin Panel Working Procedure
1. **Authentication Gate (Login Screen):**
   - Jab user `/admin` open karta hai, pehle `localStorage` check hota hai (`mti_admin_auth === "true"` aur `mti_sheet_api`).
   - Login form mein 2 fields hain: **Admin Name** (`"admin"` ya `"marudhar"` accepted) aur **Admin Password** (`"admin123"`).
   - Verify hone par credentials browser ke `localStorage` mein save ho jaate hain aur `fetchData(apiEndpoint)` call hota hai.
   - **Important Technical / Security Note:** Filhaal admin login password aur `SECRET_TOKEN` client-side code (`admin/page.tsx`) mein check ho rahe hain. Future upgrade ya enterprise security ke liye isko Server-Side Auth (NextAuth / HTTP-only session cookie + server-only `SECRET_TOKEN`) mein shift kiya ja sakta hai.
2. **Data Syncing:**
   - Top-right mein **"Sync Sheets Data"** button hai jo `/api/admin?endpoint=...&t=timestamp` call karke Google Sheets se fresh records laata hai.
3. **5 Management Tabs:**
   - Admin UI mein 5 active tabs dikhte hain: **`packages`**, **`destinations`**, **`testimonials`**, **`faqs`**, aur **`gallery`** (har tab par live record count dikhta hai).
   - *(Note: `blogs` ka schema `google-sheet-db.js` aur `openAddModal` mein mojood hai, lekin tab bar array mein abhi 5 tabs hi listed hain.)*
4. **CRUD Operations (Create, Read, Update, Delete):**
   - **Read:** Selected tab ke saare records table format mein (ID, Title, Slug/Reference, Duration/Rating/Location/Category/Image Preview, Actions) dikhte hain.
   - **Create (`+ Add New Item`):** Modal open hota hai jahan sheet ke hisab se dynamic fields render hote hain (Packages mein price, discount price, duration, highlights, itinerary JSON, FAQ JSON, hotel/transport info, gallery images; Destinations mein best time, attractions, travel tips; Gallery mein category dropdown). Submit karne par `POST /api/admin` (`action: "create"`) call hota hai.
   - **Update (Edit icon):** Existing record ka data flatten hokar modal mein pre-fill ho jaata hai (arrays newline-separated text mein aur nested itinerary/FAQ formatted JSON mein convert hote hain). Save karne par `action: "update"` call hota hai.
   - **Delete (Trash icon):** Confirmation popup ke baad `action: "delete"` ke saath `id` bhejkar Google Sheet se row delete hoti hai.
5. **Direct Cloud Image Upload in Admin:**
   - **Featured Image / Photo / Gallery Image URL** ke paas **"Upload Image"** aur **"＋ Upload Image"** buttons hain.
   - File select karte hi `/api/upload` par upload hota hai, Vercel Blob se public URL aata hai, aur agar record **Edit mode** mein hai to woh automatically Google Sheets mein save (`action: "update"`) bhi ho jaata hai.

---

## 5. Vercel Deployment & Connection Kaise Hua Hai

### A. Project Linking & GitHub CI/CD Flow
1. **Vercel Link File (`.vercel/project.json`):**
   - `projectId`: `prj_Cj7HCs4nVj9BquvDU8ZQe5W5EgXP`
   - `orgId`: `team_NxT6UUrQyR48hz2Cc59A92Ea`
   - `projectName`: `travel-website`
2. **Git Remotes (Automatic Deploy Pipeline):**
   - `origin`: `https://github.com/Yuvi431/-Treval_website.git`
   - `upstream`: `https://github.com/marudhartoursindia/-Treval_website.git`
   - Jab bhi GitHub repository par code push hota hai, Vercel automatically `npm run build` (`next build`) run karke naya production deployment live kar deta hai aur `marudhartoursindia.com` domain par serve karta hai.

### B. Environment Variables (`.env` aur Vercel Settings > Environment Variables)
| Variable Name | Purpose |
| :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, `robots.ts` sitemap link, aur JSON-LD schemas ke liye base domain (`https://marudhartoursindia.com`). |
| `NEXT_PUBLIC_GOOGLE_SHEET_API` | Deployed Google Apps Script Web App `/exec` URL (Serverless CMS database). |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Formspree endpoint URL jahan Contact, Package Inquiry, aur Custom Package forms submit hote hain. |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob Storage read/write secret token (server-side `/api/upload` route use karta hai). |
| `NEXT_PUBLIC_WORDPRESS_URL` | Optional WordPress REST API URL (fallback mode mein placeholder). |

### C. Production Configuration (`next.config.ts`)
- **Image Optimization (`images`):** AVIF aur WebP formats enabled hain; `images.unsplash.com`, `**.public.blob.vercel-storage.com`, `**.wordpress.com`, aur `secure.gravatar.com` remote domains whitelisted hain.
- **Compression:** `compress: true` enabled hai.
- **Security Headers (`/(.*)` par):**
  1. `X-Frame-Options: SAMEORIGIN` (Clickjacking protection)
  2. `X-Content-Type-Options: nosniff` (MIME sniffing protection)
  3. `Referrer-Policy: strict-origin-when-cross-origin`
  4. `X-DNS-Prefetch-Control: on`
  5. `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` (HSTS HTTPS enforcement)
  6. `Permissions-Policy: camera=(), microphone=(), geolocation=(self), interest-cohort=()`
  7. `Cross-Origin-Opener-Policy: same-origin-allow-popups`
- **Permanent 301/308 Redirects:**
  - `/packages/rajasthan-royal-heritage-tour` → `/same-tour`
  - `/packages/golden-triangle-and-spiritual-india` → `/taj-varanasi`
  - `/packages/thar-desert-explorer` → `/same-tour`
  - `/packages/golden-triangle-tour` → `/golden-triangle`

---

## 6. Website ke Sabhi Pages & Routes (Complete Sitemap Breakdown)

| Route | Type | Kaam Aur Content |
| :--- | :--- | :--- |
| `/` | Dynamic SSR (`HomeClient`) | Hero slideshow, Hero Search bar, 6 Category icons, Popular Destinations circular grid, Why Choose Us (`Est. 2012`), Best Selling Packages (top 3), 5-Step "How It Works", Testimonials Slider, FAQ Accordion. |
| `/packages` | Dynamic SSR (`PackagesClient`) | Full tour catalog with sidebar filters (Keyword Search, Destination, Category/Style, Duration `1-5`, `6-9`, `10+`), Sort (`Featured`, `Duration`), aur **Offline Rajasthan Travel Guide PDF Download**. |
| `/packages/[slug]` | Dynamic SSR | Individual package detail page: Gallery slider, Overview, Highlights, Day-wise Itinerary Accordion, Hotel & Transport info, Package FAQs, Recommended Journeys, Sticky `InquiryForm`, aur `Trip` + `FAQPage` JSON-LD. (Note: `same-day-*` slugs ko `/same-tour/[slug]` par redirect karta hai.) |
| `/same-tour` | Dynamic SSR | Sirf `"Same Day Tour"` category ke packages ka filtered 4-column grid. |
| `/same-tour/[slug]` | Dynamic SSR | Same-day tour detail page with custom breadcrumbs, gallery, itinerary, FAQs, `InquiryForm`, aur related same-day tours. |
| `/destinations` | Dynamic SSR | Sabhi destinations (Jaipur, Jodhpur, Udaipur, Jaisalmer, Bikaner, Agra, Delhi, Varanasi, Ranakpur + Google Sheets entries) ka grid. |
| `/destinations/[slug]` | Dynamic SSR | Destination hero banner, detailed write-up, Scenery Gallery, Popular Attractions, Best Season, Travel Tips, "Plan A Custom Trip" CTA, related packages, aur `TouristDestination` JSON-LD. |
| `/golden-triangle` | Static/Dedicated Page | 6-Day Delhi–Agra–Jaipur signature itinerary, route cards, highlights, accordion itinerary, hotel/transport details, FAQs, aur `InquiryForm`. |
| `/taj-varanasi` | Static/Dedicated Page | 6-Day Taj Mahal (Agra) + Spiritual Varanasi itinerary aur `InquiryForm`. |
| `/taj-khajuraho-varanasi` | Static/Dedicated Page | 8-Day Agra + Khajuraho (Gatimaan Express + Orchha) + Varanasi itinerary aur `InquiryForm`. |
| `/custom-package` | Client Interactive Page | Step-by-step Bespoke Travel Planner form (Multi-city selector + Other city input, Duration slider 3–21 days, Guests counter, Hotel preference, Guide on demand, Travel date & notes). |
| `/travel-guide` | Client Interactive Page | Complete Rajasthan Travel Guide (Best Time, Jaipur/Jodhpur/Udaipur/Jaisalmer/Bikaner details, Popular Routes, Services, Tips) + **Download PDF (`Rajasthan_Travel_Guide.pdf`)** button using `jsPDF`. |
| `/gallery` | Dynamic SSR (`GalleryClient`) | Category-filterable media gallery (`All`, `Destinations`, `Tours`, `Transport`, `Hotels`) with full-screen keyboard-enabled Lightbox (`Esc`, `Left`, `Right`). |
| `/blog` | Dynamic SSR | Travel journal listing page with featured images, categories, dates, excerpts. |
| `/blog/[slug]` | Dynamic SSR | Full article reader with `BlogPosting` JSON-LD schema, tags, aur "Keep Reading" related posts. |
| `/about` | Static/Dedicated Page | Company story since 2012, Aruco Japanese Travel Guidebook feature photos (`/about1.jpeg`, `/about2.png`), 19 expertise areas, sustainable tourism, vision & mission. |
| `/contact` | Dynamic SSR | Top Google Maps embed, `ContactForm`, Office Details card, aur Instant WhatsApp Chat card. |
| `/admin` | Client SPA | Password-gated Serverless CMS Control Panel (Google Sheets + Vercel Blob). |
| `/api/admin` | Serverless API Route | `GET`/`POST` CORS proxy to Google Apps Script. |
| `/api/upload` | Serverless API Route | `POST` multipart image upload to Vercel Blob. |
| `/robots.txt` | Dynamic Metadata Route | Generated via `src/app/robots.ts`. |

---

## 7. SEO Setup, SEO Keywords/Words, `robots.txt`, `sitemap.xml` aur `llms.txt`

### A. SEO Keywords & Search Ranking Reality Check
> **Important Clarification:** Codebase ko inspect karke live Google search ranking positions (jaise kaunsa keyword Google par #1 ya #5 par rank kar raha hai) **nahi** dekhi ja sakti — live rankings check karne ke liye **Google Search Console (GSC)**, Google Analytics, ya SEO tools (Ahrefs/SEMrush) ka live data dekhna hota hai.
> **Lekin**, website ke metadata, headings, schemas, aur packages ke andar **exact target SEO keywords** pehle se configured hain, aur Google Search Console verification tag live site ke `<head>` mein laga hua hai.

#### 1. Search Engine Verification Tags (`src/app/layout.tsx`)
- **Google Search Console Verification:** `google: "jgaL8PPdd-p7ibyX_D9LloAOqRvbFtdFNMWxKaaNdvE"` *(Active verified meta tag)*
- **Yandex & Bing:** `"yandex-verification-code"` aur `"msvalidate.01": "bing-verification-code"` *(abhi placeholder values hain, live verify karne ke liye real codes dalne honge)*.

#### 2. Configured SEO Titles, Descriptions & Target Keywords (Page-by-Page)
1. **Global Default (`layout.tsx` & `DEFAULT_SITE_SETTINGS`):**
   - **Title:** `Marudhar Tours India - Luxury Custom India Tour Packages` (Template: `%s | ...`)
   - **Primary Target Keywords/Phrases:** `Marudhar Tours India`, `luxury custom India tour packages`, `bespoke luxury tour packages`, `private custom itineraries across India`, `Rajasthan`, `Taj Mahal`, `Varanasi`, `private tours`, `desert safaris`, `native expert guides`, aur international audience keywords (`USA`, `UK`, `Japan`, `Switzerland`, `France`, `Italy`).
2. **Home Page (`src/app/page.tsx`):**
   - **Title:** `Rajasthan Tour Packages & Desert Safari | Marudhar Tours India`
   - **OpenGraph Title:** `Discover the Real Rajasthan | Marudhar Tours India`
   - **Target Keywords:** `Rajasthan tour packages`, `desert safari`, `custom tour packages`, `heritage tours`, `hotel booking`, `cab rental`, `local travel partner`.
3. **About Page (`src/app/about/page.tsx`):**
   - **Title:** `About Us | Marudhar Tours India - Trusted Rajasthan Tour Operator Since 2012`
   - **Target Keywords:** `Trusted Rajasthan Tour Operator`, `Jaipur Destination Management Company (DMC)`, `tailor-made Rajasthan holidays`, `luxury India tours`, `Golden Triangle tours`, `Rajasthan Wildlife Tours`, `Rajasthan Desert Tours`, `Honeymoon Packages`, `Women-Friendly Tours`, `Luxury Car Rental with Driver`.
4. **Specialized Tour Pages:**
   - `/golden-triangle`: `Golden Triangle Luxury Tour - 6 Days Itinerary` (`Delhi`, `Agra`, `Jaipur`, `Taj Mahal sunrise`, `private transfers`).
   - `/taj-varanasi`: `Taj Mahal with Spiritual Varanasi Tour - 6 Days Itinerary` (`Taj Mahal Agra`, `spiritual city of Varanasi`, `Ganges`, `Ganga Aarti`).
   - `/taj-khajuraho-varanasi`: `Taj with Khajuraho & Varanasi Tour - 8 Days Itinerary` (`Taj Mahal`, `Khajuraho temples`, `Varanasi`, `Gatimaan Express`).
   - `/same-tour`: `Same Day Tours - Marudhar Tours India` (`same day tours`, `India's iconic cities`).
5. **Dynamic Package, Destination & Blog SEO (`generateMetadata`):**
   - Har dynamic package aur blog mein `seo_title` aur `seo_description` fields Google Sheets/Admin Panel se overwrite kiye ja sakte hain (for example mock data mein: `Royal Rajasthan Heritage Tour Package - 8 Days Custom Itinerary`, `Golden Triangle & Varanasi Tour Package - 10 Days India Itinerary`, `Thar Desert Jaisalmer & Bikaner Safari Tour - 6 Days`, `Jaisalmer & Thar Desert Luxury Travel Guide`, `Varanasi Ganga Aarti Experience Guide`).
   - **Canonical URLs:** Har page par `alternates: { canonical: "..." }` set hai taaki duplicate content SEO issue na aaye.
   - **OpenGraph & Twitter Cards:** `summary_large_image` aur OG metadata configured hain WhatsApp/Facebook/LinkedIn previews ke liye.

### B. JSON-LD Structured Data (`src/lib/seo.ts`) — Rich Snippets
Google ko structured business aur tour details samjhane ke liye 5 Schema.org generators bane hain:
1. **`getTravelAgencySchema()`** (`layout.tsx` mein har page par): `@type: "TravelAgency"`, brand name, logo, Jaipur coordinates (`26.9124, 75.7873`), opening hours (Mon–Sat `09:00–18:00`), aur social links. *(Note: `seo.ts` mein fallback phone `+91-98290-12345` aur address `MTI Plaza, Near Hawa Mahal` likha hai, jabki visible site `Header`/`Footer`/`Contact` mein `+91 95095 99502` aur `Talkatora Road` use hota hai — costing/audit mein isko align karna accha rahega.)*
2. **`getTripSchema(pkg)`** (`/packages/[slug]`, `/same-tour/[slug]`): `@type: "Trip"` with `Offer` (`USD` currency, availability `InStock`) aur day-wise `TouristAttraction` itinerary list.
3. **`getDestinationSchema(dest)`** (`/destinations/[slug]`): `@type: "TouristDestination"`.
4. **`getFAQPageSchema(faqs)`** (Package pages): `@type: "FAQPage"` with `Question` & `Answer`.
5. **`getBlogSchema(post)`** (`/blog/[slug]`): `@type: "BlogPosting"` with publisher logo aur publish date.

### C. `robots.txt` Kaise Kaam Karta Hai (`src/app/robots.ts`)
Next.js App Router mein `src/app/robots.ts` file dynamically `/robots.txt` endpoint generate karti hai:
- **`userAgent: "*"`** — Yeh rule Googlebot, Bingbot, Yandex, aur sabhi search engine crawlers par apply hota hai.
- **`allow: "/"`** — Puri public website (Home, Packages, Destinations, Same Tour, Golden Triangle, Blog, Gallery, About, Contact, Travel Guide) crawl aur index karne ki permission deta hai.
- **`disallow:` (Blocked Paths)** — Search engines ko in private/system paths ko index karne se rokta hai:
  1. `/admin/` — Admin panel login aur CMS dashboard Google search mein na aaye.
  2. `/wp-admin/` — Legacy/headless WordPress admin paths block karne ke liye.
  3. `/wp-includes/` — WordPress core system files block karne ke liye.
  4. `/api/` — Serverless backend endpoints (`/api/admin`, `/api/upload`) crawl na hon.
  5. `/preview/` — Kisi bhi draft/preview route ko index hone se rokne ke liye.
- **`sitemap: "${SITE_URL}/sitemap.xml"`** — Crawlers ko seedha `https://marudhartoursindia.com/sitemap.xml` ka path batata hai.
- **Kya Nahi Karta:** `robots.ts` kisi page ko password-protect nahi karta aur na hi AI scrapers (`GPTBot`, `CCBot`) ke liye alag rule lagata hai; yeh sirf search engine crawlers ko batata hai ki kaunse paths crawl karne hain aur kaunse ignore karne hain.

### D. `public/sitemap.xml` & `public/llms.txt`
1. **`public/sitemap.xml`:** Ismein currently **13 static URLs** listed hain (`/`, `/about`, `/contact`, `/custom-package`, `/packages`, `/destinations`, `/golden-triangle`, `/taj-varanasi`, `/taj-khajuraho-varanasi`, `/same-tour`, `/travel-guide`, `/blog`, `/gallery`).
   - *Technical Observation:* Dynamic detail pages (`/packages/[slug]`, `/same-tour/[slug]`, `/destinations/[slug]`, `/blog/[slug]`) abhi `sitemap.xml` mein automatically include nahi hote kyunki static XML file use ho rahi hai (instead of dynamic `src/app/sitemap.ts`).
2. **`public/llms.txt`:** AI assistants aur LLM crawlers (ChatGPT, Claude, Perplexity, Gemini etc.) ko site ka clean summary, key links, aur contact info (`+91 95095 99502`, `info@marudhartoursindia.com`, Jaipur) dene ke liye banaya gaya hai. *(Note: Ismein `/same-day-tours` aur `/destinations/rajasthan` links likhe hain, jabki actual app route `/same-tour` aur city-wise `/destinations/jaipur` etc. hain.)*

---

## 8. Sabhi Buttons, CTAs, Floating Widgets & APIs (Complete Inventory)

### A. Floating Action Buttons (`src/components/layout/FloatingButtons.tsx` — Har Page par Bottom-Right Fixed)
1. **LINE Messenger Button (`#06C755` Green Circle):**
   - URL: `https://line.me/ti/p/~japani_tour_guide` (Japanese/international travelers ke liye direct LINE chat).
2. **WhatsApp Button (`#25D366` Green Circle):**
   - URL: `https://wa.me/${whatsappNumber}` (Default: `https://wa.me/919509599502`, new tab mein open hota hai).
3. **Tawk.to Live Chat Toggle Button (`#03A9F4` Blue / `#EF4444` Red when open):**
   - `Tawk.to` external script (`https://embed.tawk.to/64a40d5a94cf5d49dc61756e/1h4gd8bfh`) load karta hai. Default widget hide rehta hai (`Tawk_API.hideWidget()`), aur custom floating button click karne par `Tawk_API.maximize()` / `Tawk_API.minimize()` trigger hota hai.

### B. Header Navigation & Language Switcher (`src/components/layout/Header.tsx`)
- **Top Utility Bar:**
  - Phone display (`+91 95095 99502`)
  - `mailto:info@marudhartoursindia.com` link
  - **32-Language Google Translate Switcher:** Searchable dropdown (`English`, `Hindi`, `Japanese`, `Spanish`, `French`, `German`, `Italian`, `Russian`, `Chinese`, `Arabic`, +22 more). Language select karne par `googtrans=/en/<langCode>` cookie set hoti hai aur hidden `.goog-te-combo` Google Translate widget trigger hokar poori website translate kar deta hai.
- **Main Navbar:** Brand Logo (`/`), `Home`, `Destinations`, `Tour Packages` dropdown (`Packages`, `Same Day Tour`, `Golden Triangle`, `Taj with Varanasi`, `Taj with Khajuraho & Varanasi`, `Customised Tour`, `Travel Guide`), `Gallery`, `About`, `Contact`, aur Mobile Hamburger drawer.

### C. Page-Level CTAs & Interactive Buttons
- **Home Page (`HomeClient.tsx`):**
  - Hero CTA: `"Explore Now"` → `/packages`
  - Hero Search Capsule: Location input + Destination select + Duration select + `"Search"` button → `/packages?search=...&destination=...&duration=...`
  - 6 Category Quick Icons (`City Tour`, `Adventure`, `Heritage`, `Best Seller`, `Customised`, `Day Tours`)
  - Destination Circular Grid links → `/destinations/[slug]`
  - `"Explore More packages"` button → `/packages`
  - Package Card CTAs (`PackageCard.tsx`): `"Details"` → package detail page, `"Enquire"` → package detail page `#booking-form`
  - `"How It Works"` Mobile Left/Right scroll buttons
  - Testimonials Left/Right slider buttons
  - FAQ Accordion expand/collapse buttons
- **Packages & Travel Guide Pages:**
  - Filter Reset button, Sort dropdown, `"Customize Your Tour"` fallback CTA (`/custom-package`), aur **"Download PDF"** button (jsPDF se `Rajasthan_Travel_Guide.pdf` generate & download hota hai).
- **Package Detail / Signature Tour Pages:**
  - Sticky **"Book This Journey Now"** anchor button (`#booking-form`)
  - Gallery thumbnail switch buttons
  - Itinerary & FAQ Accordion toggles
- **Gallery Page (`GalleryClient.tsx`):**
  - Category filter pills (`All`, `Destinations`, `Tours`, `Transport`, `Hotels`)
  - Image click → Fullscreen Lightbox + Close / Prev / Next buttons
- **Footer (`Footer.tsx`):**
  - `"Create Custom Trip"` CTA button → `/custom-package`
  - Instagram & Facebook social buttons
  - Quick menu links (`/destinations`, `/packages`, `/custom-package`, `/gallery`, `/about`, `/contact`)
  - `tel:+919509599502` & `mailto:` links (`info@marudhartoursindia.com` aur `sonusingh1985@gmail.com`)
  - *(Note: Footer mein `Privacy Policy` aur `Terms of Service` links abhi `#` par point kar rahe hain.)*
- **Network Status Banner (`NetworkStatus.tsx`):**
  - Internet disconnect hone par automatic `"Connection Lost"` banner aur reconnect hone par `"Connection Restored"` banner top-center mein dikhta hai.

### D. External APIs & Third-Party Integrations Summary
| Integration | Type | Purpose |
| :--- | :--- | :--- |
| **Google Sheets Apps Script API** | Custom REST Web App | Live database read/write (6 tables) |
| **Vercel Blob API (`@vercel/blob`)** | Cloud Object Storage | Admin image uploads & CDN serving |
| **Formspree API** | Serverless Form Backend | Email notifications for Contact, Package Inquiry & Custom Package forms |
| **Tawk.to Embed API** | Live Chat Widget | Real-time visitor chat support |
| **Google Translate Element** | Client Script API | 32-language live website translation |
| **Google Maps Embed** | Iframe API | Interactive Jaipur office map on `/contact` |
| **WhatsApp (`wa.me`) & LINE (`line.me`)** | Deep Links | Instant direct messaging |
| **WordPress REST API** | Optional Headless CMS | Secondary backend support (`headless-travel-cms.php`) |

---

## 9. Forms & Contact Page Kaise Kaam Karte Hain (Step-by-Step)

Website par total **3 Lead Generation Forms** hain aur teeno **Formspree** (`process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT`) par `POST` JSON request bhejte hain:

### 1. Contact Page (`/contact`) & `ContactForm.tsx`
- **Page Layout (`src/app/contact/page.tsx`):**
  1. **Top Section:** Full-width Google Maps `<iframe>` showing Marudhar Tours India office location.
  2. **Left Column (2/3 width):** `ContactForm` component.
  3. **Right Column (1/3 width):**
     - **Office Details Card:** Dynamic `getSiteSettings()` se address (`P No2, Kamal Gatta Colony, Talkatora Road, Jaipur, Rajasthan — 302002`), `tel:` phone link, `mailto:` links (`info@marudhartoursindia.com` & `sonusingh1985@gmail.com`), aur Working Hours (`Mon – Sat: 9:00 AM – 7:00 PM IST`).
     - **Instant Chat Card:** `"Message On WhatsApp"` button (`https://wa.me/919509599502`).
- **Contact Form Working (`src/components/contact/ContactForm.tsx`):**
  1. **Validation (Zod Schema):**
     - `fullName`: minimum 2 characters
     - `email`: valid email format
     - `phone`: minimum 6 characters
     - `destination`: required dropdown (`Rajasthan`, `Ranakpur`, `Varanasi`, `Agra`, `Delhi`, `Other`)
     - `message`: minimum 10 characters
  2. **Submission:** Submit button (`"Dispatch Inquiry"`) dabane par `fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(data) })` chalta hai.
  3. **Response State:** Success hone par `"Message Dispatched"` confirmation screen dikhti hai aur form reset hota hai (`"Send Another Message"` option ke saath). Failure par error alert aata hai.

### 2. Package Booking Inquiry Form (`src/components/package/InquiryForm.tsx`)
- **Kahan Laga Hai:** `/packages/[slug]`, `/same-tour/[slug]`, `/golden-triangle`, `/taj-varanasi`, aur `/taj-khajuraho-varanasi` ke sticky right sidebar mein (`id="booking-form"`).
- **Fields & Validation (Zod):** `fullName`, `email`, `phone`, `travelDate` (date picker), `guests` (number `1` to `20`, default `2`), aur `message` (minimum 10 chars).
- **Working:** Form submit hone par data ke saath automatically **`packageName`** prop bhi payload mein attach hokar Formspree par jaata hai, jisse admin ko pata chalta hai ki user ne kis specific tour package ke liye inquiry bheji hai.

### 3. Custom Package Planner Form (`src/app/custom-package/page.tsx`)
- **Step 1 — City Selector:** 11 toggle buttons (`Jaipur`, `Jodhpur`, `Udaipur`, `Jaisalmer`, `Bikaner`, `Delhi (NCR)`, `Agra`, `Khajuraho`, `Varanasi`, `Golden Triangle`, `Outside Rajasthan / Other India Spots`). `"Other"` select karne par ek extra text input open hota hai (`otherCityText`).
- **Step 2 — Trip Preferences:**
  - Duration range slider (`3` to `21` days, default `7`)
  - Guests counter (`-` / `+` buttons, minimum `1`, default `2`)
  - Hotel Type (`3 Star Hotel`, `5 Star Hotel`, `Heritage Hotel`)
  - Guide on demand (`No` / `Yes`)
- **Step 3 — Contact & Start Date:** `fullName *`, `email *`, `phone *`, `travelDate *`, aur optional `notes`.
- **Submission:** Client-side required check ke baad JSON payload Formspree endpoint par `POST` hota hai aur success screen par user ke poore selected trip summary ke saath confirmation dikhta hai.

---

## 10. Website Costing Kaise Nikalegi? (Complete Costing Framework)

Website ki costing nikalne ke liye isko **2 Parts** mein calculate kiya jaata hai:
1. **One-Time Development & Engineering Cost** (kitne modules, pages, aur integrations banaye gaye hain)
2. **Recurring Monthly / Annual Infrastructure Cost** (hosting, database, storage, forms, domain, chat)

### Part A: Development Costing Breakdown (Module-by-Module Effort Units)

Aap apna **Per-Hour Rate** (ya **Per-Module Fixed Price**) neeche diye gaye har module par multiply karke exact project quote / valuation nikal sakte hain:

| # | Work Module | Scope Included in This Project | Complexity | Suggested Weight / Hours Range (Estimate) |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **UI/UX & Design System** | Responsive Tailwind v4 theme, 5 Google Fonts, custom colors, Header + Mobile Drawer, Footer, Breadcrumbs, Loading screen, NetworkStatus banner | Medium | 12 – 18 hrs |
| **2** | **Core Public Pages (14 Routes)** | Home (`HomeClient`), Packages Catalog + Filters, Package Detail, Same-Day Tours + Detail, Destinations + Detail, 3 Signature Tour Landing Pages, About, Gallery + Lightbox, Blog + Detail | High | 30 – 45 hrs |
| **3** | **3 Interactive Forms & Validation** | Contact Page + Google Map, Package Sticky `InquiryForm`, Custom Package Multi-step Planner (`Zod` + `React Hook Form` + Formspree API) | Medium | 8 – 12 hrs |
| **4** | **Client-Side PDF Generator** | `jsPDF` integration on `/travel-guide` & `/packages` generating styled multi-page `Rajasthan_Travel_Guide.pdf` | Low–Medium | 4 – 6 hrs |
| **5** | **Multi-Language & Support Widgets** | 32-language searchable Google Translate switcher + LINE + WhatsApp + custom-controlled Tawk.to Live Chat widget | Medium | 6 – 8 hrs |
| **6** | **Google Sheets Serverless Backend** | `google-sheet-db.js` Apps Script (6 table schemas, auto-ID, CRUD `doGet`/`doPost`, token auth) + `/api/admin` CORS proxy + 3-tier fallback API layer (`api.ts`) | High | 14 – 20 hrs |
| **7** | **Custom Admin Panel + Cloud Upload** | `/admin` dashboard (Login gate, 5 CRUD tabs, JSON editors for itinerary/FAQ, `/api/upload` Vercel Blob integration with auto-save) | High | 16 – 24 hrs |
| **8** | **Optional WordPress Plugin** | `headless-travel-cms.php` (5 CPTs, WP Admin metaboxes, REST fields) | Medium | 6 – 8 hrs |
| **9** | **Technical SEO & Security** | Dynamic metadata, 5 JSON-LD schemas (`seo.ts`), `robots.ts`, `sitemap.xml`, `llms.txt`, GSC verification, 7 security headers, 301/308 redirects, AVIF/WebP config | Medium | 6 – 10 hrs |
| **10** | **Vercel CI/CD & Production Setup** | GitHub repo linking, Vercel project setup, env variables, domain & blob store configuration, performance & cross-browser testing | Low–Medium | 4 – 6 hrs |
| **Total** | **Complete End-to-End Build** | **Full Production System** | **Full-Stack** | **~106 – 157 Hours** |

**Costing Formula:**
> **Total Development Cost = (Total Hours × Your Hourly Rate) + Testing/Buffer (10–15%)**
> *(Agar aap fixed-package pricing karte hain, to aap in 10 modules ko Base Website + Dynamic Catalog + Admin CMS + SEO + Custom Integrations ke slabs mein baant kar quote bana sakte hain.)*

---

### Part B: Monthly / Yearly Running Infrastructure Cost (Operational Cost)

Is architecture ka sabse bada fayda yeh hai ki ismein **paid VPS ya paid SQL Database server nahi lagta**. Current stack ki running cost tiers:

| Service | Usage in This Website | Free Tier Limit (Approx.) | Paid Upgrade Kab Padega? |
| :--- | :--- | :--- | :--- |
| **Vercel Hosting** | Next.js App, Serverless `/api/*`, Edge CDN | Hobby Plan: ₹0 / \$0 (non-commercial) / Pro Plan: **\$20/month per seat** (commercial team usage ke liye recommended) | Commercial client project ya high bandwidth/team collaboration par Vercel Pro (\$20/mo) |
| **Vercel Blob Storage** | Admin image uploads (`/api/upload`) | Hobby/Included small quota | Storage/bandwidth limit cross hone par pay-as-you-go |
| **Google Sheets + Apps Script** | Primary CMS Database (`google-sheet-db.js`) | **Free** (Google Workspace/Gmail account quotas ke andar) | Bahut high daily API traffic (10,000+ hits/day) par real DB (Supabase/PostgreSQL) suggest hoga |
| **Formspree** | 3 Inquiry / Contact Forms | Free plan: **50 submissions/month** | Agar monthly inquiries 50 se zyada aati hain, to paid plan (~**\$10+/month**) lena hoga |
| **Tawk.to Live Chat** | Floating live chat widget | **100% Free** (unlimited agents/chats) | Optional paid add-on sirf branding ("Powered by tawk.to") hatane ke liye |
| **Google Translate Widget** | 32-language switcher | **Free** | N/A |
| **Domain (`marudhartoursindia.com`)** | Custom domain renewal | Paid annually (~₹800 – ₹1,500 / year) | Yearly renewal |

---

## 11. Technical Audit Notes (Costing & Future Maintenance Ke Liye Zaroori Points)

Agar aap client ko handover ya upgrade quote de rahe hain, to codebase mein yeh 5 chhoti improvements identify hui hain jo future Phase-2 / Maintenance scope mein add ki ja sakti hain:
1. **Admin Security Hardening:** `/admin` login aur `SECRET_TOKEN` ko client-side se hata kar server-side session authentication (HTTP-only cookie + environment secret) par shift karna.
2. **Dynamic XML Sitemap (`src/app/sitemap.ts`):** Abhi `public/sitemap.xml` static hai (13 URLs); dynamic `sitemap.ts` lagane se har naya package, destination, aur blog post automatically Google sitemap mein add hoga.
3. **`llms.txt` & Footer Links Cleanup:** `llms.txt` mein `/same-day-tours` aur `/destinations/rajasthan` ko live routes (`/same-tour`, `/destinations/jaipur`) se match karna; Footer ke `Privacy Policy` aur `Terms of Service` `#` links ke liye actual pages banana.
4. **Admin Blogs Tab Enablement:** `admin/page.tsx` mein `blogs` tab button enable karna (schema aur modal logic pehle se ready hai).
5. **Contact Schema Alignment:** `src/lib/seo.ts` ke `getTravelAgencySchema()` mein hardcoded `+91-98290-12345` aur `MTI Plaza` ko live address/phone (`+91 95095 99502`, `Talkatora Road`) ke saath sync karna, aur Yandex/Bing verification codes update karna.
