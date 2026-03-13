import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const AuthPages = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const role = searchParams.get('role') || 'student';

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = `${role.charAt(0).toUpperCase() + role.slice(1)} Login - UniConnect`;
  }, [role]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      // Backend automatically registers on login if name is provided and user doesn't exist
      // If logging in normally, name is empty so it just logs in
      const payload = { ...formData, role };
      if (isLogin) delete payload.name; // Don't send name if just logging in

      const res = await axios.post('http://localhost:5000/api/auth/login', payload);
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      navigate(`/${role}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-center animate-fade-in" style={{ minHeight: '100vh', flexDirection: 'column', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '10%', left: '20%', width: '30%', height: '30%', background: 'radial-gradient(circle, rgba(79,70,229,0.2) 0%, rgba(15,23,42,0) 70%)', zIndex: -1 }} />

      <div className="glass-card" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '0.5rem', fontSize: '2rem' }} className="text-gradient">
          {role.charAt(0).toUpperCase() + role.slice(1)} Portal
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--gray)', marginBottom: '2rem' }}>
          {isLogin ? 'Welcome back! Please login.' : 'First time? Register your account.'}
        </p>

        {error && <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid rgba(239, 68, 68, 0.3)', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className="form-input" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" placeholder="you@university.edu" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Complete Registration')}
          </button>
        </form>

        <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--gray)' }}>
          {isLogin ? "First time logging in? " : "Already have an account? "}
          <button className="text-gradient" style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register Here" : "Login Here"}
          </button>
        </div>
        
        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <button className="text-gradient" onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}>← Back to Home</button>
        </div>
      </div>
    </div>
  );
};

export default AuthPages;
