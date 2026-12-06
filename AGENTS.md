# AGENTS.md

## Project
Personal website of a student: intro, education, subjects, activities, projects,
plans, contacts, and privacy. The website is a frontend-only Angular application.
All website content and translations are stored in static JSON files and loaded
by the Angular application. No backend, database, or REST API is used.

The website supports three languages: Kazakh (kk), Russian (ru), and English (en).
Each language has its own URL prefix. The language is determined by the URL.

The project uses a public repository and deployed as a public website.  
Deployment URL: https://evlit69.site.je   
HTTPS is required for the deployed website.  

## Scope
In scope:   
- One public personal portfolio website.
- Four localized routes/pages: About, Education, Experience, and Plans.
- Eight content sections: intro, education, subjects, activities, projects, plans, contacts, privacy.
- Three-language user interface (kk, ru, en).
- JSON-based content storage

Out of scope:
- Registration and authentication.
- Multiple user profiles.
- Comments and reviews.
- Payments and subscriptions.
- Database.  
Source of truth for requirements: docs/requirements.csv (IDs FR-xx, NFR-xx, US-xx, AC-xx).

## Tech stack
Frontend: Angular + TypeScript
Data storage: Static JSON files
Styling: SCSS
Routing: Angular Router
Internationalization: JSON-based translations for Kazakh (kk), Russian (ru), and English (en).

## Repository layout
- README.md, AGENTS.md, LICENSES.md : project overview, agent instructions, and license inventory
- ai/ : AI interaction records and related screenshots
- src/frontend/ : Angular application, configuration, static JSON content, and assets
- docs/ : requirements, privacy, design, testing, deployment, reflection, and checkpoint documentation; diagrams/ and evidence/
- submission/ and submission.json : project submission files and metadata
Follow the existing Angular project structure.  
Do not introduce additional top-level directories without approval.  
File and folder names are case-sensitive.  

## Mandatory site markers (checked by an automated browser script)
The public profile page MUST have:
- \<meta charset="utf-8">, viewport meta tag, meaningful \<title> (translated)
- Language buttons: data-testid="lang-kk", "lang-ru", "lang-en".
  If they are inside a mobile menu, the menu toggle button has data-testid="menu".
- Switching language changes visible text AND <html lang> to kk, ru or en.
- Each section MUST have its corresponding data-section attribute:
- The public website MUST provide all eight content sections across its four localized routes.
  intro, education, subjects, activities, projects, plans, contact, privacy.
- Every <img> has a meaningful alt attribute (translated when relevant).
- No horizontal scrolling at 375 px width.
- All assets (fonts, icons, scripts, images, links) use https:// or relative paths.
  No http:// resources, no broken links, no missing files.  
Example:  
\<button data-testid="lang-ru">RU</button>  
\<section data-section="education">...\</section>

## Code conventions
- UI strings come from the localized JSON files in
  src/frontend/public/content/{kk,en,ru}.json and
  src/frontend/src/app/core/i18n/fallback-ui.json. Add kk, ru, en keys together,
  including errors, labels, aria text and alt text.
- Content strings come from static JSON files per language;
- The selected language is determined by the URL prefix (/kk/, /ru/, /en/) and applies on every page.
- Language switching preserves the current page whenever possible.
  never hard-code content in components.
- Show loading, error, and retry states if static JSON content
  cannot be loaded.
- Semantic HTML, mobile-first CSS, keyboard accessible, sufficient contrast.
- Small functions, meaningful names, comments only where the reason is not obvious.
- Keep UI and content responsibilities separate.

## Security rules

- Render untrusted text with Angular interpolation only. No innerHTML, no bypassSecurityTrust* without reviewed justification.
- No passwords, keys, tokens or credentials in code, fixtures, logs or history.

## Public repository rules
The repository and its history are public. NEVER commit: passwords, API keys,
tokens, test logins, hosting or database credentials, real .env files, phone numbers,
home address, grades, documents, private photos.
Use .env.example with placeholders. No seed scripts containing logins or passwords.
Every reused photo, icon, font or library goes into LICENSES.md (source, owner, license).
Never invent licensing information. If a secret was committed: stop and tell the human
(history cleanup is the human's decision). Otherwise do not rewrite history.

## AI workflow rules
- Propose a plan first; wait for approval on large changes. One task = one small change.
- Inspect existing code before changing it; touch only files relevant to the task.
- Do not invent facts, URLs, library names, commands or results; ask when unsure.
- Do not rename existing requirement IDs.
- Do not create or move the v1.0 tag.

## Git rules
Small focused commits: feat:, fix:, test:, docs:. Regular commits, no giant final commit.

## Acceptance criteria (summary; full list in docs/requirements.csv)
- Language buttons on every main page; switching changes text and <html lang>.
- All 8 data-section blocks present without login.
- Every image has alt; no horizontal scroll at 375 px.
- No http:// assets, no broken links; all routes open directly.
- Content comes from per-language static JSON files. The page shows loading,
  error, and retry states when a content file cannot be loaded.

## Testing rules
- Follow docs/requirements.csv.
- Check docs/tests.csv before modifying existing functionality.
- Add or update tests when implementing features or fixing bugs.
- Do not remove or weaken tests to make them pass.
- Run relevant tests after changes.
- Report actual test results. Never claim tests passed if they were not executed.
