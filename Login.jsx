import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('demo@transitops.com');
  const [password, setPassword] = useState('transitops2026');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login and redirect to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="container-fluid p-0 overflow-hidden" style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      <div className="row g-0">
        
        {/* Left Side: Luxury Split Branding & Telemetry */}
        <div className="col-lg-6 d-none d-lg-flex login-left flex-column justify-content-between p-5">
          <div className="login-grid-bg"></div>
          
          {/* Logo Brand */}
          <div className="d-flex align-items-center gap-2" style={{ zIndex: 5 }}>
            <div className="d-flex align-items-center justify-content-center bg-primary rounded-3 text-white" style={{ width: '40px', height: '40px' }}>
              <i className="bi bi-rocket-takeoff-fill fs-4"></i>
            </div>
            <span className="fw-bold fs-4 text-white">Transit<span className="text-primary">Ops</span></span>
          </div>

          {/* Telemetry Highlight */}
          <div className="my-auto" style={{ zIndex: 5, maxWidth: '460px' }}>
            <h1 className="fw-extrabold display-5 text-white mb-4" style={{ letterSpacing: '-0.02em', lineHeight: 1.15 }}>
              Smart Fleet Operations, Redefined.
            </h1>
            <p className="text-white text-opacity-70 fs-6 mb-5">
              Empower your logistics pipeline with real-time telematics, predictive maintenance tracking, and advanced cost optimization tools.
            </p>

            {/* Micro Stats Card */}
            <div className="p-4 rounded-4 card-premium border-0 bg-white bg-opacity-10 backdrop-blur" style={{ backdropFilter: 'blur(16px)' }}>
              <div className="row text-white text-center">
                <div className="col-4 border-end border-white border-opacity-10">
                  <div className="fs-3 fw-bold">98.4%</div>
                  <small className="text-white-50" style={{ fontSize: '0.75rem' }}>Fleet Uptime</small>
                </div>
                <div className="col-4 border-end border-white border-opacity-10">
                  <div className="fs-3 fw-bold">64.2k</div>
                  <small className="text-white-50" style={{ fontSize: '0.75rem' }}>Trips Logged</small>
                </div>
                <div className="col-4">
                  <div className="fs-3 fw-bold">12.5s</div>
                  <small className="text-white-50" style={{ fontSize: '0.75rem' }}>Telemetry Delay</small>
                </div>
              </div>
            </div>
          </div>

          {/* Quote Footer */}
          <div className="d-flex align-items-center justify-content-between text-white text-opacity-50" style={{ zIndex: 5, fontSize: '0.8rem' }}>
            <span>Platform Status: Fully Operational</span>
            <span className="d-flex align-items-center gap-1">
              <span className="d-inline-block rounded-circle bg-success" style={{ width: '8px', height: '8px' }}></span>
              All nodes synced
            </span>
          </div>

        </div>

        {/* Right Side: Modern Login Form */}
        <div className="col-lg-6 col-12 d-flex align-items-center justify-content-center p-5" style={{ minHeight: '100vh' }}>
          <div className="w-100" style={{ maxWidth: '420px' }}>
            
            {/* Small Branding for Mobile/Tablet */}
            <div className="d-flex align-items-center gap-2 mb-4 d-lg-none">
              <div className="d-flex align-items-center justify-content-center bg-primary rounded-3 text-white" style={{ width: '32px', height: '32px' }}>
                <i className="bi bi-rocket-takeoff-fill fs-5"></i>
              </div>
              <span className="fw-bold fs-5" style={{ color: 'var(--text-primary)' }}>TransitOps</span>
            </div>

            <div className="mb-4">
              <h2 className="fw-bold tracking-tight text-primary-container" style={{ color: 'var(--text-primary)' }}>Welcome Back</h2>
              <p className="text-muted" style={{ fontSize: '0.9rem' }}>Enter your security credentials to access the console.</p>
            </div>

            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label text-muted small fw-semibold">Security Email</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 border" style={{ borderColor: 'var(--border-color)' }}>
                    <i className="bi bi-envelope text-muted"></i>
                  </span>
                  <input 
                    type="email" 
                    className="form-control bg-primary bg-opacity-5 border border-start-0 py-2.5"
                    style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    placeholder="name@company.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <label className="form-label text-muted small fw-semibold m-0">Password</label>
                  <a href="#" className="text-decoration-none small text-primary fw-medium" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
                </div>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 border" style={{ borderColor: 'var(--border-color)' }}>
                    <i className="bi bi-lock text-muted"></i>
                  </span>
                  <input 
                    type="password" 
                    className="form-control bg-primary bg-opacity-5 border border-start-0 py-2.5"
                    style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center py-2">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="rememberMe" defaultChecked />
                  <label className="form-check-label text-muted small" htmlFor="rememberMe">
                    Keep me authenticated
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-premium btn-primary-premium py-2.5 mt-2 fw-semibold"
              >
                Sign In to Dashboard
              </button>
            </form>

            <div className="position-relative text-center my-4">
              <hr style={{ borderColor: 'var(--border-color)' }} />
              <span 
                className="position-absolute top-50 start-50 translate-middle px-3 text-muted small bg-body"
                style={{ backgroundColor: 'var(--bg-primary)' }}
              >
                OR SINGLE SIGN-ON (SSO)
              </span>
            </div>

            <div className="d-flex gap-2">
              <button 
                type="button" 
                className="btn btn-secondary-premium flex-grow-1 py-2 d-flex align-items-center justify-content-center gap-2"
                onClick={() => navigate('/dashboard')}
              >
                <i className="bi bi-google text-danger"></i>
                <span className="small fw-semibold">Google</span>
              </button>
              <button 
                type="button" 
                className="btn btn-secondary-premium flex-grow-1 py-2 d-flex align-items-center justify-content-center gap-2"
                onClick={() => navigate('/dashboard')}
              >
                <i className="bi bi-github"></i>
                <span className="small fw-semibold">GitHub</span>
              </button>
            </div>

            <div className="text-center mt-5 text-muted" style={{ fontSize: '0.8rem' }}>
              Protected by Enterprise-grade MFA. <br />
              Need credentials? Contact your regional systems administrator.
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
