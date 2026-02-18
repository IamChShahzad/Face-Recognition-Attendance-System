import React, { useState } from 'react';
import Modal from 'react-modal';  // Make sure to install react-modal: npm install react-modal
import MarkAttendance from './mark_attendance';
import CheckAttendanceForm from './attendance_check';
import AddStudentForm from './add_students';
import RemoveStudentForm from './remove_students';
import AddTeacherForm from './add_teachers';
import AssignTeacherForm from './AssignTeacherForm';
import AddSubject from './add_subjects';
import AddProgram from './add_programs';
import RemoveTeacher from './remove_teacher';

const AdminDashboard = ({ props }) => {
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [activeComponent, setActiveComponent] = useState(null);

  const openModal = (component) => {
    setActiveComponent(component);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
    setActiveComponent(null);
  };

  const renderComponent = () => {
    switch(activeComponent) {
      case 'MarkAttendance':
        return <MarkAttendance props={props.session} />;
      case 'CheckAttendanceForm':
        return <CheckAttendanceForm />;
      case 'AddStudentForm':
        return <AddStudentForm />;
      case 'RemoveStudentForm':
        return <RemoveStudentForm />;
      case 'AddTeacherForm':
        return <AddTeacherForm />;
      case 'RemoveTeacher':
        return <RemoveTeacher />;
      case 'AddSubject':
        return <AddSubject />;
      case 'AddProgram':
        return <AddProgram />;
      case 'AssignTeacherForm':
        return <AssignTeacherForm />;
      default:
        return null;
    }
  };

  return (
    <div>
      <nav style={navStyle}>
        <div className="navbar" style={navbarStyle}>
          <h1 style={{color:'white'}}>Admin Dashboard</h1>
          <button onClick={props.handleLogout} style={buttonStyle}>Logout</button>
        </div>
      </nav>
      <div style={buttonContainerStyle}>
        <button style={buttonStyle} onClick={() => openModal('MarkAttendance')}>Mark Attendance</button>
        <button style={buttonStyle} onClick={() => openModal('CheckAttendanceForm')}>Check Attendance</button>
        <button style={buttonStyle} onClick={() => openModal('AddStudentForm')}>Add Student</button>
        <button style={buttonStyle} onClick={() => openModal('RemoveStudentForm')}>Remove Student</button>
        <button style={buttonStyle} onClick={() => openModal('AddTeacherForm')}>Add Teacher</button>
        <button style={buttonStyle} onClick={() => openModal('RemoveTeacher')}>Remove Teacher</button>
        <button style={buttonStyle} onClick={() => openModal('AddSubject')}>Add Subject</button>
        <button style={buttonStyle} onClick={() => openModal('AddProgram')}>Add Program</button>
        <button style={buttonStyle} onClick={() => openModal('AssignTeacherForm')}>Assign Teacher</button>
      </div>
      
      <Modal isOpen={modalIsOpen} onRequestClose={closeModal} style={modalStyles}>
        <button onClick={closeModal} style={modalButtonStyle}>Close</button>
        {renderComponent()}
      </Modal>
    </div>
  );
};

// Inline styles for the nav element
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

// Container style for buttons
const buttonContainerStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '10px',
  padding: '20px',
};

// Modal styles
const modalStyles = {
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
    maxHeight: '80vh',
    overflowY: 'auto',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
};

// Style for the modal close button
const modalButtonStyle = {
  background: '#0ef',
  border: 'none',
  borderRadius: '5px',
  padding: '10px 20px',
  color: '#1f293a',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'background-color 0.3s ease, color 0.3s ease',
  marginBottom: '20px',
};

export default AdminDashboard;
