# Project Reflection

## From Initial Prompt to Launch

The development of MyPage evolved significantly from the initial idea to the final deployed website. The original goal was to create a personal website that would serve as an online business card, presenting my background, education, skills, projects, activities, and future plans. Initially, the project scope included more complex functionality, such as user registration, authentication, and personal page management. However, during the planning and implementation stages, the requirements were reconsidered to make the solution more practical and achievable within the available time.

One of the most important changes was simplifying the architecture. Instead of implementing a complete authentication system, backend, and database, the project was refocused on a single-owner personal website. Website content is maintained in separate JSON files, which makes it easier to update information without introducing unnecessary backend complexity. This decision reduced the number of dependencies and allowed more attention to be dedicated to the actual website functionality and user experience.

Another important requirement was multilingual support. The website provides three language versions: English, Kazakh, and Russian. The implementation also required reconsidering how content and translations are organized to ensure consistency across languages. The original requirements were therefore translated into a more realistic implementation plan.

## Verification and Testing

During development, different aspects of the website were checked to ensure that the final result met the main requirements. The verification process included:

- **Navigation:** Checking that all website sections are accessible and that navigation links lead to the correct locations.
- **Multilingual functionality:** Switching between English, Kazakh, and Russian and checking that the corresponding content is displayed.
- **Content:** Verifying that information loaded from JSON files is displayed correctly and that the website sections contain the intended information.
- **Responsive design:** Checking the website layout at different screen sizes to identify display problems.
- **Visual consistency:** Reviewing typography, spacing, colors, images, and the overall structure of the page.
- **Deployment:** Uploading the production build to InfinityFree and checking that the publicly accessible website loads correctly.

The final version was deployed using InfinityFree hosting with a free subdomain. The deployment process required uploading the contents of the production build directory to the hosting server's `htdocs` directory and checking the resulting public pages.

## Remaining Limitations

Despite reaching a working deployed version, some limitations remain. First, the website uses static content files rather than a backend or database. Consequently, updating information requires modifying the project files and deploying the updated version. There is no administrative interface for editing content directly through the website.

Second, the project uses free hosting, which introduces certain limitations related to hosting resources, configuration, and available infrastructure. The website also does not include advanced features such as analytics, a content management system, or automated deployment.

Finally, although the website supports three languages, maintaining consistency between all language versions requires additional attention whenever content changes.

## Next Improvements

The next improvements should focus on making the website easier to maintain and more reliable. Possible improvements include automating the deployment process, improving accessibility, optimizing images and loading performance, and expanding responsive design testing. Another useful improvement would be introducing a more convenient content management workflow while keeping the current lightweight architecture.

Overall, the project provided practical experience in requirements analysis, scope management, frontend development, structured content organization, testing, and deployment. The most important lesson was that a successful project does not necessarily require implementing every initially considered feature. Selecting an appropriate scope, making justified architectural decisions, and verifying the final result are equally important parts of software development.