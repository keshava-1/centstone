# Centstone Backend Data (`/backend/data`)

This directory contains **only database-style records**—data that would normally live in a backend database or API and change over time. There is **no live server, API, or database** in this project; the React frontend imports these JSON files directly at build time via the Vite `@data` alias (`../backend/data`).

Static site content (page copy, services overview, industry descriptions, and office addresses) lives inside `/frontend/src/data/`.

## Files & Fields

### `jobs.json`
Array of **12 sample job listings** spanning all 9 industries, rendered on `/`, `/jobs`, `/jobs/:id`, and filtered by industry on `/industries/:slug`.

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | URL slug used for `/jobs/:id`. |
| `title` | string | Job title. |
| `industry` | string | Industry display name. |
| `industrySlug` | string | Matches `slug` in `/frontend/src/data/industries.json`. |
| `location` | string | City/state, country, or `Remote (US)`. |
| `type` | string | Hiring model (`Contract`, `Contract-to-Direct`, or `Direct`). |
| `experience` | string | Experience range string. |
| `postedDate` | string | ISO date (`YYYY-MM-DD`). |
| `sample` | boolean | Always `true` — surfaces the `"Sample"` badge in the UI. |
| `summary` | string | Short card summary. |
| `description` | string | Full overview shown on the job detail page. |
| `responsibilities` | string[] | Role responsibilities list. |
| `requirements` | string[] | Role requirements list. |

### `careers.json`
Array of **3 sample internal openings** at Centstone (`Recruiter`, `Account Manager`, `Sourcing Specialist`), rendered on `/careers`.

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Unique identifier for the opening. |
| `title` | string | Role title. |
| `department` | string | Internal team/department. |
| `location` | string | Work location or hybrid/remote label. |
| `type` | string | Employment type (`Full-time`). |
| `sample` | boolean | Always `true` — surfaces the `"Sample"` badge in the UI. |
| `summary` | string | Short role summary. |
| `responsibilities` | string[] | Key responsibilities list. |
| `requirements` | string[] | Key requirements list. |

### `clients.json`
Array of **18 client organizations** listed on `centstone.com`, rendered on `/our-clients` and summarized in the client strip on `/`.

| Field | Type | Description |
| --- | --- | --- |
| `name` | string | Organization name. |
| `category` | string | One of `"Government and education"`, `"Healthcare"`, or `"Business and technology"`. |
| `logo` | string (optional) | Optional path or URL to an official logo image; when omitted, the UI renders a custom SVG badge from `ClientLogo.jsx`. |

### `stats.json`
Array of **4 headline metrics** rendered in the "Facts & Figures" section on `/`.

| Field | Type | Description |
| --- | --- | --- |
| `value` | number | Numeric target value for the count-up animation. |
| `suffix` | string | Trailing symbol displayed after the number (e.g. `"+"`). |
| `label` | string | Metric label shown beneath the number. |

### `chatbot.json`
Array of **18 FAQ entries** used by the static frontend FAQ chatbot (`Chatbot.jsx`).

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Unique identifier for the FAQ entry. |
| `category` | string | Group name (`Company`, `Services`, `Job seekers`, `Employers`, or `Contact`). |
| `question` | string | Display question shown as a quick-select chip and in related questions. |
| `keywords` | string[] | Lowercase keywords and phrases used for whole-word matching. |
| `answer` | string | Concise answer displayed in the chat thread. |
| `link` | string | Internal route path for the related-page button. |

## How the Frontend Uses These Files

```js
import jobs from '@data/jobs.json';
import careerOpenings from '@data/careers.json';
import clients from '@data/clients.json';
import stats from '@data/stats.json';
import chatbotFaqs from '@data/chatbot.json';
```

To add, edit, or remove records, update the JSON files here and run `npm run build` inside `/frontend`.
