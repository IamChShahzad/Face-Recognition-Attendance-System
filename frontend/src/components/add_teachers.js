import React, { useState } from 'react';

const AddTeacherForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const formData = {
      username,
      password,
      name,
    };

    fetch('http://localhost:5000/add_teacher', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        console.log('Teacher added successfully:', data);
        setMessage('Teacher added successfully!');
        setUsername('');
        setPassword('');
        setName('');
      })
      .catch(error => {
        console.error('There was a problem adding the teacher:', error);
        setError('There was a problem adding the teacher.');
      });
  };

  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#f9f9f9' }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Add Teacher</h2>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form style={{ marginTop: '20px', display: 'flex', flexDirection: 'column' }} onSubmit={handleFormSubmit}>
        <label style={{ marginBottom: '5px', color: '#333' }}>Username:</label>
        <input style={{ padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }} type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />

        <label style={{ marginBottom: '5px', color: '#333' }}>Password:</label>
        <input style={{ padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }} type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

        <label style={{ marginBottom: '5px', color: '#333' }}>Name:</label>
        <input style={{ padding: '8px', marginBottom: '10px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }} type="text" value={name} onChange={(e) => setName(e.target.value)} required />

        <button style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: 'background-color 0.3s ease' }} type="submit">Add Teacher</button>
      </form>
    </div>
  );
};

export default AddTeacherForm;
