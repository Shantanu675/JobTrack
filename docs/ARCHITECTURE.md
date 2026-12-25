# JobTrack — System Architecture

## 1. Architecture Overview

JobTrack follows a client-server architecture using the MERN stack.

- **Frontend:** React.js application responsible for the user interface and interactions.
- **Backend:** Node.js and Express.js REST API responsible for authentication, validation, business logic, and data access.
- **Database:** MongoDB stores user accounts, job applications, and activity records.
- **Authentication:** JWT-based authentication protects private API endpoints.

### High-Level Architecture

```text
                USER
                  |
                  v
          React.js Frontend
          (Vite + Tailwind)
                  |
                  | HTTP / JSON
                  | Axios + JWT
                  v
          Express.js REST API
                  |
          Authentication Middleware
                  |
          Route Controllers
                  |
          Validation + Business Logic
                  |
                  v
             Mongoose ODM
                  |
                  v
              MongoDB
          ┌───────┼──────────┐
          |       |          |
        Users Applications Activities
```

## 2. Frontend Architecture

The frontend is organized into reusable components, pages, context providers, and API services.

| Directory | Responsibility |
|---|---|
| `src/components/applications/` | Application form and application management |
| `src/components/common/` | Protected and public route components |
| `src/components/layout/` | Sidebar, header, and application layout |
| `src/context/` | Authentication state management |
| `src/pages/auth/` | Login and registration |
| `src/pages/dashboard/` | Dashboard and analytics |
| `src/pages/applications/` | Kanban board |
| `src/pages/calendar/` | Interview calendar |
| `src/pages/reminders/` | Application reminders |
| `src/pages/analyzer/` | Job description analyzer |
| `src/services/` | Axios API client and backend service functions |

### Frontend Request Flow

1. A user interacts with a React component.
2. The component calls the relevant service function.
3. Axios sends an HTTP request to the Express API.
4. The JWT is attached to authenticated requests.
5. The response is processed and displayed in the interface.

## 3. Backend Architecture

The backend uses a modular Express.js structure.

| Directory | Responsibility |
|---|---|
| `config/` | MongoDB connection |
| `controllers/` | Request processing and application business logic |
| `middleware/` | JWT authentication and route protection |
| `models/` | Mongoose database schemas |
| `routes/` | REST API endpoint definitions |
| `utils/` | Reusable job description analysis logic |
| `server.js` | Express configuration and server startup |

### Backend Request Flow

1. The Express server receives an API request.
2. Global middleware handles security, CORS, JSON parsing, and rate limiting.
3. The request reaches the corresponding route.
4. Protected routes verify the JWT.
5. The controller validates input and performs the required operation.
6. Mongoose communicates with MongoDB.
7. The API returns a JSON response.

## 4. Database Design

JobTrack currently uses three primary MongoDB collections.

### User

Stores registered user information.

- `name`
- `email`
- `password` (hashed)
- `createdAt`
- `updatedAt`

### Application

Stores job application information.

- `user` — reference to the owning user
- `company`
- `position`
- `location`
- `jobType`
- `status`
- `applicationDate`
- `interviewDate`
- `jobUrl`
- `salary`
- `priority`
- `nextFollowUp`
- `notes`
- `createdAt`
- `updatedAt`

### Activity

Records application-related activity.

- `user`
- `application`
- `type`
- `description`
- `metadata`
- `createdAt`
- `updatedAt`

### Relationships

- One user can have multiple applications.
- One user can have multiple activity records.
- Each application belongs to one user.
- Activity records reference their associated user and application.

## 5. Authentication and Authorization

JobTrack uses JSON Web Tokens (JWT) for authentication.

### Registration

1. User submits name, email, and password.
2. Backend validates the request.
3. Password is hashed using bcryptjs.
4. User information is stored in MongoDB.
5. A JWT is issued after successful registration.

### Login

1. User submits email and password.
2. Backend retrieves the user account.
3. bcryptjs compares the supplied password with the stored hash.
4. A JWT is issued after successful authentication.

### Protected API Requests

1. Frontend attaches the JWT as a Bearer token.
2. Authentication middleware verifies the token.
3. The authenticated user is attached to the request.
4. Controllers scope database operations to the authenticated user's ID.

This prevents users from accessing or modifying other users' application records through the protected application APIs.

## 6. API Modules

| Module | Responsibility |
|---|---|
| Authentication | Registration and login |
| Users | Authenticated user profile |
| Applications | Application CRUD, search, filtering, and sorting |
| Dashboard | Application statistics and recent records |
| Reminders | Upcoming interviews, follow-ups, and stale applications |
| Activities | Application activity history |
| Analyzer | Job description keyword analysis |
| Export | CSV application export |
| Health | API health status |

## 7. Security and Error Handling

The backend incorporates:

- Helmet for HTTP security headers.
- CORS configuration for frontend access.
- Express rate limiting for API request control.
- JSON request body size limits.
- Zod validation for application inputs.
- bcryptjs password hashing.
- JWT authentication middleware.
- User-scoped database queries.
- Structured HTTP error responses for invalid requests and inaccessible resources.

## 8. Deployment Architecture

The intended deployment architecture is:

```text
              User Browser
                   |
                   v
             Vercel Hosting
             React Frontend
                   |
                   | HTTPS API Requests
                   v
             Render Hosting
             Express Backend
                   |
                   v
              MongoDB Atlas
```

The frontend communicates with the deployed backend using the configured `VITE_API_URL`. The backend connects to MongoDB Atlas through the `MONGODB_URI` environment variable.

---

**Project:** JobTrack  
**Stack:** MongoDB, Express.js, React.js, Node.js