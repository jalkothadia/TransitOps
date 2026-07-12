import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const KANBAN_STATUSES = ['Scheduled', 'In Transit', 'Completed', 'Cancelled'];

export default function Trips() {
  const { trips, updateTrip, deleteTrip, expenses } = useData();

  // View: 'kanban' or 'table'
  const [viewMode, setViewMode] = useState('kanban');

  // Filter & Search states
  const [search, setSearch] = useState('');
  const [driverSearch, setDriverSearch] = useState('');
  const [classFilter, setClassFilter] = useState('');

  // Pagination for table view
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Filter trips
  const filteredTrips = trips.filter(t => {
    const matchRoute = t.origin.toLowerCase().includes(search.toLowerCase()) ||
                       t.destination.toLowerCase().includes(search.toLowerCase()) ||
                       t.id.toLowerCase().includes(search.toLowerCase());
    const matchDriver = t.driverName.toLowerCase().includes(driverSearch.toLowerCase());
    const matchClass = classFilter ? t.vehicleType === classFilter : true;
    return matchRoute && matchDriver && matchClass;
  });

  // Table pagination
  const totalItems = filteredTrips.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentTableItems = filteredTrips.slice(indexOfFirstItem, indexOfLastItem);

  // HTML5 Drag and Drop handlers
  const handleDragStart = (e, id) => {
    e.dataTransfer.setData('text/plain', id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    if (id) {
      updateTrip(id, { status: targetStatus });
    }
  };

  const advanceTripState = (trip) => {
    if (trip.status === 'Scheduled') {
      updateTrip(trip.id, { status: 'In Transit' });
    } else if (trip.status === 'In Transit') {
      updateTrip(trip.id, { status: 'Completed' });
    }
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="animate-fade-in">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Operations Dispatch</h2>
          <p className="text-muted m-0">Monitor active routes, manage trip state boards, and assign assets.</p>
        </div>

        {/* View Toggles */}
        <div className="btn-group bg-primary bg-opacity-5 p-1 rounded-3">
          <button 
            className={`btn btn-sm py-1.5 px-3 border-0 ${viewMode === 'kanban' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
            onClick={() => setViewMode('kanban')}
          >
            <i className="bi bi-kanban me-1"></i> Kanban Board
          </button>
          <button 
            className={`btn btn-sm py-1.5 px-3 border-0 ${viewMode === 'table' ? 'btn-primary-premium text-white' : 'btn-light bg-transparent text-secondary'}`}
            onClick={() => setViewMode('table')}
          >
            <i className="bi bi-table me-1"></i> Data Grid
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="card-premium p-3 mb-4">
        <div className="row g-3 align-items-end">
          {/* Search Origin/Dest */}
          <div className="col-lg-4 col-md-6">
            <label className="form-label text-muted small fw-bold">Search Route / ID</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border" style={{ borderColor: 'var(--border-color)' }}>
                <i className="bi bi-search text-muted"></i>
              </span>
              <input 
                type="text" 
                className="form-control bg-primary bg-opacity-5 border border-start-0" 
                placeholder="Search Dallas, TRP-1002..."
                value={search}
                onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          {/* Search Driver */}
          <div className="col-lg-3 col-md-6">
            <label className="form-label text-muted small fw-bold">Search Operator</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border" style={{ borderColor: 'var(--border-color)' }}>
                <i className="bi bi-person text-muted"></i>
              </span>
              <input 
                type="text" 
                className="form-control bg-primary bg-opacity-5 border border-start-0" 
                placeholder="Driver name..."
                value={driverSearch}
                onChange={e => { setDriverSearch(e.target.value); setCurrentPage(1); }}
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          {/* Fleet Class Filter */}
          <div className="col-lg-3 col-md-6">
            <label className="form-label text-muted small fw-bold">Vehicle Class</label>
            <select 
              className="form-select bg-primary bg-opacity-5 border"
              value={classFilter}
              onChange={e => { setClassFilter(e.target.value); setCurrentPage(1); }}
              style={{ borderColor: 'var(--border-color)' }}
            >
              <option value="">All Vehicles</option>
              <option value="Heavy Duty Truck">Heavy Duty Truck</option>
              <option value="Box Truck">Box Truck</option>
              <option value="Sprinter Van">Sprinter Van</option>
              <option value="EV Delivery Van">EV Delivery Van</option>
            </select>
          </div>

          {/* Reset button */}
          <div className="col-lg-2 col-md-6 text-end">
            <button 
              className="btn btn-secondary-premium w-100 py-2 btn-sm fw-semibold"
              onClick={() => { setSearch(''); setDriverSearch(''); setClassFilter(''); }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Render Kanban vs Grid */}
      {viewMode === 'kanban' ? (
        <div className="row g-3">
          {KANBAN_STATUSES.map(status => {
            const statusTrips = filteredTrips.filter(t => t.status === status);
            return (
              <div 
                className="col-xl-3 col-md-6" 
                key={status}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, status)}
              >
                <div className="kanban-column d-flex flex-column h-100">
                  
                  {/* Column Header */}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <span className={`d-inline-block rounded-circle p-1.5 ${
                        status === 'Completed' ? 'bg-success' :
                        status === 'In Transit' ? 'bg-primary' :
                        status === 'Cancelled' ? 'bg-danger' : 'bg-warning'
                      }`}></span>
                      <h6 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{status}</h6>
                    </div>
                    <span className="badge bg-secondary bg-opacity-10 text-secondary fw-bold">{statusTrips.length}</span>
                  </div>

                  {/* List of cards */}
                  <div className="flex-grow-1 overflow-y-auto" style={{ maxHeight: '600px' }}>
                    {statusTrips.map(trip => (
                      <div 
                        className="kanban-card position-relative" 
                        key={trip.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, trip.id)}
                      >
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <span className="small text-muted fw-bold">{trip.id}</span>
                          <span className="small text-muted">{trip.distance} mi</span>
                        </div>

                        {/* Route mapping */}
                        <div className="fw-semibold mb-2" style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                          <div>{trip.origin}</div>
                          <div className="text-muted" style={{ fontSize: '0.75rem', margin: '2px 0' }}>
                            <i className="bi bi-arrow-down-short fs-6"></i>
                          </div>
                          <div>{trip.destination}</div>
                        </div>

                        {/* Progress Bar for Active */}
                        {trip.status === 'In Transit' && (
                          <div className="my-2">
                            <div className="d-flex justify-content-between small text-muted mb-1" style={{ fontSize: '0.7rem' }}>
                              <span>Progress</span>
                              <span>{trip.progress}%</span>
                            </div>
                            <div className="progress" style={{ height: '4px' }}>
                              <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${trip.progress}%` }}></div>
                            </div>
                          </div>
                        )}

                        <div className="bg-primary bg-opacity-5 p-2 rounded-2 mb-2" style={{ fontSize: '0.75rem' }}>
                          <div className="d-flex justify-content-between mb-1">
                            <span className="text-muted">Cargo:</span>
                            <span className="fw-semibold text-truncate" style={{ maxWidth: '100px' }}>{trip.cargo}</span>
                          </div>
                          <div className="d-flex justify-content-between">
                            <span className="text-muted">Operator:</span>
                            <span className="fw-semibold text-truncate" style={{ maxWidth: '100px' }}>{trip.driverName}</span>
                          </div>
                        </div>

                        {/* Financial Yield and Actions */}
                        <div className="d-flex justify-content-between align-items-center pt-2 border-top mt-2" style={{ borderColor: 'var(--border-color)' }}>
                          <span className="fw-bold text-success" style={{ fontSize: '0.8rem' }}>{formatCurrency(trip.revenue)}</span>
                          
                          <div className="d-flex gap-1">
                            {/* State transitions shortcut */}
                            {(trip.status === 'Scheduled' || trip.status === 'In Transit') && (
                              <button 
                                className="btn btn-sm btn-primary-premium py-1 px-2"
                                style={{ fontSize: '0.7rem' }}
                                onClick={() => advanceTripState(trip)}
                                title={trip.status === 'Scheduled' ? "Dispatch Route" : "Mark as Completed"}
                              >
                                {trip.status === 'Scheduled' ? "Dispatch" : "Complete"}
                              </button>
                            )}
                            
                            {trip.status !== 'Completed' && trip.status !== 'Cancelled' && (
                              <button 
                                className="btn btn-sm btn-light border-0 py-1"
                                onClick={() => updateTrip(trip.id, { status: 'Cancelled' })}
                                title="Cancel Route"
                              >
                                <i className="bi bi-x-circle text-danger"></i>
                              </button>
                            )}

                            <button 
                              className="btn btn-sm btn-light border-0 py-1"
                              onClick={() => { if (confirm(`Delete dispatch trip ${trip.id}?`)) deleteTrip(trip.id); }}
                              title="Delete Ticket"
                            >
                              <i className="bi bi-trash text-muted"></i>
                            </button>
                          </div>
                        </div>

                      </div>
                    ))}
                    {statusTrips.length === 0 && (
                      <div className="text-center text-muted small py-5 border border-dashed rounded-3">
                        <i className="bi bi-inbox fs-4 mb-2 d-block"></i>
                        Empty drop zone
                      </div>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Professional Table Grid view */
        <div className="card-premium overflow-hidden shadow-sm mb-4">
          <div className="table-responsive">
            <table className="table-premium">
              <thead>
                <tr>
                  <th>Trip ID</th>
                  <th>Route (Origin &rarr; Destination)</th>
                  <th>Cargo / Weight</th>
                  <th>Assigned Vehicle</th>
                  <th>Assigned Operator</th>
                  <th>Distance</th>
                  <th>Financial Yield</th>
                  <th>Status</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentTableItems.map(t => (
                  <tr key={t.id}>
                    <td className="fw-semibold text-primary">{t.id}</td>
                    <td>
                      <div className="fw-bold">{t.origin} &rarr; {t.destination}</div>
                      <small className="text-muted" style={{ fontSize: '0.75rem' }}>Start Date: {t.startDate.split('T')[0]}</small>
                    </td>
                    <td>
                      <div>{t.cargo}</div>
                      <small className="text-muted" style={{ fontSize: '0.75rem' }}>{t.cargoWeight.toLocaleString()} lbs</small>
                    </td>
                    <td>
                      <div>{t.vehiclePlate}</div>
                      <small className="text-muted" style={{ fontSize: '0.75rem' }}>{t.vehicleType}</small>
                    </td>
                    <td>{t.driverName}</td>
                    <td>{t.distance} mi</td>
                    <td>
                      <div className="text-success fw-bold">{formatCurrency(t.revenue)}</div>
                      <small className="text-danger" style={{ fontSize: '0.75rem' }}>
                        Cost: {formatCurrency((expenses || []).filter(e => e.tripId === t.id).reduce((acc, e) => acc + parseFloat(e.amount || 0), 0))}
                      </small>
                    </td>
                    <td>
                      <span className={`badge badge-premium ${
                        t.status === 'Completed' ? 'badge-success-premium' :
                        t.status === 'In Transit' ? 'badge-info-premium' :
                        t.status === 'Cancelled' ? 'badge-danger-premium' : 'badge-warning-premium'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <div className="d-flex gap-2 justify-content-end">
                        {(t.status === 'Scheduled' || t.status === 'In Transit') && (
                          <button className="btn btn-sm btn-primary-premium py-1" onClick={() => advanceTripState(t)}>
                            {t.status === 'Scheduled' ? 'Start' : 'Complete'}
                          </button>
                        )}
                        <button className="btn btn-sm btn-light border-0" onClick={() => { if (confirm('Cancel trip?')) updateTrip(t.id, { status: 'Cancelled' }); }} disabled={t.status === 'Cancelled' || t.status === 'Completed'}>
                          <i className="bi bi-x-circle text-danger"></i>
                        </button>
                        <button className="btn btn-sm btn-light border-0" onClick={() => { if (confirm('Delete log?')) deleteTrip(t.id); }}>
                          <i className="bi bi-trash text-muted"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table pagination */}
          {totalPages > 1 && (
            <div className="p-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)' }}>
              <span className="small text-muted">
                Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, totalItems)} of {totalItems} dispatches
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
        </div>
      )}

    </div>
  );
}
