import React, { useState } from 'react';

const AddStudentForm = () => {
    const [name, setName] = useState('');
    const [rollNo, setRollNo] = useState('');
    const [programId, setProgramId] = useState('');
    const [status, setStatus] = useState(false);
    const [picture, setPicture] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleFormSubmit = (event) => {
        event.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('roll_no', rollNo);
        formData.append('program_id', programId);
        formData.append('status', status);
        formData.append('picture', picture);

        fetch('http://localhost:5000/add_student', {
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
                console.log('Student added successfully:', data);
                setMessage('Student added successfully!')
                // Reset form fields or perform any other action upon successful addition
                setName('');
                setRollNo('');
                setProgramId('');
                setStatus(false);
                setPicture(null);
            })
            .catch(error => {
                console.error('There was a problem adding the student:', error);
                setError('There was a problem adding the student');
            });
    };

    return (
        <div style={formContainerStyle}>
            <h2 style={headingStyle}>Add Student</h2>
            {message && <p style={successMessageStyle}>{message}</p>}
            {error && <p style={errorMessageStyle}>{error}</p>}
            <form onSubmit={handleFormSubmit} style={formStyle}>
                <div style={formGroupStyle}>
                    <label style={labelStyle}>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>
                <div style={formGroupStyle}>
                    <label style={labelStyle}>Roll Number:</label>
                    <input
                        type="text"
                        value={rollNo}
                        onChange={(e) => setRollNo(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>
                <div style={formGroupStyle}>
                    <label style={labelStyle}>Program ID:</label>
                    <input
                        type="text"
                        value={programId}
                        onChange={(e) => setProgramId(e.target.value)}
                        required
                        style={inputStyle}
                    />
                </div>
                <div style={formGroupStyle}>
                    <label style={labelStyle}>Status:</label>
                    <input
                        type="checkbox"
                        checked={status}
                        onChange={(e) => setStatus(e.target.checked)}
                        style={checkboxStyle}
                    />
                </div>
                <div style={formGroupStyle}>
                    <label style={labelStyle}>Picture:</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setPicture(e.target.files[0])}
                        required
                        style={fileInputStyle}
                    />
                </div>
                <input type="submit" value="Add Student" style={submitButtonStyle} />
            </form>
        </div>
    );
};

const formContainerStyle = {
    maxWidth: '500px',
    margin: '0 auto',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '10px',
    backgroundColor: '#f9f9f9',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)'
};

const headingStyle = {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333'
};

const successMessageStyle = {
    color: 'green',
    textAlign: 'center',
    marginBottom: '20px'
};

const errorMessageStyle = {
    color: 'red',
    textAlign: 'center',
    marginBottom: '20px'
};

const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
};

const formGroupStyle = {
    display: 'flex',
    flexDirection: 'column'
};

const labelStyle = {
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#555'
};

const inputStyle = {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '5px',
    border: '1px solid #ccc'
};

const checkboxStyle = {
    width: '20px',
    height: '20px'
};

const fileInputStyle = {
    padding: '5px'
};

const submitButtonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    borderRadius: '5px',
    border: 'none',
    backgroundColor: '#0ef',
    color: '#1f293a',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease, color 0.3s ease'
};

submitButtonStyle[':hover'] = {
    backgroundColor: '#0cf',
    color: '#000'
};

export default AddStudentForm;
