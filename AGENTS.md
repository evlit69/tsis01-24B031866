# AGENTS.md

## Project
Web application for creating, customizing and publicly sharing a personal
"business card" page. Users register, log in, edit their page and share a
public link /u/{username}. Data is stored in a database.  
Languages: Kazakh (kk), Russian (ru), English (en).


## Scope
In scope: registration, login/logout, profile page with sections, editing,
public page, share button, 3-language UI.  

Out of scope: comments, payments, custom domains, email verification,
password/email/username change, password reset, social login.
Do not implement anything from the out-of-scope list, even if suggested.
Source of truth for requirements: docs/requirements.csv (IDs FR-xx, NFR-xx, US-xx, AC-xx).

## Tech stack
Frontend: Angular + TypeScript  
Backend: Django REST Framework + Python  
Database: Render + PostgreSQL  
API: REST + JSON  

## Repository layout
- src/ : website files exactly as uploaded to htdocs (no secrets)
- docs/ : documentation, requirements.csv, tests.csv, diagrams/, evidence/
- ai/ : exchange-NN.md logs
- submission/ : final deliverables (do not edit unless asked)
File and folder names are case-sensitive. Use the exact names above.

## Allowed commands

## Mandatory site markers (checked by an automated browser script)
Every main page (home, login, register, public page, dashboard) MUST have:
- <meta charset="utf-8">, viewport meta tag, meaningful <title> (translated)
- Language buttons: data-testid="lang-kk", "lang-ru", "lang-en".
  If they are inside a mobile menu, the menu toggle button has data-testid="menu".
- Switching language changes visible text AND <html lang> to kk, ru or en.
- All 8 content blocks exist somewhere on the site as data-section="..."
  with values: intro, education, subjects, activities, projects, plans, contact, privacy.
- Every <img> has a meaningful alt attribute (translated when relevant).
- No horizontal scrolling at 375 px width.
- All assets (fonts, icons, scripts, images, links) use https:// or relative paths.
  No http:// resources, no broken links, no missing files.
Example:
<button data-testid="lang-ru">RU</button>
<section data-section="education">...</section>





