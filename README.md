# Face Recognition Attendance System 🚀

[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white)](https://flask.palletsprojects.com/)
[![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)

A robust, full-stack biometric solution designed to automate attendance tracking using real-time face recognition. This system provides a seamless experience for educational institutions and corporate environments to manage attendance with high accuracy and minimal manual intervention.

---

## 📖 Table of Contents
- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Setup & Installation](#-setup--installation)
- [API Endpoints](#-api-endpoints)
- [Database Schema](#-database-schema)
- [Design Decisions](#-design-decisions)
- [Future Improvements](#-future-improvements)

---

## 🔍 Overview
The **Face Recognition Attendance System** leverages advanced computer vision to identify individuals and log their attendance automatically. By integrating a React frontend with a Flask backend and dlib-based face recognition, it eliminates common issues like buddy punching and manual entry errors.

---

## ✨ Key Features
- **👤 Role-Based Access Control**:
  - **Admin**: Manage teachers, students, programs, and subjects.
  - **Teacher**: Select classes and initiate real-time biometric attendance marking.
  - **Student**: Personalized dashboard to view attendance history.
- **📷 Real-Time Biometrics**: High-speed face matching using `face_recognition` (dlib) and OpenCV.
- **📊 Automated Reporting**: Instant generation of attendance reports in DB and downloadable formats.
- **🛠 Comprehensive Management**: Full CRUD operations for all system entities.
- **🔒 Secure Session Management**: Server-side sessions for authenticated users.

---

## 💻 Tech Stack
- **Frontend**: React.js, Modern CSS (Modular & Responsive).
- **Backend**: Flask (Python), Flask-Session, Flask-CORS.
- **Recognition Engine**: OpenCV, `face_recognition` (powered by dlib), NumPy.
- **Database**: SQLite (Relational storage with BLOB support for facial encodings).

---

## 🏗 Architecture
The system follows a classic **Client-Server Architecture**:

1. **Frontend (React)**: Handles user interaction and triggers the attendance process.
2. **REST API (Flask)**: Processes requests, handles authentication, and coordinates between the UI and the Recognition Engine.
3. **Recognition Engine**: Captures video frames from the webcam, encodes facial features, and compares them against the database.
4. **Database (SQLite)**: Stores persistent data and student biometric signatures.

---

## 📂 Project Structure
```bash
.
├── backend/               # Flask server and logic
│   ├── app.py             # Main Flask application
│   ├── attendance.py      # Face recognition logic
│   ├── schema.py          # DB schema & initialization
│   ├── sql.py             # SQL utility functions
│   ├── config.py          # Configuration
│   ├── main_database.db   # SQLite database
│   ├── templates/         # HTML templates (Flask)
│   ├── Programs.yml       # Program configuration
│   └── SubjectAssign.txt  # Subject assignments
├── frontend/              # React Application
│   ├── src/               # React source code
│   └── package.json       # Frontend dependencies
├── README.md              # Project documentation
├── LICENSE                # Project license
└── .gitignore             # Git exclusions
```

---

## 🚀 Setup & Installation

### Prerequisites
- Python 3.8+
- Node.js & npm
- C++ Compiler (Required for `dlib`)
- CMake (Required for building `dlib`)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install flask flask-cors flask-sqlalchemy flask-session bcrypt face_recognition opencv-python numpy dlib
   ```
4. Initialize the database:
   ```bash
   python schema.py
   ```
5. Run the server:
   ```bash
   python app.py
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the application:
   ```bash
   npm start
   ```

---

## 📡 API Endpoints (Quick Reference)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/login` | Authenticates users (Admin/Teacher/Student). |
| `POST` | `/mark_attendance` | Triggers the face recognition process for a specific subject. |
| `POST` | `/add_student` | Adds a new student with their biometric data (image). |
| `GET` | `/generate_reports` | Retrieves generated attendance reports. |
| `POST` | `/logout` | Terminates the current user session. |

---

## 🗃 Database Schema
The database (`main_database.db`) consists of several interconnected tables:
- **Admins/Teachers**: Authentication and profile data.
- **Students**: Identity details and facial BLOB data.
- **Programs/Subjects**: Academic hierarchy for organization.
- **Attendance**: Logs linking students to subjects with timestamps and status.

---

## 🧠 Design Decisions
- **Separation of Concerns**: Recognition logic is isolated in `attendance.py`, separate from API routing in `app.py`.
- **Modular Database Handling**: `sql.py` centralizes database operations for maintainability.
- **Validation & Error Handling**: Implemented robust checks for duplicate attendance and invalid biometric inputs.

---

## 🛠 Future Improvements
- [ ] Integration with IP cameras for remote monitoring.
- [ ] Advanced analytics dashboard with graphs and attendance trends.
- [ ] Mobile application for student notifications.
- [ ] Automated email/SMS alerts for low attendance.

---

## 📝 License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---
*Built with ❤️ for better attendance management.*
