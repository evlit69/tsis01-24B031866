# Deployment and Launch Evidence

## 1. Release Information

| Item | Details                                                              |
|---|----------------------------------------------------------------------|
| Project | MyPage — personal profile website                                    |
| Hosting provider | InfinityFree                                                         |
| Hosting type | Free hosting                                                         |
| Public URL | [https://evlit69.site.je/en/about](https://evlit69.site.je/en/about) |
| HTTPS URL | https://evlit69.site.je/en/about                                     |
| Final commit identifier |                                                                      |
| Release tag / archive |                                                                      |
| Launch date | 06.12.2026                                                           |
| Deployment method | InfinityFree File Manager / FTP                                      |
| Deployment directory | `htdocs/`                                                            |

The production release was uploaded to the `htdocs/` directory of the InfinityFree hosting account. The deployed web-root contains the built website files, including `index.html`, `main.js`, `styles.css`, and the `assets/` and `content/` directories. The build output was taken from the project's `dist/frontend/browser/` directory; its contents, rather than an additional nested `dist/` directory, belong in the hosting web root.

## 2. Launch Evidence

Add evidence captured from the deployed website. Screenshots should show the public hosted version, not only the local development environment.

| Evidence | File / reference                                |
|---|-------------------------------------------------|
| Homepage or About page opened through HTTPS | `evidence/deployment-evidence/deploy_01_01.png` |
| Kazakh language version | `evidence/deployment-evidence/deploy_01_02.png` |
| English language version | `evidence/deployment-evidence/deploy_01_03.png` |
| Russian language version | `evidence/deployment-evidence/deploy_01_04.png` |
| Navigation on the deployed site | `evidence/deployment-evidence/deploy_01_05.png` |
| Mobile layout in the hosted environment | `evidence/deployment-evidence/deploy_01_05.png` |
| Additional evidence (if applicable) | -                                               |

### Deployment verification checklist

Record the result and date of each check after testing the public deployment.

| Check | Result   | Notes |
|---|----------|---|
| Public URL opens over HTTPS | `[PASS]` | Check the browser address bar and certificate status. |
| English language version | `[PASS]` | Open the English version and inspect its content. |
| Kazakh language version | `[PASS]` | Check translated text and layout. |
| Russian language version | `[PASS]` | Check translated text and layout. |
| Navigation paths and direct page URLs | `[PASS]` | Test navigation links and refresh pages opened directly. |
| Images, fonts, scripts, styles and other assets | `[PASS]` | Check for missing resources and browser-console errors. |
| Forms and interactive elements | `[PASS]` | Test each implemented control; mark as not applicable if there are no forms. |
| Mobile layout | `[PASS]` | Test at a narrow viewport or on a mobile device. |

## 3. Hosting Limitations

The project is hosted on InfinityFree's free hosting plan and uses the provider's free subdomain `evlit69.site.je`. The public site is accessed through HTTPS. The deployment is a static, client-side website: the generated frontend files and supporting assets are served from `htdocs/`.

The hosting arrangement should therefore be treated as static hosting rather than as a managed application server. Features that require a backend runtime, server-side processing, a database, or persistent user accounts are not provided by this deployment unless separately implemented and hosted. Free hosting may also impose provider-specific limits on storage, bandwidth, file operations, uptime, and available server features. These limits should be checked against the current InfinityFree plan documentation rather than assumed to be unlimited.

## 4. Reflection

The first version of the project began as a prompt-driven idea for a personal one-page website. The initial direction focused on presenting personal information in a clear order and supporting three languages: Kazakh, English, and Russian. During development, the project became more concrete. The original concept was translated into defined sections, content requirements, privacy considerations, design decisions, and implementation tasks. The final result is a deployed personal profile website rather than only a local prototype.

One important change was the implementation approach. The project was refined around a static frontend whose content is maintained in project data files, instead of relying on a database or an authenticated administration panel. This keeps the deployment simpler and is appropriate for a single-owner personal website. It also means that changing profile information requires updating the relevant project files and publishing a new build. The language requirement influenced the content structure and the way language-specific versions are presented. The deployed URL points to the English About page, while the other language versions must also be checked on the public host.

The launch process introduced a separate set of tasks that were not visible during local development. The production build had to be located inside the generated `dist/frontend/browser/` directory, and the contents of that directory had to be uploaded to the InfinityFree `htdocs/` web root. Uploading an extra parent directory would create an incorrect URL structure, so the web root needs to contain the actual entry point and its supporting files. The public site is configured to be accessed through the HTTPS subdomain, not only through a local development address or an HTTP link.

The deployment evidence should demonstrate more than the fact that one page opens. The public URL, release commit, launch date, and screenshots provide a traceable record of the submitted version. Verification should cover all three languages, navigation links and direct routes, images and other static assets, interactive elements or forms, and the mobile layout. These checks need to be performed in the hosted environment because local success does not guarantee that deployed paths, asset references, or routing behave correctly. The results table in this document is intended to record the actual outcome of each check; a check should only be marked as passed after it has been tested.

Some limitations remain. The site uses a free hosting plan and a provider subdomain, so it does not have the independence or guarantees of a paid hosting environment and custom domain. As a static website, it also does not provide server-side account management or database-backed editing. The final release record still needs the exact commit identifier, launch date, release tag or archive reference, and screenshots. Any hosting restrictions or defects discovered during final testing should also be documented rather than hidden.

The next improvement should be a complete cross-device and cross-language regression check of the deployed version, followed by fixing any broken routes, missing assets, translation inconsistencies, or mobile layout issues. After that, the release should be tagged in version control and the evidence fields in this document completed. This would make the launch easier to reproduce, review, and maintain.

## 5. Final Release Record

- **Final commit:** `f6ef8e19c6ccf59c591c856973397946d12c00a3`
- **Release tag/archive:** `v1.0`
- **Launch date:** `06.12.2026`
- **Public HTTPS URL:** https://evlit69.site.je/en/about
- **Evidence directory:** `docs/evidence`
- **Final verification status:** `COMPLETED`
