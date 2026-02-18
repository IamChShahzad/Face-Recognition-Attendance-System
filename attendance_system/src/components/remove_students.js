import React, { useState } from 'react';

const RemoveStudentForm = () => {
  const [studentId, setStudentId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('student_id', studentId);

    fetch('http://127.0.0.1:5000/remove_student', {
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
      console.log('Student removed successfully:', data);
      setMessage('Student removed successfully');
      // Reset form fields
      setStudentId('');
    })
    .catch(error => {
      console.error('There was a problem removing the student:', error);
      setError('There was a problem removing the student');
    });
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Remove Student</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form style={{ marginTop: '20px', display: 'flex', flexDirection: 'column' }} onSubmit={handleFormSubmit}>
        <label style={{ marginBottom: '5px', color: '#333' }}>Student ID:</label>
        <input style={{ padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }} type="text" value={studentId} onChange={(e) => setStudentId(e.target.value)} required />
        <button style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: 'background-color 0.3s ease' }} type="submit">Remove Student</button>
      </form>
    </div>
  );
};

export default RemoveStudentForm;
