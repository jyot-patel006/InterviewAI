import React from 'react';
import { useAuth } from '../../auth/hooks/useAuth';
import { useNavigate } from 'react-router';
import '../../../style/button.scss';

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar__container">
        <div className="navbar__logo" onClick={() => navigate(user ? '/dashboard' : '/')}>
          <div className="logo-badge">AI</div>
          <span className="logo-text">Interview<span className="accent">Helper</span></span>
        </div>

        <div className="navbar__menu">
          {user ? (
            <div className="navbar__user">
              <button onClick={() => navigate('/dashboard')} className="nav-link nav-link--active">Dashboard</button>
              <div className="user-profile">
                <span className="user-initial">{(user.name?.[0] || user.username?.[0] || 'U').toUpperCase()}</span>
              </div>
              <button
                className="logout-btn"
                onClick={async () => {
                  await handleLogout();
                  navigate('/');
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="navbar__auth">
              <button onClick={() => navigate('/login')} className="nav-link">Log In</button>
              <button onClick={() => navigate('/register')} className="register-btn">
                <span>Get Started</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 72px;
          background: rgba(13, 17, 23, 0.75);
          backdrop-filter: blur(16px) saturate(180%);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .navbar__container {
          width: 100%;
          max-width: 1300px;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .navbar__logo {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          cursor: pointer;
          transition: transform 0.2s ease;
        }

        .navbar__logo:hover {
            transform: scale(1.02);
        }

        .logo-badge {
          background: linear-gradient(135deg, #ff2d78 0%, #ff6b9d 100%);
          color: white;
          padding: 0.25rem 0.7rem;
          border-radius: 8px;
          font-weight: 800;
          font-size: 0.85rem;
          box-shadow: 0 4px 12px rgba(255, 45, 120, 0.3);
          letter-spacing: 0.05em;
        }

        .logo-text {
          font-weight: 700;
          font-size: 1.35rem;
          color: #f0f6fc;
          letter-spacing: -0.01em;
        }

        .accent {
          color: #ff2d78;
          font-weight: 800;
        }

        .navbar__menu {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link {
          background: none;
          border: none;
          color: #8b949e;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link:hover {
          color: #f0f6fc;
        }

        .nav-link::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            width: 0;
            height: 2px;
            background: #ff2d78;
            transition: all 0.3s ease;
            transform: translateX(-50%);
            border-radius: 2px;
        }

        .nav-link:hover::after, .nav-link--active::after {
            width: 100%;
        }

        .nav-link--active {
            color: #f0f6fc;
        }

        .navbar__user, .navbar__auth {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .user-profile {
            padding: 2px;
            background: linear-gradient(135deg, rgba(255, 45, 120, 0.3), rgba(255, 107, 157, 0.3));
            border-radius: 50%;
        }

        .user-initial {
          width: 36px;
          height: 36px;
          background: #161b22;
          color: #ff2d78;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1rem;
          border: 1px solid rgba(255, 45, 120, 0.2);
        }

        .register-btn {
            background: #ff2d78;
            color: white;
            border: none;
            padding: 0.7rem 1.4rem;
            border-radius: 100px;
            font-weight: 700;
            font-size: 0.95rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.6rem;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            box-shadow: 0 4px 15px rgba(255, 45, 120, 0.25);
        }

        .register-btn:hover {
            transform: translateY(-2px);
            background: #ff4d91;
            box-shadow: 0 8px 25px rgba(255, 45, 120, 0.4);
        }

        .logout-btn {
            background: rgba(255, 255, 255, 0.05);
            color: #8b949e;
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 0.6rem 1.1rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 0.9rem;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            transition: all 0.2s ease;
        }

        .logout-btn:hover {
            background: rgba(255, 255, 255, 0.1);
            color: #f0f6fc;
            border-color: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
