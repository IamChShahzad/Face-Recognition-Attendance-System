import React, { useState } from 'react';
import GenerateReports from './generate_reports';

const CheckAttendanceForm = () => {
  const [st_id, setStId] = useState('');
  const [attendanceData, setAttendanceData] = useState([]);
  const [error, setError] = useState('');

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('st_id', st_id);

    fetch('http://localhost:5000/check_attendance', {
      method: 'POST',
      body: formData
    })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(data => {
      console.log('Attendance data:', data);
      setAttendanceData(data.attendance_data);
    })
    .catch(error => {
      console.error('There was a problem checking attendance:', error);
      setError('There was a problem checking attendance');
    });
  };

  const containerStyle = {
    backgroundColor: '#f4f4f4',
    padding: '20px',
    borderRadius: '5px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    width: '400px',
    margin: '0 auto',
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

  return (
    <div style={containerStyle}>
      <h2 style={{ textAlign: 'center' }}>Check Attendance</h2>
      {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
      <form onSubmit={handleFormSubmit}>
        <label style={{ display: 'block' }}>Student ID Number:</label>
        <input type="text" style={inputStyle} value={st_id} onChange={(e) => setStId(e.target.value)} required /><br />
        <button type="submit" style={buttonStyle}>Check Attendance</button>
        {attendanceData.length > 0 && <GenerateReports attendanceData={attendanceData} />}
      </form>
      <div style={{ marginTop: '20px' }}>
        <h3 style={{ textAlign: 'center' }}>Attendance Data:</h3>
        <ul style={{ listStyleType: 'none', padding: '0', margin: '0' }}>
          {attendanceData.map((attendance, index) => (
            <li key={index} style={{ marginBottom: '10px', borderBottom: '1px solid #ccc', paddingBottom: '5px' }}>
              <span style={{ fontWeight: 'bold' }}>Date:</span> {attendance.date}, <span style={{ fontWeight: 'bold' }}>Time:</span> {attendance.time}, <span style={{ fontWeight: 'bold' }}>Status:</span> {attendance.status}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CheckAttendanceForm;
