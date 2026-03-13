import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [activeTab, setActiveTab] = useState('details');
  const [results, setResults] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [detailsForm, setDetailsForm] = useState({ dob: '', department: '', contact: '', address: '' });
  const [complaintForm, setComplaintForm] = useState({ title: '', description: '' });
  
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    if (activeTab === 'results') {
      axios.get('http://localhost:5000/api/student/results', { headers }).then(res => setResults(res.data));
    } else if (activeTab === 'complaints') {
      axios.get('http://localhost:5000/api/student/complaints', { headers }).then(res => setComplaints(res.data));
    }
  }, [activeTab]);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const handleDetailsSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/student/details', detailsForm, { headers });
      const updatedUser = res.data.user;
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      alert('Details saved effectively!');
    } catch (err) {
      alert('Error saving details');
    }
  };

  const handleComplaintSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/student/complaints', complaintForm, { headers });
      setComplaintForm({ title: '', description: '' });
      alert('Complaint raised successfully!');
      setActiveTab(''); setActiveTab('complaints'); // trigger refetch
    } catch (err) {
      alert('Error raising complaint');
    }
  };

  if (!user.detailsSubmitted) {
    return (
      <div className="flex-center animate-fade-in" style={{ minHeight: '100vh', flexDirection: 'column' }}>
        <div className="glass-card" style={{ width: '100%', maxWidth: '500px' }}>
          <h2 className="text-gradient" style={{ marginBottom: '1rem' }}>Welcome, {user.name}!</h2>
          <p style={{ color: 'var(--gray)', marginBottom: '2rem' }}>Please complete your profile details to continue.</p>
          <form onSubmit={handleDetailsSubmit}>
            <div className="form-group"><label className="form-label">Date of Birth</label><input type="date" className="form-input" required onChange={e => setDetailsForm({...detailsForm, dob: e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Department</label><input type="text" className="form-input" required onChange={e => setDetailsForm({...detailsForm, department: e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Contact Number</label><input type="text" className="form-input" required onChange={e => setDetailsForm({...detailsForm, contact: e.target.value})} /></div>
            <div className="form-group"><label className="form-label">Address</label><textarea className="form-input" rows="3" required onChange={e => setDetailsForm({...detailsForm, address: e.target.value})} /></div>
            <button className="btn btn-primary" style={{ width: '100%' }}>Save Details</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div>
      <nav className="navbar" style={{ position: 'relative', background: 'rgba(15, 23, 42, 0.8)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="logo text-gradient">Student Portal</div>
          <button className="btn btn-outline" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <div className="container animate-fade-in" style={{ marginTop: '3rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
          <button className={`btn ${activeTab === 'details' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('details')}>My Details</button>
          <button className={`btn ${activeTab === 'results' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('results')}>View Results</button>
          <button className={`btn ${activeTab === 'complaints' ? 'btn-primary' : 'btn-outline'}`} onClick={() => setActiveTab('complaints')}>Complaints</button>
        </div>

        <div className="glass-card">
          {activeTab === 'details' && (
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Personal Information</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', color: 'var(--gray)' }}>
                <div><strong>Name:</strong> <span style={{ color: 'white' }}>{user.name}</span></div>
                <div><strong>Email:</strong> <span style={{ color: 'white' }}>{user.email}</span></div>
                <div><strong>DOB:</strong> <span style={{ color: 'white' }}>{user.details?.dob}</span></div>
                <div><strong>Department:</strong> <span style={{ color: 'white' }}>{user.details?.department}</span></div>
                <div><strong>Contact:</strong> <span style={{ color: 'white' }}>{user.details?.contact}</span></div>
                <div style={{ gridColumn: '1 / -1' }}><strong>Address:</strong> <span style={{ color: 'white' }}>{user.details?.address}</span></div>
              </div>
            </div>
          )}

          {activeTab === 'results' && (
            <div>
              <h2 style={{ marginBottom: '1.5rem' }}>Academic Results</h2>
              {results.length === 0 ? <p style={{ color: 'var(--gray)' }}>No results published yet.</p> : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                        <th style={{ padding: '1rem 0' }}>Subject</th>
                        <th>Semester</th>
                        <th>Marks Obtained</th>
                        <th>Total Marks</th>
                        <th>Faculty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((r, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          <td style={{ padding: '1rem 0' }}>{r.subject}</td>
                          <td>{r.semester}</td>
                          <td style={{ color: 'var(--secondary)' }}>{r.marksObtained}</td>
                          <td>{r.totalMarks}</td>
                          <td>{r.facultyId?.name || 'N/A'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'complaints' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <h3 style={{ marginBottom: '1rem', color: 'var(--danger)' }}>Raise a Complaint</h3>
                <form onSubmit={handleComplaintSubmit}>
                  <div className="form-group"><input type="text" className="form-input" placeholder="Complaint Title" value={complaintForm.title} onChange={e => setComplaintForm({...complaintForm, title: e.target.value})} required /></div>
                  <div className="form-group"><textarea className="form-input" rows="4" placeholder="Describe your struggle..." value={complaintForm.description} onChange={e => setComplaintForm({...complaintForm, description: e.target.value})} required /></div>
                  <button className="btn btn-primary" style={{ background: 'var(--danger)' }}>Submit Complaint</button>
                </form>
              </div>
              <div>
                <h3 style={{ marginBottom: '1rem' }}>My Past Complaints</h3>
                {complaints.length === 0 ? <p style={{ color: 'var(--gray)' }}>No complaints recorded.</p> : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {complaints.map((c, i) => (
                      <div key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', borderLeft: `4px solid ${c.status === 'Resolved' ? 'var(--secondary)' : 'var(--danger)'}` }}>
                        <h4 style={{ marginBottom: '0.5rem' }}>{c.title}</h4>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray)', marginBottom: '0.5rem' }}>{c.description}</p>
                        <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>Status: {c.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
