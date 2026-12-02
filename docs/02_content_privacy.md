# Content & Privacy

##  Data Inventory

The application processes the following types of user data:

| Data | Description | Purpose |
|---|---|---|
| Email address | User's email | Registration and authentication |
| Username | Unique account identifier | Login and profile identification |
| Password hash | Hashed user password | Secure authentication |
| Full name | User's first and last name | Personal identification |
| Profile picture | Uploaded profile image | Profile presentation |
| Description | Personal biography | Introducing the user |
| Occupation | User's occupation | Professional presentation |
| Education | Educational background | Profile presentation |
| Social media links | Links to external profiles | Contact and networking |
| Skills | User's skills | Professional presentation |
| Achievements | Personal and professional achievements | Profile presentation |
| Customization settings | Colors, fonts, background, module order | Personal page customization |
| Session data | Authentication session identifiers | Session management |

## Data Classification

Data is classified according to its sensitivity and access permissions.

| Data | Classification | Access |
|---|---|---|
| Email address | Private | Account owner / authorized backend processes |
| Username | Public | Everyone |
| Password hash | Sensitive | Backend only |
| Full name | Public | Everyone, if published |
| Profile picture | Public | Everyone, if published |
| Description | Public | Everyone, if published |
| Occupation | Public | Everyone, if published |
| Education | Public | Everyone, if published |
| Social media links | Public | Everyone, if published |
| Skills | Public | Everyone, if published |
| Achievements | Public | Everyone, if published |
| Customization settings | Private | Account owner / backend |
| Session identifiers | Sensitive | Backend only |

Users should be able to control which profile information is displayed on their public pages.

## Privacy and Security Risks

| Risk | Description | Impact |
|---|---|---|
| Unauthorized account access | An attacker gains access to a user's account. | High |
| Private data exposure | Private information becomes publicly accessible. | High |
| Cross-site scripting (XSS) | Malicious scripts are injected into user-generated content. | High |
| SQL injection | Malicious SQL queries compromise stored data. | High |
| Session hijacking | An attacker obtains a valid user session. | High |
| Malicious file uploads | Uploaded files contain malicious content. | Medium |
| Data loss | User profile information is lost. | High |
| Unintended information disclosure | Users accidentally publish information they intended to keep private. | Medium |

## Privacy Principles

- Only data necessary for the application's functionality should be collected.
- Users should control the information displayed on their public pages.
- Private account information must remain inaccessible to public visitors.
- Public profile pages should not expose authentication credentials or session data.
- User data should only be processed for its intended purposes.