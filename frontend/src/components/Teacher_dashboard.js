import React, { useState } from 'react';
import MarkAttendance from './mark_attendance';
import CheckAttendanceForm from './attendance_check';

const TeacherDashboard = ({ props }) => {
  const [isMarkAttendanceOpen, setIsMarkAttendanceOpen] = useState(false);
  const [isCheckAttendanceOpen, setIsCheckAttendanceOpen] = useState(false);

  const openMarkAttendance = () => {
    setIsMarkAttendanceOpen(true);
    setIsCheckAttendanceOpen(false); // Close Check Attendance if open
  };

  const openCheckAttendance = () => {
    setIsCheckAttendanceOpen(true);
    setIsMarkAttendanceOpen(false); // Close Mark Attendance if open
  };

  const closeMarkAttendance = () => {
    setIsMarkAttendanceOpen(false);
  };

  return (
    <div>
      <nav style={navStyle}>
        <div className="navbar" style={navbarStyle}>
          <h1 style={{ color: 'white' }}>Teacher Dashboard</h1>
          <button onClick={props.handleLogout} style={buttonStyle}>Logout</button>
        </div>
      </nav>

      <div style={modalContainerStyle}>
        <button onClick={openMarkAttendance} style={modalButtonStyle}>Mark Attendance</button>
        <button onClick={openCheckAttendance} style={modalButtonStyle}>Check Attendance</button>
      </div>

      {isMarkAttendanceOpen && (
        <div>
          <MarkAttendance props={props.session} />
          <div style={closeButtonContainerStyle}>
            <button onClick={closeMarkAttendance} style={closeButtonStyle}>Close</button>
          </div>
        </div>
      )}
      {isCheckAttendanceOpen && (
        <div>
          <CheckAttendanceForm />
          <div style={closeButtonContainerStyle}>
            <button onClick={closeMarkAttendance} style={closeButtonStyle}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// Inline styles for the nav element, navbar, and button remain the same as before

// Additional styles for the modal container
const modalContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  marginTop: '20px',
};

// Inline styles for the button within the modal container
const modalButtonStyle = {
  background: '#0ef',
  border: 'none',
  borderRadius: '5px',
  padding: '10px 20px',
  color: '#1f293a',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginRight: '10px',
};

const navStyle = {
  background: '#000',
};

// Inline styles for the navbar
const navbarStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  background: '#1f293a',
  padding: '10px 20px',
};

// Inline styles for the button
const buttonStyle = {
  background: '#0ef',
  border: 'none',
  borderRadius: '5px',
  padding: '10px 20px',
  color: '#1f293a',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'background-color 0.3s ease, color 0.3s ease', // Adding transition for background-color and color
};

// Hover effect for the button
buttonStyle[':hover'] = {
  background: '#0cf',
  color: '#000', // Changing text color on hover
};

// Styles for the close button container
const closeButtonContainerStyle = {
  position: 'fixed',
  top: '170px',
  left: '60%',
  transform: 'translateX(-50%)',
};

// Styles for the close button
const closeButtonStyle = {
  background: '#007bff',
  border: 'none',
  borderRadius: '5px',
  padding: '5px 10px',
  color: '#333',
  fontWeight: 'bold',
  cursor: 'pointer',
};

export default TeacherDashboard;
