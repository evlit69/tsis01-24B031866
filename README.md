# MyPage

MyPage is a public, multilingual personal portfolio website. It presents one owner's introduction, education, subjects, projects, activities, plans, contact links, and privacy information. Its intended audience includes prospective employers, developers, university staff, students, and other visitors interested in the owner's background and work.

## Features

- Four public pages: About Me, Education, Experience, and Plans.
- Eight content sections, grouped across those pages, with Privacy available in the shared footer.
- Kazakh, English, and Russian versions, with language-prefixed URLs and language controls.
- Localized page titles and document language (`<html lang>`).
- Static JSON content, including localized interface text, profile content, links, and image alternatives.
- About page with an introduction, interest cards, and contact links.
- Education timeline and subjects; project cards and activity entries; plans entries.
- Loading, error, and retry states when a content file cannot be loaded.
- Responsive SCSS layouts, keyboard focus styles, and semantic page sections.

The application does not use a backend, REST API, database, authentication, or CMS. The content service requests JSON files from the static site root using Angular `HttpClient`; these requests do not call a backend API.

## Technology Stack

| Area | Technology |
| --- | --- |
| Frontend framework | Angular 22.3 |
| Language | TypeScript 6 |
| Routing | Angular Router |
| HTTP and async utilities | Angular `HttpClient`, RxJS |
| Styling | SCSS |
| Content and translations | Static JSON files |
| Build tooling | Angular CLI and `@angular/build` |
| Unit testing | Angular unit-test builder with Vitest and jsdom |

No additional UI, animation, or charting library is configured.

## Project Structure

```text
.
├── README.md
├── AGENTS.md
├── LICENSES.md
├── ai/                              # AI interaction records and screenshots
├── submission.json                 # Submission metadata
├── submission/
│   ├── 01_Report.pdf
│   ├── 02_Source.pdf
│   ├── 03_AI_Evidence.pdf
│   ├── 04_Demo.txt
│   └── 05_presentation.pptx
├── docs/
│   ├── 01_requirements.md
│   ├── 02_content_privacy.md
│   ├── 03_design.md
│   ├── 04_testing.md
│   ├── 05_ai_review.md
│   ├── 06_deployment.md
│   ├── 07_reflection.md
│   ├── 08_checkpoints.md
│   ├── requirements.csv
│   ├── tests.csv
│   ├── diagrams/
│   │   ├── export/
│   │   ├── sources/
│   │   └── wireframes/
│   └── evidence/
│       ├── deployment-evidence/
│       ├── exchange-evidence/
│       ├── review-fix-evidence/
│       └── test-evidence/
└── src/
    └── frontend/
        ├── angular.json
        ├── package.json
        ├── public/
        │   ├── content/             # en.json, kk.json, ru.json
        │   └── assets/              # Profile, interests, project, and social images
        └── src/
            ├── index.html
            ├── styles.scss
            └── app/
                ├── app.ts, app.html, app.scss
                ├── app.routes.ts, app.config.ts
                ├── core/
                │   ├── i18n/        # Fallback UI strings
                │   ├── models/      # Language, page, and content types
                │   └── services/    # Content loading and language routing
                ├── pages/           # About, Education, Experience, Plans
                └── shared/          # Header, section navigation, footer
```

`src/frontend/public/` is copied into the built application as static assets. The root repository does not contain a package manifest; run frontend commands from `src/frontend/`.

## Getting Started

### Prerequisites

- Node.js `^22.22.3`, `^24.15.0`, or `>=26.0.0`, as required by the installed Angular CLI/build tooling.
- npm. The frontend declares `npm@11.19.0` as its package manager.

### Install dependencies

```bash
cd src/frontend
npm ci
```

## Running the Application

From `src/frontend/`, start the Angular development server:

```bash
npm start
```

The Angular CLI serves the app at `http://localhost:4200/`. The root route redirects to `/en/about`.

Run the configured unit-test target with:

```bash
npm test
```

Run the localization and content consistency checks with:

```bash
npm run test:content
```

The supported routes are:

| Page | English | Kazakh | Russian |
| --- | --- | --- | --- |
| About Me | `/en/about` | `/kk/about` | `/ru/about` |
| Education | `/en/education` | `/kk/education` | `/ru/education` |
| Experience | `/en/experience` | `/kk/experience` | `/ru/experience` |
| Plans | `/en/plans` | `/kk/plans` | `/ru/plans` |

Unknown routes and unsupported language prefixes redirect to `/en/about`.

## Building the Project

From `src/frontend/`, create the production build:

```bash
npm run build
```

The default build configuration is production, with optimization, output hashing, and bundle-size budgets defined in `angular.json`.

## Architecture and Implementation

The application is bootstrapped as a standalone Angular app in `src/main.ts`. `App` provides the shared shell: the site header, four-page navigation, routed page content, and footer. Each page component renders its assigned sections from the loaded content rather than defining profile copy in the template.

`app.routes.ts` declares the supported language/page combinations, the root redirect, and a wildcard redirect. `LanguageService` derives the active language and page from router navigation, updates `<html lang>`, and preserves the current page when a visitor switches languages.

`ContentService` loads `/content/{language}.json` through Angular `HttpClient` and exposes loading, loaded, and error states. Page components provide retry controls when a content file fails to load. `angular.json` copies the contents of `public/` so those JSON files and images are served as static assets.

Each page follows the existing content grouping:

- **About Me:** introduction, interests, and contact links.
- **Education:** education timeline and subjects.
- **Experience:** projects and activities.
- **Plans:** future plans.
- **Footer:** privacy information on every page.

The layout and page styles are SCSS in the app, shared components, and page files. Current responsive breakpoints are defined in SCSS (480px, 600px, and 1000px, depending on the component). The content model and JSON include image alternative text and typed structures for education, interests, projects, and links.

## Internationalization

The application supports English (`en`), Kazakh (`kk`), and Russian (`ru`). Each language has a corresponding file in `src/frontend/public/content/`: `en.json`, `kk.json`, and `ru.json`. The files share the same structure, with `ui` labels and localized content grouped under `pages` and `privacy`.

The language prefix in the URL determines the selected locale. Language buttons navigate to the same page in the chosen language; the app updates the document language and localized page title after navigation. The URL prefix is the source of truth for language selection, keeping direct links and the displayed locale aligned.

## Deployment

The project uses a public repository and deployed as a public website.  
Deployment URL: https://evlit69.site.je/en/  
HTTPS is required for the deployed website.  

## Future Improvements

The requirements and design documentation identify these as areas for future work; they are not deployment or test results:

- Configure and verify HTTPS hosting.
- Test the supported languages, direct routes, browsers, and viewport sizes, including 375px width.
- Continue accessibility, SEO, and image-performance reviews.
- Add visual enhancements only where they improve the current experience.

## Documentation Notes

Project requirements, content privacy guidance, design documentation, testing records, review notes, diagrams, and evidence are maintained in `docs/`. AI interaction records and screenshots are kept in `ai/`. The Angular source and configuration document the implementation described above.
