# Database Design – AI Smart Study Planner

Database: **MongoDB Atlas**. Database name: `ai_study_planner`. The collections are defined with Mongoose models in `backend/src/models/`.

They follow the ER Diagram from the Week 04 System Design document.

## Collections

| Collection | Primary Key | Foreign Keys | Main Fields |
|---|---|---|---|
| users | _id (userId) | – | name, email (unique), password (bcrypt), role (student/admin), isActive |
| subjects | _id (subjectId) | userId → users | name, difficulty (Easy/Medium/Hard) |
| tasks | _id (taskId) | userId → users, subjectId → subjects | title, type (Assignment/Exam), deadline, estimatedHours, status (Pending/Completed) |
| studyplans | _id (planId) | userId → users | startDate, hoursPerDay, aiSummary, isSaved, createdAt |
| studysessions | _id (sessionId) | planId → studyplans, subjectId → subjects | day (1–7), hours, aiReason, isCompleted |

## Relationships

| Relationship | Type |
|---|---|
| One User has many Subjects | 1 : N |
| One User creates many Tasks | 1 : N |
| One Subject has many Tasks | 1 : N |
| One User generates many StudyPlans | 1 : N |
| One StudyPlan contains many StudySessions | 1 : N |
| One Subject is studied in many StudySessions | 1 : N |

## Validations

- **User:** name 2–50 characters, valid and unique email, password at least 6 characters (stored encrypted), role is student or admin
- **Subject:** name required, difficulty must be Easy, Medium or Hard, the same student cannot add the same subject twice
- **Task:** subject, title, type, deadline and estimated hours required, type must be Assignment or Exam, hours 0.5–100, status Pending or Completed
- **StudyPlan:** hours per day 1–16
- **StudySession:** day 1–7, hours at least 0.5
- Deleting a subject also deletes its tasks and study sessions
