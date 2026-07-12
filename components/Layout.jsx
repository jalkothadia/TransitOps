import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useData } from '../context/DataContext';

export default function Layout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  
  // States for Quick Add form
  const { vehicles, drivers, addTrip, addMaintenance, addExpense } = useData();
  const [quickType, setQuickType] = useState('trip'); // 'trip', 'maintenance', 'expense'
  
  // Trip fields
  const [tripOrigin, setTripOrigin] = useState('');
  const [tripDest, setTripDest] = useState('');
  const [tripDist, setTripDist] = useState('');
  const [tripCargo, setTripCargo] = useState('');
  const [tripDriver, setTripDriver] = useState('');
  const [tripVehicle, setTripVehicle] = useState('');
  const [tripStatus, setTripStatus] = useState('Scheduled');

  // Maintenance fields
  const [maintVehicle, setMaintVehicle] = useState('');
  const [maintCost, setMaintCost] = useState('');
  const [maintType, setMaintType] = useState('Oil & Filter Change');
  const [maintStatus, setMaintStatus] = useState('Scheduled');
  const [maintWorkshop, setMaintWorkshop] = useState('TransitOps Main Depot Shop');

  // Expense fields
  const [expCategory, setExpCategory] = useState('Office Operations');
  const [expAmount, setExpAmount] = useState('');
  const [expDesc, setExpDesc] = useState('');
  const [expDate, setExpDate] = useState(new Date().toISOString().split('T')[0]);

  // Toast confirmation feedback
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const handleQuickAddSubmit = (e) => {
    e.preventDefault();
    if (quickType === 'trip') {
      if (!tripOrigin || !tripDest || !tripDist || !tripDriver || !tripVehicle) {
        alert('Please fill out all fields');
        return;
      }
      addTrip({
        origin: tripOrigin,
        destination: tripDest,
        distance: parseInt(tripDist),
        cargo: tripCargo || 'General Freight',
        cargoWeight: 4000,
        driverId: tripDriver,
        vehicleId: tripVehicle,
        status: tripStatus
      });
      triggerToast(`Trip from ${tripOrigin} to ${tripDest} dispatched successfully!`);
      // Reset
      setTripOrigin(''); setTripDest(''); setTripDist(''); setTripCargo(''); setTripDriver(''); setTripVehicle('');
    } else if (quickType === 'maintenance') {
      if (!maintVehicle || !maintCost) {
        alert('Please select vehicle and specify cost');
        return;
      }
      addMaintenance({
        vehicleId: maintVehicle,
        cost: parseInt(maintCost),
        serviceType: maintType,
        status: maintStatus,
        workshop: maintWorkshop,
        date: new Date().toISOString().split('T')[0]
      });
      triggerToast(`Maintenance record logged successfully for vehicle ${maintVehicle}!`);
      setMaintVehicle(''); setMaintCost('');
    } else {
      if (!expAmount || !expDesc) {
        alert('Please enter amount and description');
        return;
      }
      addExpense({
        category: expCategory,
        amount: parseFloat(expAmount),
        description: expDesc,
        date: expDate
      });
      triggerToast(`Expense of $${expAmount} recorded under ${expCategory}!`);
      setExpAmount(''); setExpDesc('');
    }
    setQuickAddOpen(false);
  };

  return (
    <div className="d-flex min-vh-100 bg-primary-container" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Sidebar Navigation */}
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />

      {/* Main Panel Content Area */}
      <div 
        className="flex-grow-1 d-flex flex-column"
        style={{ 
          marginLeft: sidebarCollapsed ? '72px' : '260px', 
          transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          minWidth: 0
        }}
      >
        <Navbar collapsed={sidebarCollapsed} onOpenQuickAdd={() => setQuickAddOpen(true)} />

        <main className="flex-grow-1 p-4" style={{ marginTop: '64px', minHeight: 'calc(100vh - 120px)' }}>
          <Outlet />
        </main>

        <footer className="py-3 px-4 border-top text-center text-muted" style={{ fontSize: '0.8rem', borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-card)' }}>
          <div>&copy; 2026 TransitOps Inc. All rights reserved. &bull; Enterprise Fleet Administration v2.4.1</div>
        </footer>
      </div>

      {/* Quick Add Modal */}
      {quickAddOpen && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', zIndex: 1060 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content card-premium p-0" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}>
              <div className="modal-header border-bottom border-secondary border-opacity-10 p-3">
                <h5 className="modal-title fw-bold text-primary">Quick Dispatch Operations</h5>
                <button type="button" className="btn-close" onClick={() => setQuickAddOpen(false)} style={{ filter: 'var(--close-filter)' }}></button>
              </div>
              <div className="modal-body p-4">
                {/* Mode Select Tabs */}
                <div className="d-flex gap-2 mb-4 bg-primary bg-opacity-5 p-1 rounded-3">
                  <button 
                    type="button" 
                    className={`btn btn-sm flex-grow-1 py-2 ${quickType === 'trip' ? 'btn-primary-premium text-white' : 'btn-light border-0 bg-transparent text-secondary'}`}
                    onClick={() => setQuickType('trip')}
                  >
                    <i className="bi bi-map me-1"></i> Trip Dispatch
                  </button>
                  <button 
                    type="button" 
                    className={`btn btn-sm flex-grow-1 py-2 ${quickType === 'maintenance' ? 'btn-primary-premium text-white' : 'btn-light border-0 bg-transparent text-secondary'}`}
                    onClick={() => setQuickType('maintenance')}
                  >
                    <i className="bi bi-wrench-adjustable me-1"></i> Maintenance
                  </button>
                  <button 
                    type="button" 
                    className={`btn btn-sm flex-grow-1 py-2 ${quickType === 'expense' ? 'btn-primary-premium text-white' : 'btn-light border-0 bg-transparent text-secondary'}`}
                    onClick={() => setQuickType('expense')}
                  >
                    <i className="bi bi-currency-dollar me-1"></i> Log Expense
                  </button>
                </div>

                <form onSubmit={handleQuickAddSubmit}>
                  {quickType === 'trip' && (
                    <div className="d-flex flex-column gap-3 animate-fade-in">
                      <div className="row g-2">
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Origin City</label>
                          <input type="text" className="form-control bg-primary bg-opacity-5 border" placeholder="e.g. Dallas, TX" value={tripOrigin} onChange={e => setTripOrigin(e.target.value)} required />
                        </div>
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Destination City</label>
                          <input type="text" className="form-control bg-primary bg-opacity-5 border" placeholder="e.g. Chicago, IL" value={tripDest} onChange={e => setTripDest(e.target.value)} required />
                        </div>
                      </div>
                      <div className="row g-2">
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Distance (miles)</label>
                          <input type="number" className="form-control bg-primary bg-opacity-5 border" placeholder="e.g. 500" value={tripDist} onChange={e => setTripDist(e.target.value)} required />
                        </div>
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Cargo Description</label>
                          <input type="text" className="form-control bg-primary bg-opacity-5 border" placeholder="e.g. Electronics" value={tripCargo} onChange={e => setTripCargo(e.target.value)} />
                        </div>
                      </div>
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Assign Driver</label>
                        <select className="form-select bg-primary bg-opacity-5 border" value={tripDriver} onChange={e => setTripDriver(e.target.value)} required>
                          <option value="">Select On Duty Driver</option>
                          {drivers.filter(d => d.status === "Available" || d.status === "On Duty").map(d => (
                            <option key={d.id} value={d.id}>{d.name} (Score: {d.safetyScore})</option>
                          ))}
                        </select>
                      </div>
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Assign Fleet Vehicle</label>
                        <select className="form-select bg-primary bg-opacity-5 border" value={tripVehicle} onChange={e => setTripVehicle(e.target.value)} required>
                          <option value="">Select Available Vehicle</option>
                          {vehicles.filter(v => v.status === "Available").map(v => (
                            <option key={v.id} value={v.id}>{v.plate} - {v.model} ({v.type})</option>
                          ))}
                        </select>
                      </div>
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Initial Status</label>
                        <select className="form-select bg-primary bg-opacity-5 border" value={tripStatus} onChange={e => setTripStatus(e.target.value)}>
                          <option value="Scheduled">Scheduled</option>
                          <option value="In Transit">In Transit</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {quickType === 'maintenance' && (
                    <div className="d-flex flex-column gap-3 animate-fade-in">
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Select Fleet Vehicle</label>
                        <select className="form-select bg-primary bg-opacity-5 border" value={maintVehicle} onChange={e => setMaintVehicle(e.target.value)} required>
                          <option value="">Select Vehicle</option>
                          {vehicles.map(v => (
                            <option key={v.id} value={v.id}>{v.plate} - {v.model} ({v.status})</option>
                          ))}
                        </select>
                      </div>
                      <div className="row g-2">
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Service Type</label>
                          <select className="form-select bg-primary bg-opacity-5 border" value={maintType} onChange={e => setMaintType(e.target.value)}>
                            <option value="Oil & Filter Change">Oil & Filter Change</option>
                            <option value="Brake Replacement">Brake Replacement</option>
                            <option value="Tire Rotation & Balancing">Tire Rotation & Balancing</option>
                            <option value="Engine Diagnostic">Engine Diagnostic</option>
                            <option value="AC System Service">AC System Service</option>
                            <option value="Electrical Repair">Electrical Repair</option>
                          </select>
                        </div>
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Service Cost ($)</label>
                          <input type="number" className="form-control bg-primary bg-opacity-5 border" placeholder="500" value={maintCost} onChange={e => setMaintCost(e.target.value)} required />
                        </div>
                      </div>
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Workshop Location</label>
                        <select className="form-select bg-primary bg-opacity-5 border" value={maintWorkshop} onChange={e => setMaintWorkshop(e.target.value)}>
                          <option value="TransitOps Main Depot Shop">TransitOps Main Depot Shop</option>
                          <option value="East Coast Fleet Services">East Coast Fleet Services</option>
                          <option value="Dallas Heavy Truck Repair">Dallas Heavy Truck Repair</option>
                          <option value="Apex Fleet Maintenance">Apex Fleet Maintenance</option>
                        </select>
                      </div>
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Status</label>
                        <select className="form-select bg-primary bg-opacity-5 border" value={maintStatus} onChange={e => setMaintStatus(e.target.value)}>
                          <option value="Scheduled">Scheduled</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {quickType === 'expense' && (
                    <div className="d-flex flex-column gap-3 animate-fade-in">
                      <div className="row g-2">
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Category</label>
                          <select className="form-select bg-primary bg-opacity-5 border" value={expCategory} onChange={e => setExpCategory(e.target.value)}>
                            <option value="Office Operations">Office Operations</option>
                            <option value="Fuel">Fuel Procurement</option>
                            <option value="Maintenance">Maintenance Parts</option>
                            <option value="Driver Salaries">Driver Wage Settlement</option>
                            <option value="Insurance">Policy Premium</option>
                            <option value="Tolls & Permits">Tolls & Permits</option>
                          </select>
                        </div>
                        <div className="col">
                          <label className="form-label text-muted small fw-semibold">Cost Amount ($)</label>
                          <input type="number" step="any" className="form-control bg-primary bg-opacity-5 border" placeholder="e.g. 150" value={expAmount} onChange={e => setExpAmount(e.target.value)} required />
                        </div>
                      </div>
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Expense Description</label>
                        <input type="text" className="form-control bg-primary bg-opacity-5 border" placeholder="e.g. Replacement engine filter parts" value={expDesc} onChange={e => setExpDesc(e.target.value)} required />
                      </div>
                      <div className="col">
                        <label className="form-label text-muted small fw-semibold">Record Date</label>
                        <input type="date" className="form-control bg-primary bg-opacity-5 border" value={expDate} onChange={e => setExpDate(e.target.value)} />
                      </div>
                    </div>
                  )}

                  <div className="mt-4 d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-secondary-premium btn-sm px-4" onClick={() => setQuickAddOpen(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary-premium btn-sm px-4">Dispatch & Log</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reusable Toast Notifications */}
      {showToast && (
        <div 
          className="position-fixed bottom-0 end-0 p-3" 
          style={{ zIndex: 1100 }}
        >
          <div className="toast show align-items-center text-white bg-dark border-0 p-2 card-premium" role="alert" aria-live="assertive" aria-atomic="true">
            <div className="d-flex justify-content-between align-items-center">
              <div className="toast-body d-flex align-items-center gap-2">
                <i className="bi bi-check-circle-fill text-success fs-5"></i>
                <span className="fw-semibold text-white">{toastMsg}</span>
              </div>
              <button type="button" className="btn-close btn-close-white me-2" onClick={() => setShowToast(false)}></button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
