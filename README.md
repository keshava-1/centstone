# Centstone Staffing Website — Concept Redesign

A frontend-only concept redesign of the Centstone staffing website (`centstone.com`) built for a new-hire assignment. Every page includes `noindex, nofollow` and the footer clearly displays **"Concept redesign, not the official site."**

## Technologies
- **React 19** + **React Router 7**
- **Vite 6** (with `@` and `@data` aliases and `server.fs.allow`)
- **Tailwind CSS 4** (`@tailwindcss/vite`)
- **Lucide React** icons
- **Inter** font (Google Fonts)
- **Google Apps Script + Google Sheets & Drive** (serverless form handling with honeypot & base64 resume uploads)

## Design System
- **Palette:** Deep navy (`#091322`, `#0e1d34`), crisp white (`#ffffff`), and Centstone logo crimson red (`#c4161c` accent, `#9e1116` hover, `#fdf1f1` light tint)
- **Brand logo:** `frontend/src/assets/centstone-logo.png`
- **Typography:** Inter, mobile-first layout, sticky navigation header, accessible labels, keyboard focus rings, and good colour contrast

## Folder Structure
```text
centstone/
├── backend/
│   ├── data/
│   │   ├── jobs.json          # 12 sample job listings (database-style records)
│   │   └── careers.json       # 3 sample internal Centstone openings
│   └── README.md              # Documents backend JSON files & fields
├── frontend/
│   ├── public/
│   │   └── _redirects         # SPA fallback rule for Netlify
│   ├── src/
│   │   ├── assets/            # Centstone logo
│   │   ├── components/
│   │   │   ├── forms/         # EmployerEnquiryForm, JobApplicationForm, CareersApplicationForm, ContactForm
│   │   │   ├── Header.jsx     # Sticky header + mobile menu
│   │   │   ├── Footer.jsx     # Full footer + offices + concept label
│   │   │   ├── JobCard.jsx
│   │   │   ├── Logo.jsx
│   │   │   ├── PageHeader.jsx
│   │   │   ├── IndustryIcon.jsx
│   │   │   ├── ScrollToTop.jsx
│   │   │   └── Seo.jsx        # Unique per-page title, description & noindex
│   │   ├── data/              # Static UI/page content (company, services, industries, offices)
│   │   ├── layouts/
│   │   │   └── SiteLayout.jsx
│   │   ├── pages/             # All routes including 404, Privacy, Terms
│   │   ├── utils/
│   │   │   └── formHelpers.js # Validation & Google Apps Script submission helpers
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html             # Inter font, meta description & root mount
│   ├── package.json
│   └── vite.config.js         # server.fs.allow + @data alias -> ../backend/data
├── netlify.toml               # base "frontend", build "npm run build", publish "dist"
└── README.md
```

## Local Setup
Requires Node.js 18+ (20+ recommended).

```bash
cd frontend
npm install
npm run dev
```

To create a production build and preview it locally:

```bash
cd frontend
npm run build
npm run preview
```

## Environment Keys
Copy `frontend/.env.example` to `frontend/.env` and set:
- `VITE_SHEETS_URL` — Deployed Google Apps Script Web App URL (`apps-script/Code.gs`) used to store form submissions in Google Sheets and uploaded resumes in Google Drive.

## Connected Services
- **Google Apps Script (Google Sheets & Google Drive):** Five forms post JSON (`{ form, fields, file }`) to `VITE_SHEETS_URL`:
  1. `employer-enquiry` → `Employer Enquiries` tab
  2. `talent-pool` → `Talent Pool` tab (PDF/DOCX resume max 5 MB)
  3. `job-application` → `Job Applications` tab (PDF/DOCX resume max 5 MB)
  4. `careers-application` → `Careers` tab (PDF/DOCX resume max 5 MB)
  5. `contact` → `Contact Messages` tab
- **OpenStreetMap embed** on `/contact` showing the Hazlet, NJ headquarters.

## Deployment Steps (Netlify)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, choose **Add new site → Import an existing project** and select the repo.
3. Netlify automatically reads `netlify.toml`:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Deploy the site.
5. Add `VITE_SHEETS_URL` in **Site configuration → Environment variables** so form submissions go to Google Sheets and Google Drive.
6. Test refreshing a nested route (e.g., `/industries/healthcare` or `/jobs/sample-registered-nurse-hazlet`) to confirm `public/_redirects` works.

## Limitations
- **Concept redesign only:** Not the official Centstone site; all job listings and internal career openings are clearly labeled `"Sample"`.
- **No backend or database:** Updating jobs or openings requires editing `/backend/data/*.json` and redeploying.
- **Form submissions:** Live form submissions and resume uploads require `VITE_SHEETS_URL` to be set to a deployed Google Apps Script Web App URL.
- **Sample legal pages:** Privacy and Terms pages contain plain-language sample text marked `"Sample, not legal advice."`
