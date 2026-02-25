import React, { useState } from 'react';
import axios from 'axios';
import FormData from 'form-data';

const MarkAttendance = (props) => {
  const data = props.props;
  console.log("MarkAttendance", data.role);
  const [sub_id, setSubjectId] = useState('');
  var bodyFormData = new FormData();
  bodyFormData.append("sub_id", sub_id);
  if(data.role === "teacher")
  {
    bodyFormData.append("teacher_id", data.teacherId); 
  }
  else if(data.role === "admin"){
    bodyFormData.append("admin_id", data.adminId);
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    axios({
      method: "post",
      url: "http://localhost:5000/mark_attendance",
      data: bodyFormData,
      headers: { "Content-Type": "multipart/form-data" },
    })
      .then(function (response) {
        //handle success
        alert(response.data.message);
        setSubjectId('');
        console.log(response);
      })
      .catch(function (response) {
        console.error('Error marking attendance:', response.data);
        alert('Please select correct subject id.');
      });
  }

  const containerStyle = {
    backgroundColor: '#f4f4f4',
    padding: '20px',
    borderRadius: '5px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    width: '400px',
    margin: '0 auto',
  };

  const h1Style = {
    marginBottom: '20px',
    textAlign: 'center',
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '5px',
    fontSize: '16px',
    marginBottom: '10px',
  };

  const buttonStyle = {
    width: '100%',
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  };

  const hoverButtonStyle = {
    backgroundColor: '#0056b3',
  };

  return (
    <div style={containerStyle}>
      <h1 style={h1Style}>Mark Attendance</h1>
      <form onSubmit={handleFormSubmit}>
        <label>
          Subject ID:
          <input
            type="text"
            style={inputStyle}
            value={sub_id}
            onChange={(e) => setSubjectId(e.target.value)}
            required
          />
        </label>
        <br />
        <button
          style={buttonStyle}
          onMouseEnter={(e) => e.target.style.backgroundColor = hoverButtonStyle.backgroundColor}
          onMouseLeave={(e) => e.target.style.backgroundColor = buttonStyle.backgroundColor}
          type="submit"
        >
          Mark Attendance
        </button>
      </form>
    </div>
  );
};

export default MarkAttendance;
