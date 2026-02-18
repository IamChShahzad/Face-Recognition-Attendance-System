import React, { useState } from 'react';
import axios from 'axios';

const AddSubject = () => {
  const [pid, setPid] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState(true);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/add_subject', { pid, name, status }, { withCredentials: true });
      alert(response.data.message);
      setPid('');
      setName('');
      setStatus(true);
    } catch (error) {
      console.error('Error adding subject:', error);
      alert('Error adding subject.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', background: '#f5f5f5' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Add Subject</h1>
      <form onSubmit={handleFormSubmit}>
        <label style={{ display: 'block', marginBottom: '10px', color: '#333' }}>
          Program ID:
          <input
            type="text"
            value={pid}
            onChange={(e) => setPid(e.target.value)}
            required
            style={{ display: 'block', width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }}
          />
        </label>
        <label style={{ display: 'block', marginBottom: '10px', color: '#333' }}>
          Name:
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ display: 'block', width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }}
          />
        </label>
        <label style={{ marginBottom: '10px', color: '#333' }}>
          <input
            type="checkbox"
            checked={status}
            onChange={(e) => setStatus(e.target.checked)}
          />
          Active
        </label>
        <button style={{ display: 'block', width: '100%', padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: 'background-color 0.3s ease' }} type="submit">Add Subject</button>
      </form>
    </div>
  );
};

export default AddSubject;
