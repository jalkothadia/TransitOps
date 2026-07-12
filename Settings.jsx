import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  // Active tab state
  const [activeTab, setActiveTab] = useState('profile');

  // Form states
  const [profileName, setProfileName] = useState('Harshrajsinh');
  const [profileEmail, setProfileEmail] = useState('h.sinh@transitops.com');
  const [profilePhone, setProfilePhone] = useState('+1 (555) 438-9021');
  const [profileTitle, setProfileTitle] = useState('Fleet Operations Director');

  const [companyName, setCompanyName] = useState('TransitOps Logistics USA');
  const [depotAddress, setDepotAddress] = useState('100 Fleet Way, Dallas, TX 75201');

  // Notification states
  const [notifFuel, setNotifFuel] = useState(true);
  const [notifRepair, setNotifRepair] = useState(true);
  const [notifDelay, setNotifDelay] = useState(false);

  // Preference states
  const [unitSystem, setUnitSystem] = useState('imperial'); // 'imperial' or 'metric'
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY');

  // Success toast notice
  const [showToast, setShowToast] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="animate-fade-in position-relative">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>System Settings</h2>
          <p className="text-muted m-0">Configure dashboard visuals, notification triggers, and user profile details.</p>
        </div>
      </div>

      {/* Main Settings layout */}
      <div className="row g-4">
        
        {/* Left Side: Sidebar navigation options */}
        <div className="col-lg-3">
          <div className="card-premium p-2 d-flex flex-column gap-1">
            <button 
              className={`btn btn-sm text-start py-2.5 px-3 border-0 rounded-2 fw-semibold ${activeTab === 'profile' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
              onClick={() => setActiveTab('profile')}
            >
              <i className="bi bi-person-circle me-2"></i> User Profile
            </button>
            <button 
              className={`btn btn-sm text-start py-2.5 px-3 border-0 rounded-2 fw-semibold ${activeTab === 'company' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
              onClick={() => setActiveTab('company')}
            >
              <i className="bi bi-building me-2"></i> Company Profile
            </button>
            <button 
              className={`btn btn-sm text-start py-2.5 px-3 border-0 rounded-2 fw-semibold ${activeTab === 'appearance' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
              onClick={() => setActiveTab('appearance')}
            >
              <i className="bi bi-palette me-2"></i> Appearance
            </button>
            <button 
              className={`btn btn-sm text-start py-2.5 px-3 border-0 rounded-2 fw-semibold ${activeTab === 'notifications' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
              onClick={() => setActiveTab('notifications')}
            >
              <i className="bi bi-bell-fill me-2"></i> Alert Triggers
            </button>
            <button 
              className={`btn btn-sm text-start py-2.5 px-3 border-0 rounded-2 fw-semibold ${activeTab === 'preferences' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
              onClick={() => setActiveTab('preferences')}
            >
              <i className="bi bi-sliders me-2"></i> Preferences
            </button>
          </div>
        </div>

        {/* Right Side: Tab details forms */}
        <div className="col-lg-9">
          <div className="card-premium p-4">
            <form onSubmit={handleSave}>
              
              {/* Profile Details Tab */}
              {activeTab === 'profile' && (
                <div className="animate-fade-in d-flex flex-column gap-3">
                  <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>User Profile</h5>
                  <p className="text-muted small mb-3">Your administrative details for operations dispatch logs.</p>
                  
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Full Name</label>
                      <input type="text" className="form-control bg-primary bg-opacity-5 border" value={profileName} onChange={e => setProfileName(e.target.value)} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Role Title</label>
                      <input type="text" className="form-control bg-primary bg-opacity-5 border" value={profileTitle} onChange={e => setProfileTitle(e.target.value)} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Email Address</label>
                      <input type="email" className="form-control bg-primary bg-opacity-5 border" value={profileEmail} onChange={e => setProfileEmail(e.target.value)} required />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Contact Phone</label>
                      <input type="text" className="form-control bg-primary bg-opacity-5 border" value={profilePhone} onChange={e => setProfilePhone(e.target.value)} required />
                    </div>
                  </div>
                </div>
              )}

              {/* Company Profile Details Tab */}
              {activeTab === 'company' && (
                <div className="animate-fade-in d-flex flex-column gap-3">
                  <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Organization Details</h5>
                  <p className="text-muted small mb-3">Enterprise setup details linked to bills and logistics tracking.</p>

                  <div>
                    <label className="form-label text-muted small fw-bold">Company Name</label>
                    <input type="text" className="form-control bg-primary bg-opacity-5 border" value={companyName} onChange={e => setCompanyName(e.target.value)} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Regional Main Depot Address</label>
                    <input type="text" className="form-control bg-primary bg-opacity-5 border" value={depotAddress} onChange={e => setDepotAddress(e.target.value)} required />
                  </div>
                  <div className="row g-3 mt-1">
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Fleet Count Limit</label>
                      <input type="number" className="form-control bg-primary bg-opacity-5 border text-muted" value="500" disabled />
                      <small className="text-muted">Subscription quota limit.</small>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Workspace Zone</label>
                      <input type="text" className="form-control bg-primary bg-opacity-5 border text-muted" value="North America Central (Dallas)" disabled />
                    </div>
                  </div>
                </div>
              )}

              {/* Appearance Styling Tab */}
              {activeTab === 'appearance' && (
                <div className="animate-fade-in d-flex flex-column gap-3">
                  <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Visual Styling & Theme</h5>
                  <p className="text-muted small mb-3">Modify custom display settings for your personal workspace.</p>

                  <div className="p-3 border rounded-3 d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                    <div>
                      <span className="fw-bold d-block text-primary-container" style={{ color: 'var(--text-primary)' }}>Enable Dark Mode Console</span>
                      <small className="text-muted">Adjusts the brightness level for low-light warehouses.</small>
                    </div>
                    
                    <div className="form-check form-switch fs-4">
                      <input 
                        className="form-check-input cursor-pointer" 
                        type="checkbox" 
                        role="switch" 
                        id="themeSwitch" 
                        checked={theme === 'dark'}
                        onChange={toggleTheme}
                      />
                    </div>
                  </div>

                  <div className="mt-3">
                    <label className="form-label text-muted small fw-bold">Brand Primary Accent</label>
                    <div className="d-flex gap-2 mt-1">
                      <span className="rounded-circle border border-2 border-primary cursor-pointer d-inline-block bg-primary" style={{ width: '28px', height: '28px' }}></span>
                      <span className="rounded-circle cursor-pointer d-inline-block" style={{ width: '28px', height: '28px', backgroundColor: '#4f46e5' }}></span>
                      <span className="rounded-circle cursor-pointer d-inline-block" style={{ width: '28px', height: '28px', backgroundColor: '#10b981' }}></span>
                      <span className="rounded-circle cursor-pointer d-inline-block" style={{ width: '28px', height: '28px', backgroundColor: '#f59e0b' }}></span>
                    </div>
                  </div>
                </div>
              )}

              {/* Notification Alerts Settings Tab */}
              {activeTab === 'notifications' && (
                <div className="animate-fade-in d-flex flex-column gap-3">
                  <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Alert Rules Settings</h5>
                  <p className="text-muted small mb-3">Define webhook and message trigger logs for fleet incidents.</p>

                  <div className="d-flex flex-column gap-3 mt-1">
                    <div className="form-check p-3 border rounded-3 d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                      <div>
                        <label className="form-check-label fw-bold d-block cursor-pointer" htmlFor="notifFuel" style={{ color: 'var(--text-primary)' }}>Critical Fuel Threshold Email</label>
                        <small className="text-muted">Sends email warnings when a fleet vehicle drops below 15% fuel level.</small>
                      </div>
                      <input className="form-check-input fs-5 cursor-pointer m-0" type="checkbox" id="notifFuel" checked={notifFuel} onChange={e => setNotifFuel(e.target.checked)} />
                    </div>

                    <div className="form-check p-3 border rounded-3 d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                      <div>
                        <label className="form-check-label fw-bold d-block cursor-pointer" htmlFor="notifRepair" style={{ color: 'var(--text-primary)' }}>High Cost Repair SMS Alert</label>
                        <small className="text-muted">Send SMS notifications to operations director when workshop tickets exceed $1,500.</small>
                      </div>
                      <input className="form-check-input fs-5 cursor-pointer m-0" type="checkbox" id="notifRepair" checked={notifRepair} onChange={e => setNotifRepair(e.target.checked)} />
                    </div>

                    <div className="form-check p-3 border rounded-3 d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-primary)' }}>
                      <div>
                        <label className="form-check-label fw-bold d-block cursor-pointer" htmlFor="notifDelay" style={{ color: 'var(--text-primary)' }}>Trip Dispatch Delay Slack Webhook</label>
                        <small className="text-muted">Sync delayed trip statuses instantly to #transitops-operations Slack channel.</small>
                      </div>
                      <input className="form-check-input fs-5 cursor-pointer m-0" type="checkbox" id="notifDelay" checked={notifDelay} onChange={e => setNotifDelay(e.target.checked)} />
                    </div>
                  </div>
                </div>
              )}

              {/* Preferences Settings Tab */}
              {activeTab === 'preferences' && (
                <div className="animate-fade-in d-flex flex-column gap-3">
                  <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>General Preferences</h5>
                  <p className="text-muted small mb-3">Adjust measurements and logging display parameters.</p>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Measurement Unit System</label>
                      <select className="form-select bg-primary bg-opacity-5 border" value={unitSystem} onChange={e => setUnitSystem(e.target.value)}>
                        <option value="imperial">Imperial (miles, gallons, lbs)</option>
                        <option value="metric">Metric (kilometers, liters, kgs)</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-muted small fw-bold">Default Date Formatting</label>
                      <select className="form-select bg-primary bg-opacity-5 border" value={dateFormat} onChange={e => setDateFormat(e.target.value)}>
                        <option value="MM/DD/YYYY">MM/DD/YYYY (12/31/2026)</option>
                        <option value="DD/MM/YYYY">DD/MM/YYYY (31/12/2026)</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD (2026-12-31)</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Footer Save button */}
              <div className="mt-4 pt-3 border-top d-flex justify-content-end" style={{ borderColor: 'var(--border-color)' }}>
                <button type="submit" className="btn btn-premium btn-primary-premium px-4">
                  Save Settings Configuration
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>

      {/* Save Success Toast notice */}
      {showToast && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1100 }}>
          <div className="toast show align-items-center text-white bg-dark border-0 p-2 card-premium" role="alert">
            <div className="d-flex">
              <div className="toast-body d-flex align-items-center gap-2">
                <i className="bi bi-shield-fill-check text-success fs-5"></i>
                <span className="fw-semibold text-white">System preferences updated successfully!</span>
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setShowToast(false)}></button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
