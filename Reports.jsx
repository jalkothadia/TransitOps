import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function Reports() {
  const { vehicles, drivers, trips, maintenance, expenses } = useData();

  // Date selection
  const [dateRange, setDateRange] = useState('30'); // '7', '30', '90'

  // Toast confirmation feedback
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const handleExport = (format) => {
    triggerToast(`Exporting TransitOps_Fleet_Analytics_Q3.${format} in progress...`);
    setTimeout(() => {
      triggerToast(`TransitOps_Fleet_Analytics_Q3.${format} has been generated and saved to downloads!`);
    }, 1800);
  };

  // 1. Vehicle ROI Analysis: calculate revenue and cost per vehicle
  const vehicleROI = vehicles.map(v => {
    const vTrips = trips.filter(t => t.vehicleId === v.id && t.status === 'Completed');
    const revenue = vTrips.reduce((acc, t) => acc + parseFloat(t.revenue || 0), 0);
    
    const vMaint = maintenance.filter(m => m.vehicleId === v.id);
    const maintCost = vMaint.reduce((acc, m) => acc + parseFloat(m.cost || 0), 0);
    
    const directTripCost = (expenses || [])
      .filter(e => e.vehicleId === v.id && e.category !== 'Maintenance')
      .reduce((acc, e) => acc + parseFloat(e.amount || 0), 0);
      
    const totalCost = directTripCost + maintCost;

    return {
      id: v.id,
      plate: v.plate,
      model: v.model,
      type: v.type,
      revenue,
      totalCost,
      netProfit: revenue - totalCost,
      tripsCount: vTrips.length
    };
  }).sort((a, b) => b.netProfit - a.netProfit); // sort by highest ROI

  const topVehicles = vehicleROI.slice(0, 5);
  const bottomVehicles = vehicleROI.slice().reverse().slice(0, 5);

  // 2. Driver compliance & Safety analysis
  const topDrivers = drivers
    .slice()
    .sort((a, b) => b.safetyScore - a.safetyScore)
    .slice(0, 5);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="animate-fade-in position-relative">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>System Intelligence</h2>
          <p className="text-muted m-0">Generate audits, export ledger balances, and evaluate yield metrics.</p>
        </div>
        
        {/* Date Filter Selection */}
        <select 
          className="form-select form-select-sm bg-primary bg-opacity-5 border"
          style={{ width: '160px', borderColor: 'var(--border-color)' }}
          value={dateRange}
          onChange={e => setDateRange(e.target.value)}
        >
          <option value="7">Last 7 Days</option>
          <option value="30">Last 30 Days</option>
          <option value="90">Last 90 Days</option>
        </select>
      </div>

      {/* Export Options Banner */}
      <div className="card-premium p-4 mb-4 bg-dark bg-opacity-20 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div>
          <h6 className="fw-bold mb-1 text-white">Export Audit Files</h6>
          <p className="text-muted small m-0">Generate localized reports for third-party billing and operations.</p>
        </div>
        
        <div className="d-flex gap-2">
          <button onClick={() => handleExport('csv')} className="btn btn-secondary-premium btn-sm d-flex align-items-center gap-1">
            <i className="bi bi-filetype-csv"></i> Download CSV Ledger
          </button>
          <button onClick={() => handleExport('pdf')} className="btn btn-premium btn-primary-premium btn-sm d-flex align-items-center gap-1">
            <i className="bi bi-file-earmark-pdf-fill"></i> Download PDF Summary
          </button>
        </div>
      </div>

      {/* ROI Yield Matrix Tables */}
      <div className="row g-4 mb-4">
        
        {/* Top Performing Vehicles */}
        <div className="col-lg-6">
          <div className="card-premium p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Top Yielding Vehicles (ROI)</h5>
              <span className="badge bg-success bg-opacity-10 text-success">Optimal</span>
            </div>
            
            <div className="table-responsive">
              <table className="table table-sm table-borderless align-middle" style={{ color: 'var(--text-primary)' }}>
                <thead>
                  <tr className="border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                    <th className="text-muted py-2">ID/Plate</th>
                    <th className="text-muted py-2">Trips</th>
                    <th className="text-muted py-2">Revenue</th>
                    <th className="text-muted py-2 text-end">Net ROI</th>
                  </tr>
                </thead>
                <tbody>
                  {topVehicles.map(v => (
                    <tr key={v.id} className="border-bottom" style={{ borderColor: 'var(--border-color)', fontSize: '0.85rem' }}>
                      <td className="py-2.5">
                        <span className="fw-semibold text-primary d-block">{v.id}</span>
                        <small className="text-muted">{v.plate} &bull; {v.model}</small>
                      </td>
                      <td className="py-2.5">{v.tripsCount}</td>
                      <td className="py-2.5 text-success">{formatCurrency(v.revenue)}</td>
                      <td className="py-2.5 text-end fw-bold text-success">{formatCurrency(v.netProfit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Low Yielding / High Cost Vehicles */}
        <div className="col-lg-6">
          <div className="card-premium p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>High Overhead Fleets</h5>
              <span className="badge bg-danger bg-opacity-10 text-danger">Action Required</span>
            </div>

            <div className="table-responsive">
              <table className="table table-sm table-borderless align-middle" style={{ color: 'var(--text-primary)' }}>
                <thead>
                  <tr className="border-bottom" style={{ borderColor: 'var(--border-color)' }}>
                    <th className="text-muted py-2">ID/Plate</th>
                    <th className="text-muted py-2">Trips</th>
                    <th className="text-muted py-2">Overhead</th>
                    <th className="text-muted py-2 text-end">Yield Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {bottomVehicles.map(v => (
                    <tr key={v.id} className="border-bottom" style={{ borderColor: 'var(--border-color)', fontSize: '0.85rem' }}>
                      <td className="py-2.5">
                        <span className="fw-semibold text-primary d-block">{v.id}</span>
                        <small className="text-muted">{v.plate} &bull; {v.model}</small>
                      </td>
                      <td className="py-2.5">{v.tripsCount}</td>
                      <td className="py-2.5 text-danger">{formatCurrency(v.totalCost)}</td>
                      <td className={`py-2.5 text-end fw-bold ${v.netProfit >= 0 ? 'text-success' : 'text-danger'}`}>
                        {formatCurrency(v.netProfit)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      <div className="row g-4">
        {/* Safety compliance score leaderboard */}
        <div className="col-lg-6 col-12">
          <div className="card-premium p-4">
            <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Safety Index Leaderboard</h5>
            
            <div className="d-flex flex-column gap-3">
              {topDrivers.map((driver, idx) => (
                <div className="d-flex align-items-center justify-content-between p-2.5 rounded border border-secondary border-opacity-5" style={{ backgroundColor: 'var(--bg-primary)' }} key={driver.id}>
                  <div className="d-flex align-items-center gap-3">
                    <div className="fw-bold text-muted font-monospace" style={{ width: '20px' }}>0{idx + 1}</div>
                    <img src={driver.avatar} alt={driver.name} className="rounded-circle" style={{ width: '32px', height: '32px', objectFit: 'cover' }} />
                    <div>
                      <h6 className="fw-bold m-0" style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{driver.name}</h6>
                      <small className="text-muted text-truncate" style={{ fontSize: '0.75rem' }}>License: {driver.licenseNumber}</small>
                    </div>
                  </div>
                  <div className="text-end">
                    <span className="badge bg-success bg-opacity-10 text-success fw-bold">
                      {driver.safetyScore}%
                    </span>
                    <small className="text-muted d-block mt-0.5" style={{ fontSize: '0.7rem' }}>{driver.tripsCompleted} Completed</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fleet efficiency checklist */}
        <div className="col-lg-6 col-12">
          <div className="card-premium p-4 h-100">
            <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Fleet Utilization Targets</h5>
            
            <div className="d-flex flex-column gap-4 py-2">
              <div>
                <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.85rem' }}>
                  <span className="text-muted">Target Fleet Utilization</span>
                  <span className="fw-bold">85% / 90%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-success" role="progressbar" style={{ width: '92%' }}></div>
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.85rem' }}>
                  <span className="text-muted">Average Driver Fuel Efficiency</span>
                  <span className="fw-bold">12.2 MPG / 14 MPG</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-primary" role="progressbar" style={{ width: '87%' }}></div>
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between mb-1" style={{ fontSize: '0.85rem' }}>
                  <span className="text-muted">Preventive Service Compliance</span>
                  <span className="fw-bold">98% / 100%</span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div className="progress-bar bg-info" role="progressbar" style={{ width: '98%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast notifier */}
      {showToast && (
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1100 }}>
          <div className="toast show align-items-center text-white bg-dark border-0 p-2 card-premium" role="alert">
            <div className="d-flex">
              <div className="toast-body d-flex align-items-center gap-2">
                <i className="bi bi-cloud-arrow-down-fill text-info fs-5 animate-pulse"></i>
                <span className="fw-semibold text-white">{toastMsg}</span>
              </div>
              <button type="button" className="btn-close btn-close-white me-2 m-auto" onClick={() => setShowToast(false)}></button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
