import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { 
  ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip 
} from 'recharts';

export default function Fuel() {
  const { fuelLogs, addFuelLog, vehicles } = useData();

  // Filter States
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Refuel Form States
  const [refuelVehicle, setRefuelVehicle] = useState('');
  const [gallons, setGallons] = useState('');
  const [costPerGal, setCostPerGal] = useState('');
  const [odometer, setOdometer] = useState('');

  // Calculations
  const nonEvVehicles = vehicles.filter(v => v.fuelType !== 'Electric');
  
  const totalCost = fuelLogs.reduce((acc, l) => acc + l.totalCost, 0);
  const totalVolume = fuelLogs.reduce((acc, l) => acc + l.gallonsFilled, 0);
  const avgCostPerGal = fuelLogs.length > 0 ? (totalCost / totalVolume).toFixed(2) : '0.00';
  const averageMpg = fuelLogs.length > 0 ? 12.4 : 0; // standard mock mpg average

  // Filter logs
  const filteredLogs = fuelLogs.filter(l => {
    const matchSearch = l.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
                        l.vehicleId.toLowerCase().includes(search.toLowerCase());
    const matchClass = classFilter ? l.vehicleType === classFilter : true;
    return matchSearch && matchClass;
  });

  const totalItems = filteredLogs.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleRefuelSubmit = (e) => {
    e.preventDefault();
    if (!refuelVehicle || !gallons || !costPerGal) {
      alert('Please fill out all fields');
      return;
    }
    
    addFuelLog({
      vehicleId: refuelVehicle,
      gallonsFilled: parseFloat(gallons),
      costPerGallon: parseFloat(costPerGal),
      date: new Date().toISOString().split('T')[0],
      odometer: odometer ? parseInt(odometer) : 0
    });

    // Reset
    setRefuelVehicle(''); setGallons(''); setCostPerGal(''); setOdometer('');
  };

  // Fuel Consumption Chart Data points (aggregate daily refills for chart)
  const chartData = fuelLogs.slice(0, 10).map(l => ({
    date: l.date,
    cost: l.totalCost,
    volume: l.gallonsFilled
  })).reverse();

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="animate-fade-in">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Fuel Intelligence</h2>
          <p className="text-muted m-0">Monitor consumption trends, average efficiency ratings, and fuel cost charts.</p>
        </div>
        <div className="text-muted small fw-semibold">
          Avg Fuel Cost: ${avgCostPerGal} / gal
        </div>
      </div>

      {/* KPI summaries */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Total Fuel Expenses</span>
            <h4 className="fw-bold text-primary mt-1 mb-0">{formatCurrency(totalCost)}</h4>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Total Fuel Volume</span>
            <h4 className="fw-bold text-info mt-1 mb-0">{totalVolume.toLocaleString()} gal</h4>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Avg Efficiency</span>
            <h4 className="fw-bold text-success mt-1 mb-0">{averageMpg} MPG</h4>
          </div>
        </div>
      </div>

      {/* Analytics chart and Dispatch Refuel form */}
      <div className="row g-4 mb-4">
        
        {/* Cost Analysis Graph */}
        <div className="col-lg-8">
          <div className="card-premium p-4 h-100">
            <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Refueling Cost History</h5>
            <p className="text-muted small mb-4">Cost analysis fluctuations across recent fuel transactions.</p>
            
            <div style={{ width: '100%', height: '240px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="fuelCost" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
                  <Area type="monotone" dataKey="cost" stroke="#2563eb" fillOpacity={1} fill="url(#fuelCost)" strokeWidth={2} name="Total Cost ($)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Refueling Logger Form */}
        <div className="col-lg-4">
          <div className="card-premium p-4 h-100">
            <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Log Refuel Transaction</h5>
            
            <form onSubmit={handleRefuelSubmit} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label text-muted small fw-bold">Select Vehicle</label>
                <select 
                  className="form-select bg-primary bg-opacity-5 border"
                  value={refuelVehicle}
                  onChange={e => setRefuelVehicle(e.target.value)}
                  required
                >
                  <option value="">Choose vehicle...</option>
                  {nonEvVehicles.map(v => (
                    <option key={v.id} value={v.id}>{v.plate} ({v.model})</option>
                  ))}
                </select>
              </div>

              <div className="row g-2">
                <div className="col">
                  <label className="form-label text-muted small fw-bold">Volume (Gallons)</label>
                  <input 
                    type="number" 
                    step="any"
                    className="form-control bg-primary bg-opacity-5 border"
                    placeholder="e.g. 50"
                    value={gallons}
                    onChange={e => setGallons(e.target.value)}
                    required
                  />
                </div>
                <div className="col">
                  <label className="form-label text-muted small fw-bold">Cost per Gal ($)</label>
                  <input 
                    type="number" 
                    step="any"
                    className="form-control bg-primary bg-opacity-5 border"
                    placeholder="e.g. 3.45"
                    value={costPerGal}
                    onChange={e => setCostPerGal(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="form-label text-muted small fw-bold">Odometer (mi) - Optional</label>
                <input 
                  type="number"
                  className="form-control bg-primary bg-opacity-5 border"
                  placeholder="e.g. 104200"
                  value={odometer}
                  onChange={e => setOdometer(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-premium btn-primary-premium w-100 py-2.5 mt-2 fw-semibold">
                Submit Refuel Log
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* Fuel Logs Grid */}
      <div className="card-premium overflow-hidden shadow-sm mb-4">
        <div className="p-3 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2" style={{ borderColor: 'var(--border-color)' }}>
          <h6 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Refueling Transaction Registry</h6>
          
          {/* Quick Filters */}
          <div className="d-flex gap-2">
            <input 
              type="text" 
              className="form-control form-control-sm bg-primary bg-opacity-5 border"
              placeholder="Search plate..."
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
            />
            <select 
              className="form-select form-select-sm bg-primary bg-opacity-5 border"
              value={classFilter}
              onChange={e => { setClassFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="">All Classes</option>
              <option value="Heavy Duty Truck">Heavy Duty</option>
              <option value="Box Truck">Box Truck</option>
              <option value="Sprinter Van">Sprinter Van</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table-premium">
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Vehicle Plate</th>
                <th>Vehicle Type</th>
                <th>Odometer Reading</th>
                <th>Refill Date</th>
                <th>Volume Filled</th>
                <th>Cost Per Gal</th>
                <th className="text-end">Total Transaction</th>
              </tr>
            </thead>
            <tbody>
              {currentLogs.map(l => (
                <tr key={l.id}>
                  <td className="fw-semibold text-primary">{l.id}</td>
                  <td className="fw-bold">{l.vehiclePlate}</td>
                  <td>{l.vehicleType}</td>
                  <td>{l.odometer.toLocaleString()} mi</td>
                  <td>{l.date}</td>
                  <td>{l.gallonsFilled} gallons</td>
                  <td>${l.costPerGallon.toFixed(2)} / gal</td>
                  <td className="text-end fw-bold text-danger">{formatCurrency(l.totalCost)}</td>
                </tr>
              ))}
              {currentLogs.length === 0 && (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-muted">No fuel transactions match criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer */}
        {totalPages > 1 && (
          <div className="p-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)' }}>
            <span className="small text-muted">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, totalItems)} of {totalItems} logs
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

    </div>
  );
}
