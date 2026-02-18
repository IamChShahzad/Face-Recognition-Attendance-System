import React, { useState } from 'react';
import axios from 'axios';

const RemoveTeacher = () => {
  const [teacherId, setTeacherId] = useState('');

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/remove_teacher', { teacher_id: teacherId }, { withCredentials: true });
      alert(response.data.message);
      setTeacherId('');
    } catch (error) {
      console.error('Error removing teacher:', error);
      alert('Error removing teacher.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Remove Teacher</h1>
      <form style={{ marginTop: '20px', display: 'flex', flexDirection: 'column' }} onSubmit={handleFormSubmit}>
        <label style={{ marginBottom: '5px', color: '#333' }}>
          Teacher ID:
          <input
            type="text"
            value={teacherId}
            onChange={(e) => setTeacherId(e.target.value)}
            required
            style={{ padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }}
          />
        </label>
        <button style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: 'background-color 0.3s ease' }} type="submit">Remove Teacher</button>
      </form>
    </div>
  );
};

export default RemoveTeacher;
