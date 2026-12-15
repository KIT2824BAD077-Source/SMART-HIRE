# SmartHire – Job Portal Platform

A modern job portal platform designed to simplify the job search and recruitment process by connecting job seekers with employment opportunities through a centralized web application.

SmartHire aims to provide an organized environment for exploring job opportunities, managing recruitment activities, and supporting communication between candidates and employers.

The backend is developed using Node.js and Express.js, with SQLite for data storage and JWT-based authentication for secure access.

## Overview

SmartHire is designed around two primary user groups:

- **Job Seekers:** Explore employment opportunities and manage their job search.
- **Employers / Recruiters:** Manage recruitment activities and connect with potential candidates.

The platform focuses on creating a structured and accessible job application experience.

## Key Features

The following describes the intended job portal workflows. Retain only the features implemented in your application.

### Job Seeker
- Explore available job opportunities.
- View job-related information.
- Manage candidate account information.
- Apply for suitable job opportunities.
- Track application-related information.

### Employer / Recruiter
- Manage recruitment activities.
- Organize job opportunity information.
- Access candidate-related information.
- Manage applications and hiring workflows.

### Authentication & Security
- User authentication using JSON Web Tokens (JWT).
- Password hashing using Bcrypt.
- Secure backend API architecture.
- Environment variable configuration.
- Cross-Origin Resource Sharing (CORS) support.

### Backend Services
- REST API development using Express.js.
- SQLite database integration.
- File upload middleware using Multer.
- Unique identifier generation using UUID.
- Environment configuration using dotenv.

## Technology Stack

| Category | Technologies |
|---|---|
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | SQLite |
| Database Library | better-sqlite3 |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | Bcrypt.js |
| File Uploads | Multer |
| Unique Identifiers | UUID |
| Environment Management | dotenv |
| Middleware | CORS |

**Frontend:** Add the actual frontend framework and libraries used in your project.

## Backend Architecture

SmartHire follows a backend API architecture designed to support job portal operations.

- **API Layer:** Handles incoming HTTP requests through Express.js.
- **Authentication Layer:** Supports JWT-based authentication and password hashing.
- **Database Layer:** Uses SQLite for persistent application data.
- **File Handling:** Uses Multer for handling file uploads.
- **Configuration:** Uses environment variables through dotenv.

## Project Structure

The following is a suggested structure. Adjust it to match your actual repository.

```text
SmartHire/
│
├── frontend/
│   └── React application (if applicable)
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   └── other backend modules
│
├── README.md
└── .gitignore
```

## Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd SmartHire
```

### 2. Navigate to Backend

```bash
cd backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory.

Add the environment variables required by your application.

Example:

```env
PORT=5000
JWT_SECRET=your_secret_key
```

Make sure the variable names match those used in your actual backend code.

### 5. Start the Backend

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The backend starts using the configuration defined in `server.js`.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server using Nodemon |
| `npm start` | Starts the application using Node.js |

## Security Considerations

- Passwords are handled using Bcrypt.
- JWT is used for authentication.
- Sensitive configuration values should be stored in environment variables.
- Environment files containing secrets should never be committed to GitHub.

## Future Enhancements

- Advanced job search and filtering.
- Resume management and candidate profiles.
- Application status tracking.
- Recruiter dashboard and recruitment analytics.
- Email notifications for application updates.
- AI-powered resume screening and job recommendations.

## Project Objectives

- Develop a practical full-stack job portal application.
- Implement backend API development using Express.js.
- Understand authentication and authorization workflows.
- Integrate a relational database using SQLite.
- Build a foundation for scalable recruitment management systems.

## License

This project is developed for educational and portfolio purposes.
