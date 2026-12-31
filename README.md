# Task Management Application — Synent Internship Project 1

A full-stack task manager built with React, Java Spring Boot, Spring Data JPA and MySQL.

## Features
- Create, view, edit and delete tasks
- Set due date, priority and status
- Search by title; filter by status and priority
- Dashboard counters for total, pending, in-progress and completed tasks
- Responsive layout

## Requirements
- Java 17+
- Maven 3.9+
- MySQL 8+
- Node.js 20+

## 1. Database and backend
1. Start MySQL.
2. Open `backend/src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD` with your MySQL password. Update username if it is not `root`.
3. From the `backend` folder run:
   ```bash
   mvn spring-boot:run
   ```
4. Spring Boot creates the `task_management` database (if permitted) and the `tasks` table.
5. Backend URL: `http://localhost:8080`.

## 2. Frontend
From the `frontend` folder run:
```bash
npm install
npm run dev
```
Open the local URL printed by Vite, normally `http://localhost:5173`.

## API
- `GET /api/tasks` — list tasks; optional query params `search`, `status`, `priority`
- `GET /api/tasks/{id}` — get one task
- `POST /api/tasks` — create task
- `PUT /api/tasks/{id}` — update task
- `DELETE /api/tasks/{id}` — delete task

Example POST JSON:
```json
{
  "title": "Complete Java assignment",
  "description": "Practice Spring Boot REST APIs",
  "dueDate": "2027-01-05",
  "priority": "High",
  "status": "Pending"
}
```

## Important notes
- This starter version does not include user authentication or multi-user ownership. Add those only if required by the official task list.
- For production, use environment variables for database credentials, add stronger validation and centralized error handling, and deploy frontend and backend separately.
- Customize the UI, add your own features, test all flows, and understand the code before submitting. Do not claim features that are not implemented.
