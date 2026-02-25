import React from 'react';
import CheckAttendanceForm from './attendance_check';



const StudentDashboard = ({ handleLogout }) => {
  return (
    <div>
      <h1>Student Dashboard</h1>
      <button onClick={handleLogout}>Logout</button>
      <CheckAttendanceForm />
    </div>
  );
};

export default StudentDashboard;
