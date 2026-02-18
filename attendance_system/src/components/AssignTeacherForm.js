import React, { useState } from 'react';

const AssignTeacherForm = () => {
    const [teacherId, setTeacherId] = useState('');
    const [subjectId, setSubjectId] = useState('');
    const [programId, setProgramId] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleFormSubmit = (event) => {
        event.preventDefault();
        const formData = {
            teacher_id: teacherId,
            subject_id: subjectId,
            program_id: programId,
        };

        fetch('http://localhost:5000/assign_teacher', {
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
                console.log('Teacher assigned successfully:', data);
                setMessage('Teacher assigned successfully!');
                setTeacherId('');
                setSubjectId('');
                setProgramId('');
            })
            .catch(error => {
                console.error('There was a problem assigning the teacher:', error);
                setError('There was a problem assigning the teacher.');
            });
    };

    return (
        <div style={{ maxWidth: '400px', margin: 'auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', background: '#f5f5f5' }}>
            <h2 style={{ textAlign: 'center', color: '#333' }}>Assign Subject to Teacher</h2>
            {message && <p style={{ color: 'green', textAlign: 'center' }}>{message}</p>}
            {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
            <form onSubmit={handleFormSubmit}>
                <label style={{ display: 'block', marginBottom: '10px', color: '#333' }}>Teacher ID:
                    <input type="text" value={teacherId} onChange={(e) => setTeacherId(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }} />
                </label>
                <label style={{ display: 'block', marginBottom: '10px', color: '#333' }}>Subject ID:
                    <input type="text" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }} />
                </label>
                <label style={{ display: 'block', marginBottom: '10px', color: '#333' }}>Program ID:
                    <input type="text" value={programId} onChange={(e) => setProgramId(e.target.value)} required style={{ display: 'block', width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }} />
                </label>
                <button type="submit" style={{ display: 'block', width: '100%', padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', transition: 'background-color 0.3s ease' }}>Assign Teacher</button>
            </form>
        </div>
    );
};

export default AssignTeacherForm;
