import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useData } from '../context/DataContext';

export default function Navbar({ collapsed, onOpenQuickAdd }) {
  const { theme, toggleTheme } = useTheme();
  const { trips, maintenance } = useData();
  const location = useLocation();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notiOpen, setNotiOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  // Fetch path segments for breadcrumbs
  const pathnames = location.pathname.split('/').filter(x => x);

  useEffect(() => {
    const updateTime = () => {
      const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
      setCurrentTime(new Date().toLocaleDateString('en-US', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Formulate notification mock items
  const mockNotifications = [
    { id: 1, type: 'maintenance', title: 'Service due soon', body: 'VEH-1024 is approaching its 100,000 mi service limit.', time: '10m ago' },
    { id: 2, type: 'trip', title: 'Trip Completed', body: 'Driver Matthew Taylor has completed trip TRP-1042.', time: '45m ago' },
    { id: 3, type: 'alert', title: 'Critical Health Score', body: 'VEH-1089 logged cooling system diagnostic alert.', time: '2h ago' }
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-custom py-2 px-4 position-fixed top-0 end-0" style={{ left: collapsed ? '72px' : '260px', transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)', zIndex: 1030 }}>
      <div className="container-fluid p-0 d-flex justify-content-between align-items-center">
        
        {/* Left Side: Breadcrumb & Date */}
        <div className="d-flex align-items-center gap-3">
          <nav aria-label="breadcrumb" className="d-none d-md-inline-block">
            <ol className="breadcrumb m-0" style={{ fontSize: '0.85rem' }}>
              <li className="breadcrumb-item text-muted">
                <Link to="/dashboard" className="text-decoration-none text-muted">TransitOps</Link>
              </li>
              {pathnames.map((value, index) => {
                const last = index === pathnames.length - 1;
                const to = `/${pathnames.slice(0, index + 1).join('/')}`;
                const label = value.charAt(0).toUpperCase() + value.slice(1);
                return last ? (
                  <li className="breadcrumb-item active fw-semibold text-primary" key={to} aria-current="page">
                    {label}
                  </li>
                ) : (
                  <li className="breadcrumb-item text-muted" key={to}>
                    <Link to={to} className="text-decoration-none text-muted">{label}</Link>
                  </li>
                );
              })}
            </ol>
          </nav>
          
          <div className="d-none d-lg-block border-start ps-3 border-secondary border-opacity-20 text-muted" style={{ fontSize: '0.825rem', fontWeight: 500 }}>
            <i className="bi bi-calendar3 me-2"></i>
            {currentTime}
          </div>
        </div>

        {/* Right Side: Tools & Profile */}
        <div className="d-flex align-items-center gap-3">
          
          {/* Quick Action Button */}
          <button 
            onClick={onOpenQuickAdd}
            className="btn btn-premium btn-primary-premium d-flex align-items-center gap-1 py-1.5 px-3"
            style={{ fontSize: '0.8rem' }}
          >
            <i className="bi bi-plus-lg fw-bold"></i>
            <span className="d-none d-sm-inline">Quick Dispatch</span>
          </button>

          {/* Theme Toggle */}
          <button 
            className="btn btn-light bg-transparent border-0 text-secondary p-2 rounded-circle hover-lift"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          >
            <i className={`bi ${theme === 'light' ? 'bi-moon-fill' : 'bi-sun-fill'} fs-5`}></i>
          </button>

          {/* Notifications Dropdown */}
          <div className="position-relative">
            <button 
              className="btn btn-light bg-transparent border-0 text-secondary p-2 rounded-circle hover-lift position-relative"
              onClick={() => { setNotiOpen(!notiOpen); setProfileOpen(false); }}
            >
              <i className="bi bi-bell-fill fs-5"></i>
              <span className="position-absolute top-1 start-7 translate-middle badge rounded-circle bg-danger p-1" style={{ fontSize: '0.4rem' }}>
                <span className="visually-hidden">unread messages</span>
              </span>
            </button>

            {notiOpen && (
              <div 
                className="position-absolute end-0 mt-2 bg-card border rounded-3 shadow-lg p-0 animate-fade-in"
                style={{ width: '320px', zIndex: 1060, backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
              >
                <div className="p-3 border-bottom d-flex justify-content-between align-items-center">
                  <span className="fw-semibold">Alert Center</span>
                  <span className="badge bg-primary bg-opacity-10 text-primary">3 New</span>
                </div>
                <div className="overflow-y-auto" style={{ maxHeight: '280px' }}>
                  {mockNotifications.map(noti => (
                    <div 
                      key={noti.id} 
                      className="p-3 border-bottom hover-lift text-decoration-none d-block cursor-pointer"
                      style={{ transition: 'background-color 0.2s', borderBottomColor: 'var(--border-color)' }}
                    >
                      <div className="d-flex justify-content-between align-items-start mb-1">
                        <span className="fw-semibold text-primary" style={{ fontSize: '0.85rem' }}>{noti.title}</span>
                        <small className="text-muted" style={{ fontSize: '0.75rem' }}>{noti.time}</small>
                      </div>
                      <p className="text-muted m-0" style={{ fontSize: '0.8rem', lineHeight: '1.2' }}>{noti.body}</p>
                    </div>
                  ))}
                </div>
                <div className="p-2 border-top text-center">
                  <Link to="/notifications" className="text-decoration-none text-primary fw-medium" style={{ fontSize: '0.8rem' }} onClick={() => setNotiOpen(false)}>
                    View All Notifications
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="position-relative">
            <div 
              className="d-flex align-items-center gap-2 cursor-pointer p-1 rounded-3 hover-lift"
              onClick={() => { setProfileOpen(!profileOpen); setNotiOpen(false); }}
              style={{ cursor: 'pointer' }}
            >
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80" 
                alt="Profile" 
                className="rounded-circle border"
                style={{ width: '32px', height: '32px' }}
              />
              <div className="d-none d-xl-block text-start">
                <div className="fw-semibold" style={{ fontSize: '0.825rem', lineHeight: 1 }}>Harshrajsinh</div>
                <small className="text-muted" style={{ fontSize: '0.7rem' }}>Fleet Director</small>
              </div>
              <i className="bi bi-chevron-down text-muted d-none d-xl-block" style={{ fontSize: '0.75rem' }}></i>
            </div>

            {profileOpen && (
              <div 
                className="position-absolute end-0 mt-2 bg-card border rounded-3 shadow-lg py-2 animate-fade-in"
                style={{ width: '200px', zIndex: 1060, backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
              >
                <div className="px-3 py-2 border-bottom">
                  <div className="fw-bold" style={{ fontSize: '0.85rem' }}>Harshrajsinh</div>
                  <div className="text-muted text-truncate" style={{ fontSize: '0.75rem' }}>h.sinh@transitops.com</div>
                </div>
                <Link 
                  to="/settings" 
                  className="dropdown-item px-3 py-2 d-flex align-items-center gap-2 hover-lift text-decoration-none text-secondary"
                  style={{ fontSize: '0.85rem' }}
                  onClick={() => setProfileOpen(false)}
                >
                  <i className="bi bi-gear"></i> Settings
                </Link>
                <a 
                  href="#"
                  className="dropdown-item px-3 py-2 d-flex align-items-center gap-2 hover-lift text-decoration-none text-secondary"
                  style={{ fontSize: '0.85rem' }}
                  onClick={() => setProfileOpen(false)}
                >
                  <i className="bi bi-shield-check"></i> Security
                </a>
                <div className="dropdown-divider my-1" style={{ borderColor: 'var(--border-color)' }}></div>
                <Link 
                  to="/login" 
                  className="dropdown-item px-3 py-2 d-flex align-items-center gap-2 text-danger hover-lift text-decoration-none fw-semibold"
                  style={{ fontSize: '0.85rem' }}
                  onClick={() => setProfileOpen(false)}
                >
                  <i className="bi bi-box-arrow-right"></i> Sign Out
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}
