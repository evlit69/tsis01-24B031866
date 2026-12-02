# Requirements

## Audience
The target audience includes:
- Students and recent graduates who want to present their education, skills, and achievements.
- Job seekers who want to showcase their professional experience and share their profile with potential employers.
- Junior developers and other IT specialists who want to create a personal portfolio.
- Freelancers and entrepreneurs who want to promote their services and provide contact information.

## Goals
- Allow users to create and manage their own personal web pages.
- Provide a simple way to present personal information, education, skills, achievements, and social media links.
- Allow users to customize the appearance and content of their pages.
- Provide a public link that users can share with other people.
- Ensure that personal pages are accessible from desktop and mobile devices.
- Provide a simple and intuitive user interface.
- Support Kazakh, English, and Russian interface languages.
- Allow users to switch the interface language independently of their profile content.

## Scope

### In Scope
- User registration and authentication.
- User profile creation and editing.
- Adding personal information, education, skills, achievements, and occupation.
- Adding social media and external links.
- Profile picture upload.
- Personal page customization.
- Public profile pages with unique URLs.
- Sharing personal pages through links.
- Responsive design for desktop and mobile devices.
- Interface language switching (3 languages).

### Out of Scope

#### Product-level exclusions
- Social networking features (friends, followers, messaging).
- Job search and recruitment functionality.
- Mobile application (iOS/Android).
- Advanced analytics and visitor tracking.
- Custom domain purchasing and management.

#### Feature-level exclusions
- Email verification.
- Online payments and subscriptions.
- Comments and reviews.
- Changing passwords.
- Changing email addresses.
- Changing usernames.

# Functional Requirements

- User registration by email, username and password
- Username and password validation
- Users can login/logout
- Personal page with: name, username, profile picture, description, occupation, social media links, skills, achievements
- Personal page editing and customization
- Button to share personal page
- Users can access their own editing interface only after authentication

# Non-functional requirements
- Passwords must be securely hashed before storage
- XSS protection
- SQL injection protection
- Input validation
- Clean and intuitive user interface
- Responsive design for desktop and mobile devices
- User data must be preserved after page reloads
- Changes to personal pages must be saved persistently

## Risks
- Unauthorized access to user accounts
- Exposure of private user information
- Cross-site scripting (XSS) attacks
- Data loss
- Responsive design issues
- Poor user experience

## Backlog

### High Priority
- User registration and authentication.
- Personal page creation.
- Personal page editing.
- Public profile pages.
- Persistent data storage.

### Medium Priority
- Profile picture upload.
- Social media links.
- Profile customization.
- Three-language interface.
- Responsive design improvements.

### Low Priority
- Additional customization options.
- Profile preview before publishing.
- UI animations and visual improvements.