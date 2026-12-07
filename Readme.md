# AI Smart Study Planner

**Course:** CSE 4104 – Software Development III
**Team:** CSE4104-7E-T06 | **Section:** 7E

AI Smart Study Planner is a web application that helps university students organize their subjects, assignments and exam dates. It uses Google Gemini AI to create a personalized 7-day study plan, based on deadlines, subject difficulty, estimated hours and the student's available study time.

## Team Members

| Name | Student ID | Role |
|---|---|---|
| Sanjed Ahmed Ratul | 11230321582 | Team Leader |
| Asafur Rahman Sifat | 11230321367 | Member |
| Sk. Md. Habibullah | 11230321381 | Member |

## Technology Stack

| Part | Technology |
|---|---|
| Frontend | React.js, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT, bcrypt |
| AI Service | Google Gemini API |
| Deployment | Vercel (frontend), Render (backend) |
| Tools | Git, GitHub, VS Code, Postman |

## Project Structure

```
frontend/        React.js app (Week 07)
backend/         Node.js + Express.js API
database/        Database design (collections, keys, relationships)
documentation/   Weekly reports
postman/         Postman API collection
README.md
```

## Current Progress (Week 06)

- [x] Backend project setup (Node.js + Express.js)
- [x] MongoDB database with 5 collections based on the ER diagram
- [x] Registration, login and logout with JWT and bcrypt
- [x] Role management (student / admin)
- [x] Profile, Subjects, Assignments & Exams, Dashboard and Admin APIs
- [x] Validation and error handling
- [x] API testing with Postman
- [ ] Frontend (Week 07)
- [ ] Gemini AI study plan APIs (Week 08)

## How to Run the Backend

1. Install [Node.js](https://nodejs.org) (LTS version).
2. Open a terminal in the `backend` folder and run `npm install`.
3. Copy `.env.example` to a new file named `.env` and fill in your MongoDB connection string and JWT secret.
4. Create the admin account: `npm run create-admin`
5. Start the server: `npm run dev`
6. The API runs at `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | /register | Create new account | Public |
| POST | /login | Log in and get a token | Public |
| POST | /logout | Log out | Logged in |
| GET | /profile | View profile | Logged in |
| PUT | /profile | Update name / password | Logged in |
| GET | /subjects | View all subjects | Student |
| POST | /subjects | Add a subject | Student |
| PUT | /subjects/:id | Edit a subject | Student |
| DELETE | /subjects/:id | Delete a subject | Student |
| GET | /tasks | View assignments and exams | Student |
| POST | /tasks | Add assignment or exam | Student |
| PUT | /tasks/:id | Edit a task or update status | Student |
| DELETE | /tasks/:id | Delete a task | Student |
| GET | /dashboard | Task counts and upcoming deadlines | Student |
| GET | /admin/users | View all users | Admin |
| PUT | /admin/users/:id | Activate or deactivate a user | Admin |

Logged-in requests need the header `Authorization: Bearer <token>`.

To test every API, import `postman/CSE4104-7E-T06_APICollection.json` into Postman.
