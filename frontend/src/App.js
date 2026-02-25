import React, { useState } from 'react';
import axios from 'axios';
import Login from './components/Login';
import AdminDashboard from './components/Admin_dashboard';
import TeacherDashboard from './components/Teacher_dashboard';
import StudentDashboard from './components/StudentDashboard';





const App = () => {
  const [session, setSession] = useState(null);

  // useEffect(() => {
  //   const checkSession = async () => {
  //     try {
  //       const response = await axios.get('http://127.0.0.1:5000/session');
  //       setSession(response.data.username);
  //     } catch {
  //       setSession(null);
  //     }
  //   };

  //   checkSession();
  // }, []);

  const handleLogout = async () => {
    await axios.post('http://127.0.0.1:5000/logout');
    setSession(null);
  };

  return (
    <div>
      {session ? (
        <div>
          {session.role === 'admin' && <AdminDashboard props={{handleLogout, session}}/>}
          {session.role === 'teacher' && <TeacherDashboard props={{handleLogout, session}}/>}
          {session.role === 'student' && <StudentDashboard handleLogout={handleLogout}/>}
        </div>
      ) : (
        <Login setSession={setSession} />
      )}
    </div>
  );
};

export default App;
