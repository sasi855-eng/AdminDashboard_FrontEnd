import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, ShieldCheck } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  const cards = [
    {
      role: 'student',
      title: 'Student Portal',
      description: 'Access your details, view published results, and raise complaints seamlessly.',
      icon: <BookOpen size={48} className="text-blue-400" />,
      color: 'from-blue-500 to-cyan-400'
    },
    {
      role: 'faculty',
      title: 'Faculty Portal',
      description: 'Manage student marks, update academic records, and track performance.',
      icon: <Users size={48} className="text-purple-400" />,
      color: 'from-purple-500 to-pink-500'
    },
    {
      role: 'admin',
      title: 'Administrator',
      description: 'Calculate CGPAs with AI, manage complaints, and oversee university operations.',
      icon: <ShieldCheck size={48} className="text-emerald-400" />,
      color: 'from-emerald-500 to-teal-400'
    }
  ];

  return (
    <div className="landing-wrapper flex-center" style={{ minHeight: '100vh', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background decorations */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(79,70,229,0.3) 0%, rgba(15,23,42,0) 70%)', zIndex: -1 }} />
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(16,185,129,0.2) 0%, rgba(15,23,42,0) 70%)', zIndex: -1 }} />

      <nav className="navbar">
        <div className="container" style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="logo text-gradient" style={{ fontSize: '2rem' }}>UniConnect CMS</div>
        </div>
      </nav>

      <div className="container animate-fade-in" style={{ marginTop: '6rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: 1.2 }}>
          Welcome to the Future of <br/> <span className="text-gradient">University Management</span>
        </h1>
        <p style={{ color: 'var(--gray)', fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
          A unified, AI-powered platform for students, faculty, and administrators to connect and excel.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {cards.map((card, index) => (
            <div key={index} className="glass-card" style={{ transition: 'transform 0.3s ease, boxShadow 0.3s ease', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }} 
                 onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                 onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ marginBottom: '1.5rem', padding: '1.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }}>
                {card.icon}
              </div>
              <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>{card.title}</h2>
              <p style={{ color: 'var(--gray)', marginBottom: '2rem', flexGrow: 1 }}>{card.description}</p>
              <button 
                className={`btn btn-primary`} 
                style={{ width: '100%', background: `linear-gradient(135deg, ${card.color.split(' ')[0].replace('from-','')} 0%, ${card.color.split(' ')[1].replace('to-','')} 100%)` }}
                onClick={() => navigate(`/login?role=${card.role}`)}>
                Login as {card.role.charAt(0).toUpperCase() + card.role.slice(1)}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
