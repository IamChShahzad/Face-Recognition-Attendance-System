# Face Recognition Attendance System - Development Guide

This guide provides an overview of the project structure, core components, and development workflows for the Face Recognition Attendance System (v1.2).

## Project Overview
The Face Recognition Attendance System is a Flask-based web application that uses OpenCV and `face_recognition` libraries to automate attendance marking. It supports multiple roles (Admin, Teacher, Student) and manages programs, subjects, and student data using an SQLite database.

## Project Structure

```text
.
├── app.py                  # Main Flask application (routes, user management)
├── attendance.py           # Face recognition engine and attendance logic
├── config.py               # Configuration settings (Flask session, secret keys)
├── schema.py               # Database schema definitions and initialization
├── sql.py                  # SQL utility functions for student management
├── Programs.yml            # Auxiliary data/notes on programs and subjects
├── attendance_report.csv   # Generated attendance report
├── attendance_sheet.csv    # Temporary attendance data
├── main_database.db        # SQLite database file
├── templates/              # HTML templates for the web interface
│   ├── index.html          # Main login/dashboard page
│   └── attendance_result.html # Result page for attendance marking
└── flask_session/          # Directory for server-side session storage
```

## Core Components

### 1. Flask Application ([app.py](file:///home/shahzad/Desktop/Previous%20Data/Projects/Python%20Projects/Face%20Recognition%20Attendance%20Systems/v1.2/v1.2/app.py))
- **Routing**: Handles login, logout, adding/removing teachers/students/programs, and initiating attendance marking.
- **Authentication**: Uses `bcrypt` for password hashing and verification across Admin, Teacher, and Student roles.
- **Session Management**: Uses `flask_session` with filesystem storage for persistent sessions.

### 2. Face Recognition Engine ([attendance.py](file:///home/shahzad/Desktop/Previous%20Data/Projects/Python%20Projects/Face%20Recognition%20Attendance%20Systems/v1.2/v1.2/attendance.py))
- **Face Encoding**: Converts student images into 128-dimensional encodings using `face_recognition`.
- **Live Recognition**: Captures video from the webcam, detects faces, and compares them against known encodings.
- **Attendance Marking**: Automatically inserts records into the `Attendance` table when a match is found, preventing duplicate entries for the same day/subject.

### 3. Database Schema ([schema.py](file:///home/shahzad/Desktop/Previous%20Data/Projects/Python%20Projects/Face%20Recognition%20Attendance%20Systems/v1.2/v1.2/schema.py))
The system uses SQLite with the following key tables:
- `Admins`: Login credentials for administrators.
- `Teachers`: Information and credentials for teachers.
- `Students`: Student profiles, including `roll_no` and binary `pic` (blob) for face recognition.
- `Programs` & `Subjects`: Academic structure.
- `Teacher_Subjects`: Mapping of teachers to their assigned subjects.
- `Attendance`: Logs of student presence with timestamp and status.

## Common Workflows

### Marking Attendance
1. A teacher or admin initiates `/mark_attendance` via the UI.
2. The `face_attendance(sub_id)` function starts the webcam.
3. Upon face detection and name match, `mark_Attendance()` is called to update the database.

### Adding a Student
1. Send a POST request to `/add_student` with student details and a clear portrait image.
2. The image is stored as a BLOB in the `Students` table.
3. The recognition engine will automatically pick up the new student during the next attendance session.

## Dependencies
- `flask`, `flask-sqlalchemy`, `flask-session`, `flask-cors`
- `opencv-python` (cv2)
- `face-recognition`
- `numpy`
- `bcrypt`
- `sqlite3`
