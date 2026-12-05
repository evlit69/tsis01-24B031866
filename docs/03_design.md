## Overview

MyPage is a personal portfolio website designed to present
the owner's personal information, education, experience,
projects, activities and future plans.

The application is developed as a Single Page Application (SPA).

The website supports three languages: Kazakh, English and Russian. Visitors can navigate between the main sections and switch the displayed language.

## Technology Stack
| Layer                | Technology           |
|----------------------|----------------------|
| Frontend Framework   | Angular              |  
| Programming Language | TypeScript           |
| Markup               | HTML                 |
| Styling              | CSS                  |
| Translation          | JSON i18n            | 
| Content storage      | Static project files |

The application does not use a backend or a database

## Architecture Diagram
![component.png](diagrams/export/component.png)

## Main Architectural Components
- Angular Application: Provides the main application structure and user interface.
- Angular Router: Handles navigation between the website sections.
- Page Components: Display the corresponding personal information.
- Translation Service: Loads and manages translations from JSON files.
- localStorage: Stores the visitor's selected language preference.
- Static Content Files: Store the website content and translated text.

## Navigation
The application uses Angular Router to navigate between the main website sections.  

| Section         | URL                                            |
|-----------------|------------------------------------------------|
| Home            | /kk/about, /en/about, /ru/about                |  
| Education       | /kk/education, /en/education, /ru/education    |
| Experience      | /kk/experience, /en/experience, /ru/experience |
| Plans           | /kk/plans, /en/plans, /ru/plans                |

Navigation is performed through the main navigation bar.  
The application supports direct access to individual routes and browser Back/Forward navigation.
All routes use the same application layout.   
Only the main content area changes when a visitor selects another section.

## Language Switching
MyPage supports three languages:
- English (EN)
- Kazakh (KK)
- Russian (RU)

The application uses JSON-based internationalization (i18n) to manage translated content.

## Content Storage
- MyPage does not use a backend or a database.  
- Website content is maintained in static project files.  
- The JSON translation files contain the localized website content and interface text.  
- The Angular application loads the required content and displays it through the appropriate components.  
- The website owner updates the content by modifying the corresponding project files.  
- The visitor's language preference is stored separately in browser localStorage.  
- No personal information submitted by visitors is collected or stored by the application.

##  Design Decisions and Trade-offs

### Angular SPA

**Decision:** Develop MyPage as a Single Page Application using Angular.  
**Advantages:** Reusable components, consistent layout and smooth navigation.  
**Trade-offs:** Requires JavaScript and may have a longer initial loading time.

### Static Content Storage

**Decision:** Store website content in static project files instead of using a backend and database.  
**Advantages:** Simple architecture and no database maintenance.  
**Trade-offs:** Content updates require modifying project files.

### JSON-Based Internationalization

**Decision:** Use separate JSON files for English, Kazakh and Russian translations.  
**Advantages:** Easy language switching and centralized translation management.  
**Trade-offs:** All translations must be maintained manually.

### Angular Router

**Decision:** Use Angular Router to navigate between website sections.  
**Advantages:** Separate URLs, direct links and browser Back/Forward support.  
**Trade-offs:** Requires route configuration and appropriate hosting settings.

## Design Diagrams
The following diagrams describe the structure and design of MyPage:
- Component Diagram
- Use-Case Diagram
- Activity Diagram
- Sitemap
- Desktop & Mobile wireframes

These diagrams are maintained separately in the project's documentation directory.
