import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function Drivers() {
  const { drivers, trips, updateDriver, deleteDriver } = useData();

  // View toggle: 'card' or 'table'
  const [viewMode, setViewMode] = useState('card');

  // Search & Filters
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [scoreFilter, setScoreFilter] = useState(''); // 'high', 'med', 'low'

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Selected driver for slide drawer
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Edit states
  const [editDriver, setEditDriver] = useState(null);

  // Filter logic
  const filteredDrivers = drivers.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
                        d.id.toLowerCase().includes(search.toLowerCase()) ||
                        d.licenseNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter ? d.status === statusFilter : true;
    
    let matchScore = true;
    if (scoreFilter === 'high') matchScore = d.safetyScore >= 90;
    else if (scoreFilter === 'med') matchScore = d.safetyScore >= 80 && d.safetyScore < 90;
    else if (scoreFilter === 'low') matchScore = d.safetyScore < 80;

    return matchSearch && matchStatus && matchScore;
  });

  const totalItems = filteredDrivers.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredDrivers.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const getDriverTrips = (driverId) => {
    return trips.filter(t => t.driverId === driverId).slice(0, 5);
  };

  const getScoreBadgeClass = (score) => {
    if (score >= 90) return 'badge-success-premium';
    if (score >= 80) return 'badge-warning-premium';
    return 'badge-danger-premium';
  };

  const getStatusIndicator = (status) => {
    if (status === 'On Duty') return 'bg-success';
    if (status === 'On Break') return 'bg-info';
    if (status === 'Off Duty') return 'bg-secondary';
    return 'bg-danger'; // Suspended
  };

  const openDrawer = (driver) => {
    setSelectedDriver(driver);
    setDrawerOpen(true);
  };

  const handleEditDriverSubmit = (e) => {
    e.preventDefault();
    if (!editDriver) return;
    updateDriver(editDriver.id, {
      name: editDriver.name,
      phone: editDriver.phone,
      email: editDriver.email,
      licenseNumber: editDriver.licenseNumber,
      status: editDriver.status
    });
    setEditDriver(null);
  };

  return (
    <div className="animate-fade-in">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Driver Directory</h2>
          <p className="text-muted m-0">Manage licensing, monitoring safety indexes, and routing details.</p>
        </div>

        {/* View mode toggle */}
        <div className="btn-group bg-primary bg-opacity-5 p-1 rounded-3">
          <button 
            className={`btn btn-sm py-1.5 px-3 border-0 ${viewMode === 'card' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
            onClick={() => setViewMode('card')}
          >
            <i className="bi bi-grid-fill me-1"></i> Grid
          </button>
          <button 
            className={`btn btn-sm py-1.5 px-3 border-0 ${viewMode === 'table' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
            onClick={() => setViewMode('table')}
          >
            <i className="bi bi-list-task me-1"></i> Table
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="card-premium p-3 mb-4">
        <div className="row g-3 align-items-end">
          {/* Search bar */}
          <div className="col-lg-5 col-md-6">
            <label className="form-label text-muted small fw-bold">Search Name / ID / License</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border" style={{ borderColor: 'var(--border-color)' }}>
                <i className="bi bi-search text-muted"></i>
              </span>
              <input 
                type="text" 
                className="form-control bg-primary bg-opacity-5 border border-start-0" 
                placeholder="Search driver John, DL-902..."
                value={search}
                onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="col-lg-3 col-md-6">
            <label className="form-label text-muted small fw-bold">Active Status</label>
            <select 
              className="form-select bg-primary bg-opacity-5 border"
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              style={{ borderColor: 'var(--border-color)' }}
            >
              <option value="">All Statuses</option>
              <option value="On Duty">On Duty</option>
              <option value="On Break">On Break</option>
              <option value="Off Duty">Off Duty</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>

          {/* Safety Score Filter */}
          <div className="col-lg-2 col-md-6">
            <label className="form-label text-muted small fw-bold">Safety Index</label>
            <select 
              className="form-select bg-primary bg-opacity-5 border"
              value={scoreFilter}
              onChange={e => { setScoreFilter(e.target.value); setCurrentPage(1); }}
              style={{ borderColor: 'var(--border-color)' }}
            >
              <option value="">All Scores</option>
              <option value="high">Optimal (&ge; 90%)</option>
              <option value="med">Good (80-89%)</option>
              <option value="low">Critical (&lt; 80%)</option>
            </select>
          </div>

          {/* Reset Filters */}
          <div className="col-lg-2 col-md-6 text-end">
            <button 
              className="btn btn-secondary-premium w-100 py-2 btn-sm fw-semibold"
              onClick={() => { setSearch(''); setStatusFilter(''); setScoreFilter(''); }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Content Rendering: Card View vs Table View */}
      {viewMode === 'card' ? (
        <div className="row g-3 mb-4">
          {currentItems.map(d => (
            <div className="col-xl-3 col-md-6" key={d.id}>
              <div className="card-premium p-3 h-100 d-flex flex-column justify-content-between hover-lift">
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="small text-muted">{d.id}</span>
                    <span className={`badge badge-premium ${getScoreBadgeClass(d.safetyScore)}`} style={{ fontSize: '0.65rem' }}>
                      Safety: {d.safetyScore}%
                    </span>
                  </div>

                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="position-relative">
                      <img 
                        src={d.avatar} 
                        alt={d.name} 
                        className="rounded-circle border"
                        style={{ width: '48px', height: '48px', objectFit: 'cover' }}
                      />
                      <span className={`position-absolute bottom-0 end-0 border border-white rounded-circle p-1.5 ${getStatusIndicator(d.status)}`} style={{ width: '12px', height: '12px' }}></span>
                    </div>
                    <div>
                      <h6 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{d.name}</h6>
                      <small className="text-muted d-block text-truncate" style={{ maxWidth: '140px' }}>{d.email}</small>
                    </div>
                  </div>

                  <div className="d-flex flex-column gap-1 bg-primary bg-opacity-5 p-2 rounded-2 mb-3" style={{ fontSize: '0.8rem' }}>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">License:</span>
                      <span className="fw-semibold">{d.licenseNumber}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span className="text-muted">Total Trips:</span>
                      <span className="fw-semibold">{d.tripsCompleted}</span>
                    </div>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center pt-2 border-top" style={{ borderColor: 'var(--border-color)' }}>
                  <span className="small text-muted font-monospace">{d.status}</span>
                  <div className="d-flex gap-1">
                    <button className="btn btn-sm btn-light p-1 border-0" onClick={() => openDrawer(d)} title="View Profile">
                      <i className="bi bi-eye text-primary fs-6"></i>
                    </button>
                    <button className="btn btn-sm btn-light p-1 border-0" onClick={() => setEditDriver(d)} title="Edit">
                      <i className="bi bi-pencil-square text-secondary fs-6"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {currentItems.length === 0 && (
            <div className="col-12 text-center py-5 text-muted">
              <i className="bi bi-person-badge fs-2 mb-2 d-block"></i>
              No drivers found matching criteria.
            </div>
          )}
        </div>
      ) : (
        <div className="card-premium overflow-hidden mb-4 shadow-sm">
          <div className="table-responsive">
            <table className="table-premium">
              <thead>
                <tr>
                  <th>Driver ID</th>
                  <th>Name</th>
                  <th>Contact Info</th>
                  <th>License Status</th>
                  <th>Total Trips</th>
                  <th>Safety Score</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map(d => (
                  <tr key={d.id}>
                    <td className="fw-semibold text-primary">{d.id}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <img src={d.avatar} alt={d.name} className="rounded-circle" style={{ width: '28px', height: '28px', objectFit: 'cover' }} />
                        <div className="fw-bold">{d.name}</div>
                      </div>
                    </td>
                    <td>
                      <div>{d.email}</div>
                      <small className="text-muted" style={{ fontSize: '0.75rem' }}>{d.phone}</small>
                    </td>
                    <td>
                      <span className={`badge ${d.licenseStatus === 'Active' ? 'bg-success' : 'bg-warning'} bg-opacity-10 ${d.licenseStatus === 'Active' ? 'text-success' : 'text-warning'} small`}>
                        {d.licenseStatus}
                      </span>
                    </td>
                    <td>{d.tripsCompleted} trips</td>
                    <td>
                      <span className={`badge badge-premium ${getScoreBadgeClass(d.safetyScore)}`}>
                        {d.safetyScore}%
                      </span>
                    </td>
                    <td>
                      <span className="d-flex align-items-center gap-1.5 fw-semibold font-monospace" style={{ fontSize: '0.8rem' }}>
                        <span className={`rounded-circle p-1 ${getStatusIndicator(d.status)} d-inline-block`} style={{ width: '8px', height: '8px' }}></span>
                        {d.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <button className="btn btn-sm btn-light border-0 me-2" onClick={() => openDrawer(d)}>
                        <i className="bi bi-eye-fill text-primary"></i>
                      </button>
                      <button className="btn btn-sm btn-light border-0 me-2" onClick={() => setEditDriver(d)}>
                        <i className="bi bi-pencil-fill text-secondary"></i>
                      </button>
                      <button className="btn btn-sm btn-light border-0" onClick={() => { if (confirm(`Remove driver ${d.name}?`)) deleteDriver(d.id); }}>
                        <i className="bi bi-trash-fill text-danger"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination control */}
      {totalPages > 1 && (
        <div className="p-3 d-flex justify-content-between align-items-center mb-4">
          <span className="small text-muted">
            Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, totalItems)} of {totalItems} operators
          </span>
          <div className="d-flex gap-1">
            <button className="btn btn-sm btn-secondary-premium" onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>Prev</button>
            {[...Array(totalPages)].map((_, idx) => (
              <button key={idx} className={`btn btn-sm ${currentPage === idx + 1 ? 'btn-primary-premium text-white' : 'btn-secondary-premium'}`} onClick={() => handlePageChange(idx + 1)}>{idx + 1}</button>
            ))}
            <button className="btn btn-sm btn-secondary-premium" onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>Next</button>
          </div>
        </div>
      )}

      {/* Floating Detailed Slide drawer */}
      {selectedDriver && (
        <>
          <div className={`drawer-overlay ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)}></div>
          <div className={`drawer-premium ${drawerOpen ? 'open' : ''}`}>
            <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
              <div>
                <span className="text-primary fw-bold fs-7 uppercase">{selectedDriver.id}</span>
                <h4 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{selectedDriver.name}</h4>
              </div>
              <button className="btn-close" onClick={() => setDrawerOpen(false)} style={{ filter: 'var(--close-filter)' }}></button>
            </div>

            {/* Profile Avatar Header */}
            <div className="text-center mb-4 py-3 bg-primary bg-opacity-5 rounded-4 border" style={{ borderColor: 'var(--border-color)' }}>
              <img 
                src={selectedDriver.avatar} 
                alt={selectedDriver.name} 
                className="rounded-circle border border-primary border-3 mb-2"
                style={{ width: '96px', height: '96px', objectFit: 'cover' }}
              />
              <div className="fw-bold fs-5" style={{ color: 'var(--text-primary)' }}>{selectedDriver.name}</div>
              <small className="text-muted d-block">{selectedDriver.email}</small>
              <div className="mt-2">
                <span className={`badge badge-premium ${getScoreBadgeClass(selectedDriver.safetyScore)}`}>
                  Safety Score: {selectedDriver.safetyScore}%
                </span>
              </div>
            </div>

            {/* Operator Analytics */}
            <h6 className="fw-bold mb-3 text-muted">Driving Telemetry Insights</h6>
            <div className="card-premium p-3 mb-4">
              <div className="row g-2 mb-3">
                <div className="col-4 text-center border-end">
                  <span className="text-muted small d-block">Eco Rating</span>
                  <span className="fw-bold fs-5">{selectedDriver.fuelEconomyRating} / 10</span>
                </div>
                <div className="col-4 text-center border-end">
                  <span className="text-muted small d-block">Total Trips</span>
                  <span className="fw-bold fs-5">{selectedDriver.tripsCompleted}</span>
                </div>
                <div className="col-4 text-center">
                  <span className="text-muted small d-block">Active Status</span>
                  <span className="fw-bold fs-5 text-success">{selectedDriver.status}</span>
                </div>
              </div>
              <div className="progress mb-2" style={{ height: '6px' }}>
                <div className="progress-bar bg-success" role="progressbar" style={{ width: `${selectedDriver.safetyScore}%` }}></div>
              </div>
              <small className="text-muted">Safety rating is compiled from harsh acceleration & braking telemetry logs.</small>
            </div>

            {/* Detailed Metadata fields */}
            <h6 className="fw-bold mb-3 text-muted">Personal & Licensing Profile</h6>
            <div className="p-3 border rounded-3 bg-primary bg-opacity-5 d-flex flex-column gap-2 mb-4" style={{ fontSize: '0.85rem' }}>
              <div className="d-flex justify-content-between">
                <span className="text-muted">License Plate / Code:</span>
                <span className="fw-bold">{selectedDriver.licenseNumber}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">License Condition:</span>
                <span className="fw-bold text-success">{selectedDriver.licenseStatus}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Phone Contact:</span>
                <span className="fw-bold">{selectedDriver.phone}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Hire Join Date:</span>
                <span className="fw-bold">{selectedDriver.joinDate}</span>
              </div>
            </div>

            {/* Recent Trips Log */}
            <h6 className="fw-bold mb-3 text-muted">Recent Dispatched Trips</h6>
            <div className="d-flex flex-column gap-2">
              {getDriverTrips(selectedDriver.id).map(trip => (
                <div className="p-2 border rounded d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-card)' }} key={trip.id}>
                  <div>
                    <div className="fw-semibold" style={{ fontSize: '0.8rem' }}>{trip.origin} &rarr; {trip.destination}</div>
                    <small className="text-muted" style={{ fontSize: '0.7rem' }}>Distance: {trip.distance} mi &bull; Profit: ${trip.profit.toLocaleString()}</small>
                  </div>
                  <span className={`badge ${trip.status === 'Completed' ? 'bg-success' : 'bg-primary'} bg-opacity-10 ${trip.status === 'Completed' ? 'text-success' : 'text-primary'} small`}>
                    {trip.status}
                  </span>
                </div>
              ))}
              {getDriverTrips(selectedDriver.id).length === 0 && (
                <div className="text-center text-muted small py-3">No trips dispatched for this operator yet.</div>
              )}
            </div>

            {/* Suspense Toggles */}
            <div className="mt-4 pt-3 border-top d-flex gap-2">
              {selectedDriver.status === 'Suspended' ? (
                <button 
                  className="btn btn-sm btn-success w-100 py-2 fw-semibold"
                  onClick={() => {
                    updateDriver(selectedDriver.id, { status: 'Available', licenseStatus: 'Active' });
                    setDrawerOpen(false);
                  }}
                >
                  Reinstate Operator License
                </button>
              ) : (
                <button 
                  className="btn btn-sm btn-danger w-100 py-2 fw-semibold"
                  onClick={() => {
                    updateDriver(selectedDriver.id, { status: 'Suspended', licenseStatus: 'Pending Review' });
                    setDrawerOpen(false);
                  }}
                >
                  Suspend Operator Credentials
                </button>
              )}
            </div>

          </div>
        </>
      )}

      {/* Edit Driver Modal dialog */}
      {editDriver && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content card-premium" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
              <div className="modal-header border-bottom border-secondary border-opacity-10">
                <h5 className="modal-title fw-bold text-primary">Modify Operator: {editDriver.id}</h5>
                <button type="button" className="btn-close" onClick={() => setEditDriver(null)} style={{ filter: 'var(--close-filter)' }}></button>
              </div>
              <form onSubmit={handleEditDriverSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label text-muted small fw-bold">Full Name</label>
                    <input type="text" className="form-control bg-primary bg-opacity-5 border" value={editDriver.name} onChange={e => setEditDriver({...editDriver, name: e.target.value})} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Email Address</label>
                    <input type="email" className="form-control bg-primary bg-opacity-5 border" value={editDriver.email} onChange={e => setEditDriver({...editDriver, email: e.target.value})} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Phone Number</label>
                    <input type="text" className="form-control bg-primary bg-opacity-5 border" value={editDriver.phone} onChange={e => setEditDriver({...editDriver, phone: e.target.value})} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">License Number</label>
                    <input type="text" className="form-control bg-primary bg-opacity-5 border" value={editDriver.licenseNumber} onChange={e => setEditDriver({...editDriver, licenseNumber: e.target.value})} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Active Status</label>
                    <select className="form-select bg-primary bg-opacity-5 border" value={editDriver.status} onChange={e => setEditDriver({...editDriver, status: e.target.value})}>
                      <option value="On Duty">On Duty</option>
                      <option value="Off Duty">Off Duty</option>
                      <option value="On Break">On Break</option>
                      <option value="Suspended">Suspended</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer border-top border-secondary border-opacity-10">
                  <button type="button" className="btn btn-secondary-premium btn-sm" onClick={() => setEditDriver(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary-premium btn-sm">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
