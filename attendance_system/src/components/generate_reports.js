import React from 'react';
import axios from 'axios';

const GenerateReports = ({ attendanceData }) => {
  const generateReport = async () => {
    try {
      const response = await axios.post('http://localhost:5000/generate_reports', { attendance_data: attendanceData });
      alert(response.data.message);
     
    } catch (error) {
      console.error('Error generating report:', error);
      alert('Error generating report.');
    }
  };

  return (
    <div>
      <button onClick={generateReport}>Generate Report</button>
    </div>
  );
};

export default GenerateReports;
