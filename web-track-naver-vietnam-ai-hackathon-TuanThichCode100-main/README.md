[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/YHSq4TPZ)
# To-Do App – Final Project Submission

This is a React-based To-Do application with a backend API server for persistent task management. The app allows users to create, edit, delete, and mark tasks as done, with automatic expiration handling.

## 🚀 Project Setup & Usage

**How to install and run your project:**

1. **Install frontend dependencies:**
   ```
   npm install
   ```

2. **Install backend dependencies:**
   ```
   cd server
   npm install
   cd ..
   ```

3. **Run the backend server:**
   ```
   cd server
   npm start
   ```
   Server will run on http://localhost:4000

4. **Run the frontend (in a new terminal):**
   ```
   npm run dev
   ```
   Frontend will run on http://localhost:5173

## 🔗 Deployed Web URL
[Not deployed yet - for local development]

## 🎥 Demo Video
[Demo video link here]

## 💻 Project Introduction

### a. Overview
This To-Do app helps users manage their tasks efficiently. It features a clean UI with three main views: List, Calendar, and Analytics. Tasks are persisted to a SQLite database via a REST API, ensuring data is saved across sessions. Tasks can have titles, descriptions, due dates, and are automatically filtered to show only active (non-expired or done) tasks.

### b. Key Features & Function Manual
- **Add Task:** Create new tasks with title (required), description, and due date.
- **Edit Task:** Modify existing tasks.
- **Delete Task:** Remove tasks.
- **Mark as Done:** Check the checkbox to mark a task as completed
- **Search:** Filter tasks by title or description.
- **Expiration:** Tasks with past due dates are highlighted and can be removed.
- **Views:**
  - **List View:** Main task management interface.
  - **Calendar View:** Displays tasks on a calendar grid, allowing users to see tasks by due date visually.
  - **Analytics View:** Provides task completion statistics and insights through charts and graphs.

### c. Unique Features
- Persistent storage using SQLite database instead of localStorage.
- Automatic task expiration handling.
- Responsive design with vertical navigation.
- Vietnamese language support in UI.

### d. Technology Stack and Implementation Methods
- **Frontend:** React 19, TypeScript, Vite, React Router DOM
- **Backend:** Node.js, Express.js, SQLite3, CORS
- **Styling:** CSS with custom properties for theming
- **Database:** SQLite for local persistence

### e. Service Architecture & Database Structure
- **Frontend:** Single-page application with routing.
- **Backend:** REST API server with endpoints:
  - GET /tasks - Fetch all tasks
  - POST /tasks - Create new task
  - PUT /tasks/:id - Update task
  - DELETE /tasks/:id - Delete task
- **Database:** SQLite table `tasks` with columns: id, title, description, due, done, createdAt

## 🧠 Reflection

### a. If you had more time, what would you expand?
- Implement Calendar View to show tasks on a calendar grid.
- Add Analytics View with charts for task completion statistics.
- Add user authentication and multi-user support.
- Implement notifications for due tasks.
- Add categories/tags for tasks.

### b. If you integrate AI APIs more for your app, what would you do?
- Use AI to suggest task priorities based on due dates and descriptions.
- Implement smart task categorization using NLP.
- Generate task summaries and insights.
- Provide AI-powered task creation from natural language input.

## ✅ Checklist
- [x] Code runs without errors
- [x] All required features implemented (add/edit/delete/complete tasks)
- [x] All ✍️ sections are filled
- [x] Backend API for persistence
- [x] Responsive UI
- [x] Task expiration handling
