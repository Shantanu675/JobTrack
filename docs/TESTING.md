# JobTrack — Testing and Validation

## 1. Testing Approach

JobTrack was validated through manual API testing using Postman and functional testing in the browser.

The tests focused on authentication, application management, user data isolation, dashboard functionality, and the main user workflows.

**Note:** These are manually performed tests. An automated test suite has not yet been configured.

## 2. Backend API Testing

| Test | Expected Result | Observed Result |
|---|---|---|
| Register with valid details | Account created | Passed |
| Login with valid credentials | JWT returned | Passed |
| Access protected profile with valid token | User profile returned | Passed |
| Create application with missing company | HTTP 400 | Passed |
| Create application with valid details | HTTP 201 | Passed |
| Update application using invalid ID | HTTP 400 | Passed |
| Update an existing application | HTTP 200 | Passed |
| Delete an existing application | HTTP 200 | Passed |
| Fetch applications using another account | Only that account's records returned | Passed |
| Update another user's application | HTTP 404 | Passed |
| Delete another user's application | HTTP 404 | Passed |

## 3. Frontend Functional Testing

| Feature | Validation Performed | Result |
|---|---|---|
| Registration and Login | Created an account and logged in | Passed |
| Application Management | Added, edited, searched, filtered, and deleted an application | Passed |
| Dashboard | Verified summary cards and weekly activity chart | Passed |
| Activity Timeline | Verified application activity entries | Passed |
| Kanban Board | Changed application status by dragging cards and refreshed the page | Passed |
| Calendar | Tested month, week, day, and agenda views and navigation controls | Passed |
| Reminders | Tested reminder display and navigation to application editing | Passed |
| Job Description Analyzer | Tested keyword matching, empty skills, and short descriptions | Passed |
| CSV Export | Downloaded the application data as a CSV file | Passed |

## 4. Data Isolation and Security Checks

- Protected API routes require JWT authentication.
- Application queries are scoped to the authenticated user.
- Attempts to update or delete another user's application return HTTP 404.
- Passwords are hashed before storage.
- Invalid application data is rejected by backend validation.
- API responses do not expose stored password hashes.

## 5. Known Testing Limitations

- Testing was primarily manual.
- Automated unit and integration tests are not configured.
- Performance and load testing have not been performed.
- Production deployment testing is pending.

## 6. Conclusion

The core authentication, application management, dashboard, Kanban, calendar, reminders, analyzer, and CSV export workflows were manually validated. Backend ownership checks and validation behavior were also tested using Postman.