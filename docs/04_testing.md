# Testing

## 1. Automated Testing

Automated tests were implemented using **Vitest** to verify the consistency and validity of the website's localization files.

The tests cover the following aspects:

| Test | Description |
|---|---|
| Localization structure | Checks that Kazakh, English, and Russian JSON files have the same structure. |
| Required sections | Verifies that all required pages and content sections are present. |
| Image accessibility | Checks that image alt texts are not empty. |
| External links | Checks that links are valid and do not contain Markdown formatting. |
| Language names | Verifies that all three supported languages are defined. |

**Results:** 5 tests passed, 0 failed.

Command used:

```bash
npm run test:content
```

The Angular production build is additionally checked using:

```bash
npm run build
```

## 2. Manual User Testing

Manual testing is performed to evaluate the website from the user's perspective. The test cases are documented in `tests.csv`.

The testing covers:

- Navigation between pages and content sections.
- Language switching and localized content.
- Direct access to localized URLs.
- External links and contact information.
- Responsive layout on mobile screens (375px).
- Image accessibility and alternative text.
- Usability of navigation and interface elements.
- Public accessibility of the website.
- Privacy information and general content consistency.

Manual Testing was performed by *Maria Biryukova*

Testing evidence, identified defects, and applied corrections are recorded in `evidence/test-evidence` and `tests.csv` as the corresponding test records.

## 3. Security and Dependability Review

The project is a static frontend application built with Angular. It does not use a backend, database, authentication system, or server-side API.

| Aspect | Review |
|---|---|
| HTTPS | The deployed website should be accessed through HTTPS to protect data in transit. |
| Input validation | The website does not currently process user-submitted forms or store user input. |
| Secret handling | No API keys, passwords, or other sensitive credentials are stored in the frontend source code. |
| Authentication | Authentication is not implemented because the website is publicly accessible and does not provide user accounts. |
| Graceful failure | The application should handle unavailable localization files or loading errors without exposing sensitive information. |
| Backup | Source files and project documentation are maintained in Git to preserve the project history and support recovery. |

### Security and Dependability Considerations

Since the website is static, the risks associated with database access, authentication, and server-side input processing are not applicable to the current implementation.

The main dependability considerations are the availability of static content files, correct navigation, and successful loading of localized resources.

## 4. Conclusion

Automated localization checks have been successfully completed, with all five tests passing. Manual testing and the security and dependability review complement automated checks by evaluating usability, accessibility, deployment configuration, and the reliability of the website.