import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState('calculate');
  
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    if (activeTab === 'complaints') {
      axios.get('http://localhost:5000/api/admin/complaints', { headers }).then(res => setComplaints(res.data));
    } else if (activeTab === 'calculate') {
      axios.get('http://localhost:5000/api/admin/students', { headers }).then(res => setStudents(res.data));
    }
  }, [activeTab]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const calculateResult = async (studentId, studentName) => {
    try {
      const btn = document.getElementById(`btn-${studentId}`);
      if(btn) btn.innerHTML = 'Calculating...';
      
      const res = await axios.post('http://localhost:5000/api/admin/calculate-result', { studentId }, { headers });
      
      alert(`Result for ${studentName}:\n\nCGPA: ${res.data.cgpa}\nStatus: ${res.data.status}\nSummary: ${res.data.summary}`);
      if(btn) btn.innerHTML = 'Calculate AI Result';
    } catch (err) {
      alert(err.response?.data?.message || 'Error occurred during AI calculation.');
      const btn = document.getElementById(`btn-${studentId}`);
      if(btn) btn.innerHTML = 'Calculate AI Result';
    }
  };

  return (
    <div>
      <nav className="navbar" style={{ position: 'relative', background: 'rgba(15, 23, 42, 0.8)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo text-gradient" style={{ backgroundImage: 'linear-gradient(135deg, #10b981, #14b8a6)' }}>Admin Portal</div>
          <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="container animate-fade-in" style={{ marginTop: '3rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button className={`btn ${activeTab === 'calculate' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('calculate')}>AI Results Calculation</button>
          <button className={`btn ${activeTab === 'complaints' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('complaints')}>Student Complaints</button>
        </div>

        <div className="glass-card">
          {activeTab === 'calculate' && (
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Calculate Student CGPAs via Gemini AI</h2>
              {students.length === 0 ? <p style={{ color: 'var(--gray)' }}>No students enrolled.</p> : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                  {students.map(s => (
                    <div key={s._id} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px' }}>
                      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{s.name}</h3>
                      <p style={{ color: 'var(--gray)', fontSize: '0.875rem', marginBottom: '1rem' }}>{s.email}</p>
                      <button id={`btn-${s._id}`} className="btn btn-primary" style={{ width: '100%', background: 'linear-gradient(135deg, #10b981, #14b8a6)' }} onClick={() => calculateResult(s._id, s.name)}>
                        Calculate AI Result
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'complaints' && (
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Review Complaints</h2>
              {complaints.length === 0 ? <p style={{ color: 'var(--gray)' }}>No active complaints.</p> : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {complaints.map(c => (
                    <div key={c._id} style={{ background: 'rgba(255,255,255,0.05)', padding: '1.5rem', borderRadius: '12px', borderLeft: '4px solid var(--danger)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <h3 style={{ fontSize: '1.25rem' }}>{c.title}</h3>
                        <span style={{ fontSize: '0.875rem', color: 'var(--gray)' }}>By: {c.studentId?.name || 'Unknown'}</span>
                      </div>
                      <p style={{ color: 'var(--text-main)', marginBottom: '1rem', lineHeight: '1.5' }}>{c.description}</p>
                      <button className="btn btn-outline" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>Mark Resolved</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
