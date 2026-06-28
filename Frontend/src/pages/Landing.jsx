import React from 'react';
import Navbar from '../features/interview/components/Navbar';
import Hero from '../features/interview/components/Hero';
import { useNavigate } from 'react-router';
import { useAuth } from '../features/auth/hooks/useAuth';

const Landing = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleGetStarted = () => {
        if (user) {
            navigate('/dashboard');
        } else {
            navigate('/login');
        }
    };

    return (
        <div className="landing-page" style={{ backgroundColor: '#0d1117', minHeight: '100vh', fontFamily: "'Inter', sans-serif" }}>
            <Navbar />
            <div style={{ paddingTop: '80px' }}>
                <Hero onGetStarted={handleGetStarted} />
            </div>

            {/* Additional Landing Content */}
            <section style={featuresStyle}>
                <div style={containerStyle}>
                    <h2 style={sectionTitleStyle}>Why Choose <span style={{ color: '#ff2d78' }}>AI Interview Helper?</span></h2>
                    <div style={gridStyle}>
                        <div style={featureCardStyle} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <h3 style={{ color: '#ff2d78', marginBottom: '15px' }}>AI Analysis</h3>
                            <p style={{ lineHeight: '1.6' }}>Our advanced models analyze job descriptions to find exactly what recruiters are looking for.</p>
                        </div>
                        <div style={featureCardStyle} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <h3 style={{ color: '#ff2d78', marginBottom: '15px' }}>Smart Reports</h3>
                            <p style={{ lineHeight: '1.6' }}>Receive comprehensive strategy reports tailored to your unique professional background.</p>
                        </div>
                        <div style={featureCardStyle} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
                            <h3 style={{ color: '#ff2d78', marginBottom: '15px' }}>Real-time Feedback</h3>
                            <p style={{ lineHeight: '1.6' }}>Perfect your pitch with AI-driven insights on your experience and skills matching.</p>
                        </div>
                    </div>
                </div>
            </section>

            <footer style={footerStyle}>
                <p>&copy; 2026 AI Interview Helper. All rights reserved.</p>
            </footer>
        </div>
    );
};

const featuresStyle = {
    padding: '80px 20px',
    color: '#e6edf3',
    textAlign: 'center'
};

const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto'
};

const sectionTitleStyle = {
    fontSize: '2.5rem',
    marginBottom: '50px',
    fontWeight: '700'
};

const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    marginTop: '40px'
};

const featureCardStyle = {
    padding: '40px',
    backgroundColor: '#161b22',
    border: '1px solid #2a3348',
    borderRadius: '16px',
    transition: 'transform 0.3s ease'
};

const footerStyle = {
    padding: '40px 20px',
    textAlign: 'center',
    color: '#7d8590',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)'
};

export default Landing;
