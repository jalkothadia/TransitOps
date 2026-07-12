import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function Vehicles() {
  const { vehicles, trips, maintenance, updateVehicle, deleteVehicle, addMaintenance } = useData();

  // Search & Filtering States
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [fuelFilter, setFuelFilter] = useState('');
  
  // Sorting States
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Drawer States
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Edit/Log states
  const [editVehicle, setEditVehicle] = useState(null);
  const [maintLogVehicle, setMaintLogVehicle] = useState(null);
  const [maintCost, setMaintCost] = useState('');
  const [maintType, setMaintType] = useState('Oil & Filter Change');
  const [maintNotes, setMaintNotes] = useState('');

  // Handle Sort Toggle
  const handleSort = (field) => {
    const isAsc = sortField === field && sortDirection === 'asc';
    setSortField(field);
    setSortDirection(isAsc ? 'desc' : 'asc');
  };

  // Filter & Sort Data
  const filteredVehicles = vehicles
    .filter(v => {
      const matchSearch = v.plate.toLowerCase().includes(search.toLowerCase()) || 
                          v.model.toLowerCase().includes(search.toLowerCase()) ||
                          v.id.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter ? v.status === statusFilter : true;
      const matchType = typeFilter ? v.type === typeFilter : true;
      const matchFuel = fuelFilter ? v.fuelType === fuelFilter : true;
      return matchSearch && matchStatus && matchType && matchFuel;
    })
    .sort((a, b) => {
      let valueA = a[sortField];
      let valueB = b[sortField];
      
      // Handle numeric comparisons
      if (typeof valueA === 'number') {
        return sortDirection === 'asc' ? valueA - valueB : valueB - valueA;
      }
      
      // String comparisons
      valueA = String(valueA).toLowerCase();
      valueB = String(valueB).toLowerCase();
      if (valueA < valueB) return sortDirection === 'asc' ? -1 : 1;
      if (valueA > valueB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

  // Pagination calculations
  const totalItems = filteredVehicles.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredVehicles.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Drawer Calculations for Selected Vehicle
  const getVehicleStats = (vId) => {
    const vTrips = trips.filter(t => t.vehicleId === vId && t.status === "Completed");
    const totalRev = vTrips.reduce((acc, t) => acc + t.revenue, 0);
    const totalCost = vTrips.reduce((acc, t) => acc + t.cost, 0);
    const vMaint = maintenance.filter(m => m.vehicleId === vId);
    const totalMaintCost = vMaint.reduce((acc, m) => acc + m.cost, 0);
    return {
      tripsCount: vTrips.length,
      revenue: totalRev,
      costs: totalCost + totalMaintCost,
      roi: totalRev - (totalCost + totalMaintCost),
      maintenanceCount: vMaint.length
    };
  };

  const getVehicleTimeline = (vId) => {
    const vTrips = trips.filter(t => t.vehicleId === vId).map(t => ({
      date: t.startDate.split('T')[0],
      type: 'trip',
      title: `Trip ${t.id} (${t.status})`,
      desc: `${t.origin} to ${t.destination} - Cargo: ${t.cargo}`,
      color: t.status === 'Completed' ? 'success' : t.status === 'In Transit' ? 'primary' : 'warning'
    }));

    const vMaint = maintenance.filter(m => m.vehicleId === vId).map(m => ({
      date: m.date,
      type: 'maintenance',
      title: `Service: ${m.serviceType}`,
      desc: `${m.workshop} - Cost: $${m.cost}`,
      color: 'danger'
    }));

    return [...vTrips, ...vMaint].sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const openDrawer = (vehicle) => {
    setSelectedVehicle(vehicle);
    setDrawerOpen(true);
  };

  const handleLogMaintSubmit = (e) => {
    e.preventDefault();
    if (!maintLogVehicle || !maintCost) return;
    addMaintenance({
      vehicleId: maintLogVehicle.id,
      cost: parseInt(maintCost),
      serviceType: maintType,
      notes: maintNotes,
      status: 'Scheduled',
      date: new Date().toISOString().split('T')[0]
    });
    setMaintLogVehicle(null);
    setMaintCost('');
    setMaintNotes('');
  };

  const handleEditVehicleSubmit = (e) => {
    e.preventDefault();
    if (!editVehicle) return;
    updateVehicle(editVehicle.id, {
      plate: editVehicle.plate,
      model: editVehicle.model,
      type: editVehicle.type,
      fuelType: editVehicle.fuelType,
      odometer: parseInt(editVehicle.odometer)
    });
    setEditVehicle(null);
  };

  // Vehicle image helper
  const getVehicleImg = (type) => {
    if (type === "Heavy Duty Truck") return "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=300&auto=format&fit=crop&q=80";
    if (type === "Box Truck") return "https://images.unsplash.com/photo-1516576885502-d4995f393f5b?w=300&auto=format&fit=crop&q=80";
    if (type === "EV Delivery Van") return "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=300&auto=format&fit=crop&q=80";
    return "https://images.unsplash.com/photo-1516576885502-d4995f393f5b?w=300&auto=format&fit=crop&q=80"; // sprinter
  };

  return (
    <div className="animate-fade-in position-relative">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Fleet Vehicles</h2>
          <p className="text-muted m-0">Inventory grid, monitoring levels, and maintenance triggers.</p>
        </div>
        <div className="text-muted small fw-semibold">
          Active Fleet Count: {vehicles.length} Units
        </div>
      </div>

      {/* Advanced Filters Panel */}
      <div className="card-premium p-3 mb-4">
        <div className="row g-3 align-items-end">
          {/* Search bar */}
          <div className="col-lg-4 col-md-6">
            <label className="form-label text-muted small fw-bold">Search Plate / Model</label>
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border" style={{ borderColor: 'var(--border-color)' }}>
                <i className="bi bi-search text-muted"></i>
              </span>
              <input 
                type="text" 
                className="form-control bg-primary bg-opacity-5 border border-start-0" 
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                placeholder="Search VEH-1025, TX-892..." 
                value={search}
                onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="col-lg-2 col-md-6">
            <label className="form-label text-muted small fw-bold">Status</label>
            <select 
              className="form-select bg-primary bg-opacity-5 border" 
              style={{ borderColor: 'var(--border-color)' }}
              value={statusFilter}
              onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="">All Statuses</option>
              <option value="Available">Available</option>
              <option value="On Route">On Route</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Out of Service">Out of Service</option>
            </select>
          </div>

          {/* Type Filter */}
          <div className="col-lg-2 col-md-6">
            <label className="form-label text-muted small fw-bold">Vehicle Class</label>
            <select 
              className="form-select bg-primary bg-opacity-5 border" 
              style={{ borderColor: 'var(--border-color)' }}
              value={typeFilter}
              onChange={e => { setTypeFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="">All Classes</option>
              <option value="Heavy Duty Truck">Heavy Duty Truck</option>
              <option value="Box Truck">Box Truck</option>
              <option value="Sprinter Van">Sprinter Van</option>
              <option value="EV Delivery Van">EV Delivery Van</option>
            </select>
          </div>

          {/* Fuel Filter */}
          <div className="col-lg-2 col-md-6">
            <label className="form-label text-muted small fw-bold">Energy Source</label>
            <select 
              className="form-select bg-primary bg-opacity-5 border" 
              style={{ borderColor: 'var(--border-color)' }}
              value={fuelFilter}
              onChange={e => { setFuelFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="">All Fuels</option>
              <option value="Diesel">Diesel</option>
              <option value="Gasoline">Gasoline</option>
              <option value="Electric">Electric</option>
            </select>
          </div>

          {/* Clear Filters */}
          <div className="col-lg-2 col-md-6 text-end">
            <button 
              className="btn btn-secondary-premium w-100 py-2 btn-sm fw-semibold"
              onClick={() => { setSearch(''); setStatusFilter(''); setTypeFilter(''); setFuelFilter(''); }}
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      {/* Enterprise Data Grid */}
      <div className="card-premium overflow-hidden mb-4 shadow-sm">
        <div className="table-responsive" style={{ maxHeight: '550px' }}>
          <table className="table-premium">
            <thead>
              <tr>
                <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>
                  ID <i className={`bi ${sortField === 'id' ? (sortDirection === 'asc' ? 'bi-sort-up' : 'bi-sort-down') : 'bi-arrow-down-up'} ms-1`}></i>
                </th>
                <th onClick={() => handleSort('plate')} style={{ cursor: 'pointer' }}>
                  Plate <i className={`bi ${sortField === 'plate' ? (sortDirection === 'asc' ? 'bi-sort-up' : 'bi-sort-down') : 'bi-arrow-down-up'} ms-1`}></i>
                </th>
                <th>Model Class</th>
                <th onClick={() => handleSort('odometer')} style={{ cursor: 'pointer' }}>
                  Odometer <i className={`bi ${sortField === 'odometer' ? (sortDirection === 'asc' ? 'bi-sort-up' : 'bi-sort-down') : 'bi-arrow-down-up'} ms-1`}></i>
                </th>
                <th>Fuel/Charge</th>
                <th onClick={() => handleSort('status')} style={{ cursor: 'pointer' }}>
                  Status <i className={`bi ${sortField === 'status' ? (sortDirection === 'asc' ? 'bi-sort-up' : 'bi-sort-down') : 'bi-arrow-down-up'} ms-1`}></i>
                </th>
                <th onClick={() => handleSort('healthScore')} style={{ cursor: 'pointer' }}>
                  Health <i className={`bi ${sortField === 'healthScore' ? (sortDirection === 'asc' ? 'bi-sort-up' : 'bi-sort-down') : 'bi-arrow-down-up'} ms-1`}></i>
                </th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map(v => (
                <tr key={v.id}>
                  <td className="fw-semibold text-primary">{v.id}</td>
                  <td className="fw-medium">{v.plate}</td>
                  <td>
                    <div>{v.model}</div>
                    <small className="text-muted" style={{ fontSize: '0.75rem' }}>{v.type} &bull; {v.fuelType}</small>
                  </td>
                  <td>{v.odometer.toLocaleString()} mi</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <div className="progress flex-grow-1" style={{ height: '6px', minWidth: '60px' }}>
                        <div 
                          className={`progress-bar ${v.fuelLevel < 20 ? 'bg-danger' : v.fuelType === 'Electric' ? 'bg-info' : 'bg-success'}`} 
                          role="progressbar" 
                          style={{ width: `${v.fuelLevel}%` }}
                        ></div>
                      </div>
                      <small className="fw-semibold">{v.fuelLevel}%</small>
                    </div>
                  </td>
                  <td>
                    <span className={`badge badge-premium ${
                      v.status === 'Available' ? 'badge-success-premium' :
                      v.status === 'On Route' ? 'badge-info-premium' :
                      v.status === 'Maintenance' ? 'badge-warning-premium' : 'badge-danger-premium'
                    }`}>
                      {v.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <span className={`d-inline-block rounded-circle p-1 ${v.healthScore > 85 ? 'bg-success' : v.healthScore > 65 ? 'bg-warning' : 'bg-danger'}`}></span>
                      <span className="fw-bold">{v.healthScore}%</span>
                    </div>
                  </td>
                  <td className="text-end">
                    <div className="dropdown d-inline-block">
                      <button 
                        className="btn btn-sm btn-light border-0 dropdown-toggle-nocaret hover-lift" 
                        data-bs-toggle="dropdown" 
                        onClick={() => openDrawer(v)}
                        style={{ background: 'transparent' }}
                      >
                        <i className="bi bi-eye-fill fs-6 text-primary me-2" title="Inspect Vehicle"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-light border-0 dropdown-toggle-nocaret hover-lift" 
                        onClick={(e) => { e.stopPropagation(); setEditVehicle(v); }}
                        style={{ background: 'transparent' }}
                      >
                        <i className="bi bi-pencil-fill fs-6 text-secondary me-2" title="Edit Vehicle"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-light border-0 dropdown-toggle-nocaret hover-lift" 
                        onClick={(e) => { e.stopPropagation(); setMaintLogVehicle(v); }}
                        style={{ background: 'transparent' }}
                      >
                        <i className="bi bi-wrench-adjustable fs-6 text-warning me-2" title="Log Service"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-light border-0 dropdown-toggle-nocaret hover-lift" 
                        onClick={(e) => { e.stopPropagation(); if (confirm(`Remove vehicle ${v.id}?`)) deleteVehicle(v.id); }}
                        style={{ background: 'transparent' }}
                      >
                        <i className="bi bi-trash-fill fs-6 text-danger" title="Retire Vehicle"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {currentItems.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-5 text-muted">
                    <i className="bi bi-truck-flatbed fs-2 mb-2 d-block"></i>
                    No vehicles found matching filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        {totalPages > 1 && (
          <div className="p-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)' }}>
            <span className="small text-muted">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, totalItems)} of {totalItems} fleets
            </span>
            <div className="d-flex gap-1">
              <button 
                className="btn btn-sm btn-secondary-premium" 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              {[...Array(totalPages)].map((_, index) => (
                <button 
                  key={index} 
                  className={`btn btn-sm ${currentPage === index + 1 ? 'btn-primary-premium text-white' : 'btn-secondary-premium'}`}
                  onClick={() => handlePageChange(index + 1)}
                >
                  {index + 1}
                </button>
              ))}
              <button 
                className="btn btn-sm btn-secondary-premium" 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Floating Detailed Slide-out Drawer */}
      {selectedVehicle && (
        <>
          <div className={`drawer-overlay ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)}></div>
          <div className={`drawer-premium ${drawerOpen ? 'open' : ''}`}>
            
            <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom" style={{ borderColor: 'var(--border-color)' }}>
              <div>
                <span className="text-primary fw-bold fs-7 uppercase">{selectedVehicle.id}</span>
                <h4 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>{selectedVehicle.plate}</h4>
              </div>
              <button className="btn-close" onClick={() => setDrawerOpen(false)} style={{ filter: 'var(--close-filter)' }}></button>
            </div>

            {/* Vehicle Image */}
            <div className="rounded-3 overflow-hidden mb-4 position-relative" style={{ height: '160px' }}>
              <img 
                src={getVehicleImg(selectedVehicle.type)} 
                alt={selectedVehicle.model} 
                className="w-100 h-100 object-fit-cover"
              />
              <div className="position-absolute bottom-0 start-0 p-3 bg-dark bg-opacity-60 text-white w-100">
                <div className="fw-bold text-truncate">{selectedVehicle.model}</div>
                <small className="text-white-50">{selectedVehicle.type}</small>
              </div>
            </div>

            {/* Health Meter */}
            <div className="card-premium p-3 mb-4">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="small text-muted fw-bold">Vehicle Diagnostics Status</span>
                <span className={`badge badge-premium ${selectedVehicle.healthScore > 85 ? 'badge-success-premium' : 'badge-warning-premium'}`}>{selectedVehicle.healthScore > 85 ? 'Optimal' : 'Needs Inspection'}</span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="progress flex-grow-1" style={{ height: '8px' }}>
                  <div 
                    className={`progress-bar ${selectedVehicle.healthScore > 85 ? 'bg-success' : selectedVehicle.healthScore > 65 ? 'bg-warning' : 'bg-danger'}`} 
                    role="progressbar" 
                    style={{ width: `${selectedVehicle.healthScore}%` }}
                  ></div>
                </div>
                <span className="fw-bold fs-5">{selectedVehicle.healthScore}%</span>
              </div>
            </div>

            {/* General Specs */}
            <h6 className="fw-bold mb-3 text-muted">Specifications & Telematics</h6>
            <div className="row g-3 mb-4">
              <div className="col-6">
                <div className="p-2 border rounded bg-primary bg-opacity-5" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="text-muted small">Odometer</div>
                  <div className="fw-bold" style={{ color: 'var(--text-primary)' }}>{selectedVehicle.odometer.toLocaleString()} mi</div>
                </div>
              </div>
              <div className="col-6">
                <div className="p-2 border rounded bg-primary bg-opacity-5" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="text-muted small">Average Velocity</div>
                  <div className="fw-bold" style={{ color: 'var(--text-primary)' }}>{selectedVehicle.avgSpeed} mph</div>
                </div>
              </div>
              <div className="col-6">
                <div className="p-2 border rounded bg-primary bg-opacity-5" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="text-muted small">Cargo Limit</div>
                  <div className="fw-bold" style={{ color: 'var(--text-primary)' }}>{selectedVehicle.cargoCapacity.toLocaleString()} lbs</div>
                </div>
              </div>
              <div className="col-6">
                <div className="p-2 border rounded bg-primary bg-opacity-5" style={{ borderColor: 'var(--border-color)' }}>
                  <div className="text-muted small">Fuel/Battery Tank</div>
                  <div className="fw-bold" style={{ color: 'var(--text-primary)' }}>{selectedVehicle.fuelCapacity} {selectedVehicle.fuelType === 'Electric' ? 'kWh' : 'Gal'}</div>
                </div>
              </div>
            </div>

            {/* ROI Metrics */}
            <h6 className="fw-bold mb-3 text-muted">Financial Yield (ROI)</h6>
            {(() => {
              const stats = getVehicleStats(selectedVehicle.id);
              return (
                <div className="p-3 border rounded-3 bg-dark bg-opacity-20 text-white mb-4">
                  <div className="row text-center">
                    <div className="col-4 border-end border-white border-opacity-10">
                      <small className="text-muted d-block small">Trips</small>
                      <span className="fw-bold text-white">{stats.tripsCount}</span>
                    </div>
                    <div className="col-4 border-end border-white border-opacity-10">
                      <small className="text-muted d-block small">Revenue</small>
                      <span className="fw-bold text-success">${stats.revenue.toLocaleString()}</span>
                    </div>
                    <div className="col-4">
                      <small className="text-muted d-block small">ROI Yield</small>
                      <span className={`fw-bold ${stats.roi >= 0 ? 'text-success' : 'text-danger'}`}>
                        ${stats.roi.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* History timeline */}
            <h6 className="fw-bold mb-3 text-muted">Operations Timeline</h6>
            <div className="timeline-premium">
              {getVehicleTimeline(selectedVehicle.id).map((item, idx) => (
                <div className={`timeline-item ${item.color}`} key={idx}>
                  <small className="text-muted d-block">{item.date}</small>
                  <div className="fw-bold" style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>{item.title}</div>
                  <p className="text-muted small m-0">{item.desc}</p>
                </div>
              ))}
              {getVehicleTimeline(selectedVehicle.id).length === 0 && (
                <div className="text-muted small text-center py-3">No activity logs recorded for this vehicle.</div>
              )}
            </div>

          </div>
        </>
      )}

      {/* Edit Vehicle Modal dialog */}
      {editVehicle && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content card-premium" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
              <div className="modal-header border-bottom border-secondary border-opacity-10">
                <h5 className="modal-title fw-bold text-primary">Modify Vehicle: {editVehicle.id}</h5>
                <button type="button" className="btn-close" onClick={() => setEditVehicle(null)} style={{ filter: 'var(--close-filter)' }}></button>
              </div>
              <form onSubmit={handleEditVehicleSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label text-muted small fw-bold">Plate Number</label>
                    <input type="text" className="form-control bg-primary bg-opacity-5 border" value={editVehicle.plate} onChange={e => setEditVehicle({...editVehicle, plate: e.target.value})} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Model Name</label>
                    <input type="text" className="form-control bg-primary bg-opacity-5 border" value={editVehicle.model} onChange={e => setEditVehicle({...editVehicle, model: e.target.value})} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Odometer (mi)</label>
                    <input type="number" className="form-control bg-primary bg-opacity-5 border" value={editVehicle.odometer} onChange={e => setEditVehicle({...editVehicle, odometer: e.target.value})} required />
                  </div>
                  <div className="row g-2">
                    <div className="col">
                      <label className="form-label text-muted small fw-bold">Vehicle Class</label>
                      <select className="form-select bg-primary bg-opacity-5 border" value={editVehicle.type} onChange={e => setEditVehicle({...editVehicle, type: e.target.value})}>
                        <option value="Heavy Duty Truck">Heavy Duty Truck</option>
                        <option value="Box Truck">Box Truck</option>
                        <option value="Sprinter Van">Sprinter Van</option>
                        <option value="EV Delivery Van">EV Delivery Van</option>
                      </select>
                    </div>
                    <div className="col">
                      <label className="form-label text-muted small fw-bold">Fuel Type</label>
                      <select className="form-select bg-primary bg-opacity-5 border" value={editVehicle.fuelType} onChange={e => setEditVehicle({...editVehicle, fuelType: e.target.value})}>
                        <option value="Diesel">Diesel</option>
                        <option value="Gasoline">Gasoline</option>
                        <option value="Electric">Electric</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-top border-secondary border-opacity-10">
                  <button type="button" className="btn btn-secondary-premium btn-sm" onClick={() => setEditVehicle(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary-premium btn-sm">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Log Maintenance Modal dialog */}
      {maintLogVehicle && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content card-premium" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
              <div className="modal-header border-bottom border-secondary border-opacity-10">
                <h5 className="modal-title fw-bold text-primary">Log Service: {maintLogVehicle.plate}</h5>
                <button type="button" className="btn-close" onClick={() => setMaintLogVehicle(null)} style={{ filter: 'var(--close-filter)' }}></button>
              </div>
              <form onSubmit={handleLogMaintSubmit}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label text-muted small fw-bold">Service Type</label>
                    <select className="form-select bg-primary bg-opacity-5 border" value={maintType} onChange={e => setMaintType(e.target.value)}>
                      <option value="Oil & Filter Change">Oil & Filter Change</option>
                      <option value="Brake Replacement">Brake Replacement</option>
                      <option value="Tire Rotation & Balancing">Tire Rotation & Balancing</option>
                      <option value="Engine Diagnostic">Engine Diagnostic</option>
                      <option value="AC System Service">AC System Service</option>
                      <option value="Electrical Repair">Electrical Repair</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Estimated Cost ($)</label>
                    <input type="number" className="form-control bg-primary bg-opacity-5 border" placeholder="e.g. 350" value={maintCost} onChange={e => setMaintCost(e.target.value)} required />
                  </div>
                  <div>
                    <label className="form-label text-muted small fw-bold">Mechanic Notes</label>
                    <textarea className="form-control bg-primary bg-opacity-5 border" placeholder="Explain details..." value={maintNotes} onChange={e => setMaintNotes(e.target.value)} rows="3" required></textarea>
                  </div>
                </div>
                <div className="modal-footer border-top border-secondary border-opacity-10">
                  <button type="button" className="btn btn-secondary-premium btn-sm" onClick={() => setMaintLogVehicle(null)}>Cancel</button>
                  <button type="submit" className="btn btn-primary-premium btn-sm">Schedule Ticket</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
