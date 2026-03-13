import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ studentId: '', subject: '', marksObtained: '', totalMarks: '', semester: '' });
  
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get('http://localhost:5000/api/faculty/students', { headers })
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const handleMarksSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/faculty/marks', form, { headers });
      alert('Marks submitted successfully!');
      setForm({ studentId: '', subject: '', marksObtained: '', totalMarks: '', semester: '' });
    } catch (err) {
      alert('Error submitting marks');
    }
  };

  return (
    <div>
      <nav className="navbar" style={{ position: 'relative', background: 'rgba(15, 23, 42, 0.8)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo text-gradient" style={{ backgroundImage: 'linear-gradient(135deg, #a855f7, #ec4899)' }}>Faculty Portal</div>
          <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="container animate-fade-in" style={{ marginTop: '3rem' }}>
        <h2 style={{ marginBottom: '2rem' }}>Enter Student Marks</h2>
        
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <form onSubmit={handleMarksSubmit}>
            <div className="form-group">
              <label className="form-label">Select Student</label>
              <select className="form-input" required value={form.studentId} onChange={e => setForm({...form, studentId: e.target.value})}>
                <option value="" disabled>Choose a student...</option>
                {students.map(s => (
                  <option key={s._id} value={s._id} style={{ color: 'black' }}>{s.name} ({s.email})</option>
                ))}
              </select>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Subject Name</label>
                <input type="text" className="form-input" required value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Semester</label>
                <input type="text" className="form-input" required value={form.semester} onChange={e => setForm({...form, semester: e.target.value})} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Marks Obtained</label>
                <input type="number" className="form-input" required value={form.marksObtained} onChange={e => setForm({...form, marksObtained: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Total Marks</label>
                <input type="number" className="form-input" required value={form.totalMarks} onChange={e => setForm({...form, totalMarks: e.target.value})} />
              </div>
            </div>
            
            <button className="btn btn-primary" style={{ width: '100%', background: 'var(--primary)' }}>Submit Marks Database</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
