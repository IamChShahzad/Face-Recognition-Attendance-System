import React, { useState } from 'react';

import axios from 'axios';

const Login = ({ setSession }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:5000/login', { username, password },{withCredentials: true});
      setSession({username: response.data.username, role: response.data.role});
    } catch (error) {
      alert('Invalid credentials');
    }
  };

  return (
    <div>
      <h2 >Login Page</h2>
    <form onSubmit={handleSubmit}>
      <div>
        <label>Username:</label>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
      </div>
      <div>
        <label>Password:</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button type="submit">Login</button>
    </form>
    </div>
  );
};

export default Login;
