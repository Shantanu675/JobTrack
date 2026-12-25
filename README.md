# JobTrack — MERN Job Application Tracker

A full-stack job application management platform that helps students and job seekers organize applications, monitor hiring progress, track interviews, and manage their job search from one place.

## Overview

Managing multiple job applications across different companies can become difficult. JobTrack provides a centralized dashboard to record applications, monitor their status, schedule interviews, receive follow-up reminders, and analyze job descriptions.

## Features

- **Authentication:** Secure registration and login using JWT and password hashing.
- **Dashboard:** Application statistics, hiring pipeline insights, weekly activity chart, and recent activity.
- **Application Management:** Create, view, update, delete, search, and filter job applications.
- **Kanban Board:** Visualize application progress across different hiring stages with drag-and-drop status updates.
- **Interview Calendar:** View scheduled interviews in calendar format.
- **Smart Reminders:** Track upcoming interviews, follow-ups, and applications that need attention.
- **Job Description Analyzer:** Identify technical skills in a job description and compare them against user-provided skills using keyword matching.
- **CSV Export:** Download application records for offline tracking.
- **User Data Isolation:** Each authenticated user can access and manage only their own application records.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| Validation | Zod |
| UI and Charts | Lucide React, Recharts |
| Calendar | React Big Calendar, date-fns |
| Drag and Drop | dnd-kit |
| API Communication | Axios |
| Notifications | React Hot Toast |

## Project Architecture

```text
JobTrack/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       │   ├── applications/
│       │   ├── common/
│       │   └── layout/
│       ├── context/
│       ├── pages/
│       │   ├── analyzer/
│       │   ├── applications/
│       │   ├── auth/
│       │   ├── calendar/
│       │   ├── dashboard/
│       │   └── reminders/
│       └── services/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── docs/
│   ├── screenshots/
│   ├── ARCHITECTURE.md
│   ├── TESTING.md
│   └── CODE0_DEVELOPMENT_LOG.md
│
├── .code0/
├── .gitignore
└── README.md
```

## Backend API Overview

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/auth/register` | POST | Register a new user |
| `/api/auth/login` | POST | Authenticate a user |
| `/api/users/profile` | GET | Retrieve authenticated user profile |
| `/api/applications` | GET | Retrieve user's applications |
| `/api/applications` | POST | Create an application |
| `/api/applications/:id` | PUT | Update an application |
| `/api/applications/:id` | DELETE | Delete an application |
| `/api/dashboard/stats` | GET | Retrieve dashboard statistics |
| `/api/reminders` | GET | Retrieve reminders |
| `/api/activities` | GET | Retrieve recent activities |
| `/api/analyzer` | POST | Analyze a job description |
| `/api/export` | GET | Export applications as CSV |
| `/api/health` | GET | Check API health |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Shantanu675/JobTrack.git
cd JobTrack
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server/` directory:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
NODE_ENV=development
```

### 3. Start the backend

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 4. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the frontend

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Testing and Validation

The backend and application workflows were manually tested during development.

Verified scenarios include:

- User registration and login.
- Protected API access.
- Application creation, update, retrieval, and deletion.
- Invalid application input rejection.
- Invalid MongoDB ID handling.
- Application ownership and cross-user access protection.
- Dashboard statistics and activity tracking.
- Kanban status updates and persistence.
- Calendar navigation and views.
- Reminder workflows.
- Job description keyword analysis.
- CSV export.

Detailed test cases and outcomes are documented in [`docs/TESTING.md`](docs/TESTING.md).

**Note:** Testing was performed manually using Postman and browser-based functional checks. An automated test suite is not currently configured.

## Screenshots and Demo

### Login

![JobTrack Login](docs/screenshots/login.png)

### Dashboard

![JobTrack Dashboard](docs/screenshots/dashboard.png)

### Application Management

![Applications](docs/screenshots/applications.png)

### Kanban Board

![Kanban Board](docs/screenshots/kanban.png)

### Interview Calendar

![Calendar](docs/screenshots/calendar.png)

### Reminders

![Reminders](docs/screenshots/reminders.png)

### Job Description Analyzer

![Job Analyzer](docs/screenshots/analyzer.png)

**Live Demo:** Coming soon.

## AI-Assisted Development — Code0

The Code0 VS Code Extension was used as an AI-assisted development tool during the project.

Documented activities include:

1. Connecting and indexing the JobTrack repository.
2. Inspecting the repository structure and project files.
3. Generating and approving a four-task backend implementation plan.

The approved plan covered Node.js initialization, MongoDB and User model setup, authentication endpoints, and authentication middleware.

The implementation tasks were not completed through Code0 because the configured AI provider encountered tool-call validation errors. The application implementation and Postman verification were performed independently.

The Code0 development log records what was attempted, what Code0 contributed, what was independently verified, and the outcome.

See [`docs/CODE0_DEVELOPMENT_LOG.md`](docs/CODE0_DEVELOPMENT_LOG.md).

## Known Limitations

- Job description analysis uses keyword matching, not machine learning or an automated hiring prediction model.
- Reminder generation is based on application dates, interview dates, and follow-up dates.
- Email and push notifications are not currently implemented.
- Automated backend test-suite coverage is not yet configured.

## Security

- Passwords are hashed before storage.
- Protected routes require JWT authentication.
- Application records are scoped to the authenticated user.
- Request validation is implemented for application data.
- Environment files and dependency folders are excluded from Git.

## Future Improvements

- Email and push notifications.
- Automated unit and integration tests.
- Advanced analytics and reporting.
- Resume-to-job-description matching.
- Calendar synchronization.

## Author

**Shantanu Danej**

- GitHub: [Shantanu675](https://github.com/Shantanu675)
- LinkedIn: [Shantanu Danej](https://linkedin.com/in/shantanu-danej)

---

Built as a practical MERN full-stack development project.