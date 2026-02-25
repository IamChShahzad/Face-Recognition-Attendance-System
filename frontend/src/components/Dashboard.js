import React from 'react';

const Dashboard = ({ session, handleLogout }) => {
  return (
    <div>
      <h1>Welcome, {session}!</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Dashboard;
