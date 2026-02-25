# Development Guide: Face Recognition Attendance System

This document provides an overview of the project structure, components, and development workflow for the Face Recognition Attendance System (v1.2).

## Project Overview

The Face Recognition Attendance System is a full-stack application that uses biometric (face) recognition to automate attendance tracking. It features a React-based frontend for user interaction (Admins, Teachers, and Students) and a Flask-based backend for processing face recognition logic and managing the database.

## Project Structure

```bash
.
├── app.py                 # Main Flask application (Routes & API)
├── attendance.py          # Face recognition logic using OpenCV and dlib
├── schema.py              # Database schema and initialization script
├── sql.py                 # SQL utilities and CRUD operations
├── config.py              # Backend configuration
├── main_database.db       # SQLite database file
├── templates/             # HTML templates for the Flask app
├── attendance_system/     # Frontend (React Application)
│   ├── src/               # React source code
│   │   ├── App.js         # Main React entry point
│   │   ├── components/    # Reusable React components
│   │   │   ├── Admin_dashboard.js
│   │   │   ├── Teacher_dashboard.js
│   │   │   ├── StudentDashboard.js
│   │   │   ├── Login.js
│   │   │   ├── mark_attendance.js
│   │   │   └── ... (CRUD components)
│   └── package.json       # Frontend dependencies and scripts
└── README.md              # Project summary
```

---

## Backend (Flask)

The backend handles API requests, user authentication, and the core face recognition logic.

### Key Files
- **[`app.py`](file:///home/shahzad/Desktop/Previous%20Data/Projects/Python%20Projects/Face%20Recognition%20Attendance%20Systems/v1.2/v1.2/app.py)**: The central hub of the backend. It defines API endpoints for:
    - Authentication (`/login`, `/logout`, `/session`)
    - Role-based actions (Admin, Teacher, Student)
    - Resource management (Add/Remove students, teachers, programs, subjects)
    - Attendance marking trigger (`/mark_attendance`)
- **[`attendance.py`](file:///home/shahzad/Desktop/Previous%20Data/Projects/Python%20Projects/Face%20Recognition%20Attendance%20Systems/v1.2/v1.2/attendance.py)**: Contains the `face_attendance(sub_id)` function, which:
    1. Loads student face encodings from the database.
    2. Initializes the webcam.
    3. Performs real-time face matching.
    4. Calls `mark_Attendance()` to log the data in SQLite.
- **[`schema.py`](file:///home/shahzad/Desktop/Previous%20Data/Projects/Python%20Projects/Face%20Recognition%20Attendance%20Systems/v1.2/v1.2/schema.py)**: Defines the SQLite database structure, including tables for `Admins`, `Teachers`, `Students`, `Programs`, `Subjects`, and `Attendance`.

---

## Frontend (React)

The frontend is a single-page application (SPA) built with React. It provides distinct dashboards for different user roles.

### Key Features
- **[`App.js`](file:///home/shahzad/Desktop/Previous%20Data/Projects/Python%20Projects/Face%20Recognition%20Attendance%20Systems/v1.2/v1.2/attendance_system/src/App.js)**: Manages authentication state and role-based routing.
- **Components**:
    - **`Admin_dashboard.js`**: Controls for managing teachers, students, programs, and subjects.
    - **`Teacher_dashboard.js`**: Interface for selecting subjects and initiating attendance marking.
    - **`StudentDashboard.js`**: View for students to check their attendance records.
    - **`mark_attendance.js`**: Trigger for the backend face recognition process.

---

## Database Schema

The system uses SQLite (`main_database.db`). The primary tables are:

| Table | Description |
| :--- | :--- |
| `Admins` | Stores admin credentials (hashed). |
| `Teachers` | Stores teacher profiles and login data. |
| `Students` | Stores student info, including name, roll no, and BLOB image data for recognition. |
| `Programs` | Categorizes students into academic programs. |
| `Subjects` | Defines courses associated with programs. |
| `Attendance` | Logs `st_id`, `sub_id`, `date`, `time`, and `status`. |

---

## Setup and Development

### Backend
1. Ensure Python 3.x is installed.
2. Install dependencies (e.g., `flask`, `flask-cors`, `face_recognition`, `opencv-python`, `numpy`).
3. Run the server:
   ```bash
   python app.py
   ```
   The backend will start at `http://localhost:5000`.

### Frontend
1. Navigate to the `attendance_system` directory.
2. Install Node.js dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`.
