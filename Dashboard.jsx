import React from 'react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { 
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area,
  LineChart, Line
} from 'recharts';

export default function Dashboard() {
  const { vehicles, drivers, trips, maintenance, expenses } = useData();
  const navigate = useNavigate();

  // Dynamic KPI Calculations
  const totalVehicles = vehicles.length;
  const activeVehicles = vehicles.filter(v => v.status === "On Route").length;
  const availableVehicles = vehicles.filter(v => v.status === "Available").length;
  const maintVehicles = vehicles.filter(v => v.status === "Maintenance").length;
  
  const totalDrivers = drivers.length;
  const driversOnDuty = drivers.filter(d => d.status === "On Duty").length;
  
  const fleetUtilization = totalVehicles > 0 ? Math.round((activeVehicles / totalVehicles) * 100) : 0;

  // Financial aggregates (only completed trips count as direct revenue, all expenses are added)
  const completedTrips = trips.filter(t => t.status === "Completed");
  const totalRevenue = completedTrips.reduce((acc, t) => acc + parseFloat(t.revenue || 0), 0);
  const totalCost = expenses.reduce((acc, e) => acc + parseFloat(e.amount || 0), 0);
  const netProfit = totalRevenue - totalCost;

  // 1. Chart: Vehicle Status Pie
  const vehicleStatusData = [
    { name: 'On Route', value: activeVehicles, color: '#2563eb' },
    { name: 'Available', value: availableVehicles, color: '#10b981' },
    { name: 'Maintenance', value: maintVehicles, color: '#f59e0b' },
    { name: 'Out of Service', value: vehicles.filter(v => v.status === "Out of Service").length, color: '#ef4444' }
  ];

  // 2. Chart: Monthly Finance Trend (Aggregate last 3 months: May, June, July)
  // Let's build a simple aggregate based on mock data
  const monthlyData = [
    { name: 'May 2026', Revenue: 184000, Expenses: 98000, Uptime: 96 },
    { name: 'June 2026', Revenue: 215000, Expenses: 112000, Uptime: 98 },
    { name: 'July 2026', Revenue: totalRevenue > 0 ? totalRevenue : 242000, Expenses: totalCost > 0 ? totalCost : 125000, Uptime: fleetUtilization || 95 }
  ];

  // 3. Fuel Consumption Trend (Recent days)
  const dailyFuelData = [
    { date: '07/06', consumption: 320, cost: 980 },
    { date: '07/07', consumption: 290, cost: 890 },
    { date: '07/08', consumption: 345, cost: 1040 },
    { date: '07/09', consumption: 310, cost: 950 },
    { date: '07/10', consumption: 280, cost: 860 },
    { date: '07/11', consumption: 360, cost: 1100 },
    { date: '07/12', consumption: 305, cost: 920 }
  ];

  // Format currency helpers
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="animate-fade-in">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Command Dashboard</h2>
          <p className="text-muted m-0">Real-time status analysis of your global fleet operations.</p>
        </div>
        
        {/* Quick Operations Button List */}
        <div className="d-flex gap-2">
          <button onClick={() => navigate('/trips')} className="btn btn-secondary-premium btn-sm d-flex align-items-center gap-1">
            <i className="bi bi-compass"></i> Operations Map
          </button>
          <button onClick={() => navigate('/reports')} className="btn btn-premium btn-primary-premium btn-sm d-flex align-items-center gap-1">
            <i className="bi bi-download"></i> System Reports
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="row g-3 mb-4">
        {/* Card 1: Active Vehicles */}
        <div className="col-xl-3 col-md-6">
          <div className="card-premium card-stat p-3 d-flex flex-column justify-content-between h-100">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-semibold text-uppercase">Active Fleets</span>
              <div className="rounded bg-primary bg-opacity-10 p-2 text-primary">
                <i className="bi bi-truck fs-5"></i>
              </div>
            </div>
            <div>
              <h3 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>{activeVehicles} <span className="text-muted fs-6 fw-normal">/ {totalVehicles}</span></h3>
              <div className="progress mb-2" style={{ height: '6px' }}>
                <div className="progress-bar bg-primary" role="progressbar" style={{ width: `${(activeVehicles/totalVehicles)*100}%` }}></div>
              </div>
              <small className="text-success fw-medium">
                <i className="bi bi-arrow-up-right me-1"></i> Uptime: {fleetUtilization}%
              </small>
            </div>
          </div>
        </div>

        {/* Card 2: Maintenance Status */}
        <div className="col-xl-3 col-md-6">
          <div className="card-premium card-stat p-3 d-flex flex-column justify-content-between h-100" style={{ borderLeftColor: 'var(--warning)' }}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-semibold text-uppercase">In Maintenance</span>
              <div className="rounded bg-warning bg-opacity-10 p-2 text-warning">
                <i className="bi bi-wrench-adjustable fs-5"></i>
              </div>
            </div>
            <div>
              <h3 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>{maintVehicles}</h3>
              <small className="text-muted">Currently in workshops</small>
              <div className="mt-2 text-warning fw-semibold" style={{ fontSize: '0.8rem' }}>
                <i className="bi bi-exclamation-triangle me-1"></i> {maintenance.filter(m => m.status === 'In Progress').length} in progress
              </div>
            </div>
          </div>
        </div>

        {/* Card 3: Driver Capacity */}
        <div className="col-xl-3 col-md-6">
          <div className="card-premium card-stat p-3 d-flex flex-column justify-content-between h-100">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-semibold text-uppercase">Drivers On Duty</span>
              <div className="rounded bg-success bg-opacity-10 p-2 text-success">
                <i className="bi bi-people-fill fs-5"></i>
              </div>
            </div>
            <div>
              <h3 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>{driversOnDuty} <span className="text-muted fs-6 fw-normal">/ {totalDrivers}</span></h3>
              <small className="text-muted">Active routes dispatch</small>
              <div className="mt-2 text-success fw-semibold" style={{ fontSize: '0.8rem' }}>
                <i className="bi bi-shield-check me-1"></i> Avg Safety Score: {Math.round(drivers.reduce((acc, d) => acc + d.safetyScore, 0)/drivers.length || 0)}%
              </div>
            </div>
          </div>
        </div>

        {/* Card 4: Monthly Earnings */}
        <div className="col-xl-3 col-md-6">
          <div className="card-premium card-stat p-3 d-flex flex-column justify-content-between h-100">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-semibold text-uppercase">Net Monthly Profit</span>
              <div className="rounded bg-info bg-opacity-10 p-2 text-info">
                <i className="bi bi-piggy-bank-fill fs-5"></i>
              </div>
            </div>
            <div>
              <h3 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>{formatCurrency(netProfit)}</h3>
              <small className="text-muted">Revenue: {formatCurrency(totalRevenue)}</small>
              <div className="mt-2 text-muted fw-semibold" style={{ fontSize: '0.8rem' }}>
                Cost Overhead: <span className="text-danger">{formatCurrency(totalCost)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Visual Grid */}
      <div className="row g-4 mb-4">
        {/* Financial Flow Bar Chart */}
        <div className="col-lg-8">
          <div className="card-premium p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Revenue vs Cost Overview</h5>
                <p className="text-muted small m-0">Comparative operational profit index margins.</p>
              </div>
              <span className="badge bg-primary bg-opacity-10 text-primary">Bi-Weekly Sync</span>
            </div>
            <div style={{ width: '100%', height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Bar dataKey="Revenue" fill="#2563eb" radius={[4, 4, 0, 0]} barSize={40} />
                  <Bar dataKey="Expenses" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Vehicle Status Pie Chart */}
        <div className="col-lg-4">
          <div className="card-premium p-4 h-100">
            <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Vehicle Status Distribution</h5>
            <p className="text-muted small mb-4">Real-time status mapping of all vehicles.</p>
            <div style={{ width: '100%', height: '230px' }} className="d-flex align-items-center justify-content-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {vehicleStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Legend Indicators */}
            <div className="row g-2 mt-2">
              {vehicleStatusData.map((status, index) => (
                <div className="col-6 d-flex align-items-center gap-2" key={index} style={{ fontSize: '0.8rem' }}>
                  <span className="d-inline-block rounded-circle" style={{ width: '10px', height: '10px', backgroundColor: status.color }}></span>
                  <span className="text-muted text-truncate">{status.name} ({status.value})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {/* Fuel Consumption Line Chart */}
        <div className="col-lg-6">
          <div className="card-premium p-4 h-100">
            <div>
              <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Daily Fuel Refills</h5>
              <p className="text-muted small mb-4">Volume (Gallons) vs Total Cost trend lines.</p>
            </div>
            <div style={{ width: '100%', height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={dailyFuelData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="fuelFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={11} tickLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
                  <Area type="monotone" dataKey="cost" stroke="#06b6d4" fillOpacity={1} fill="url(#fuelFill)" name="Cost ($)" strokeWidth={2} />
                  <LineChart data={dailyFuelData}>
                    <Line type="monotone" dataKey="consumption" stroke="#f59e0b" strokeWidth={2} name="Gallons" />
                  </LineChart>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Live Operations Activity Logger */}
        <div className="col-lg-6">
          <div className="card-premium p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Recent Dispatch Activity</h5>
              <button onClick={() => navigate('/trips')} className="btn btn-link btn-sm text-decoration-none text-primary p-0">View All Trips</button>
            </div>
            
            <div className="d-flex flex-column gap-3 overflow-y-auto" style={{ maxHeight: '280px' }}>
              {trips.slice(0, 5).map(trip => (
                <div className="d-flex align-items-center justify-content-between p-2 rounded hover-lift border border-secondary border-opacity-5" style={{ backgroundColor: 'var(--bg-primary)' }} key={trip.id}>
                  <div className="d-flex align-items-center gap-3">
                    <div className={`rounded-circle p-2 d-flex align-items-center justify-content-center bg-opacity-10 ${trip.status === 'Completed' ? 'bg-success text-success' : trip.status === 'In Transit' ? 'bg-primary text-primary' : 'bg-warning text-warning'}`}>
                      <i className={`bi ${trip.status === 'Completed' ? 'bi-check-circle-fill' : trip.status === 'In Transit' ? 'bi-compass-fill' : 'bi-clock-fill'} fs-6`}></i>
                    </div>
                    <div>
                      <div className="fw-semibold" style={{ fontSize: '0.85rem' }}>{trip.origin} &rarr; {trip.destination}</div>
                      <small className="text-muted" style={{ fontSize: '0.75rem' }}>Cargo: {trip.cargo} &bull; Driver: {trip.driverName}</small>
                    </div>
                  </div>
                  <div className="text-end">
                    <span className={`badge badge-premium ${trip.status === 'Completed' ? 'badge-success-premium' : trip.status === 'In Transit' ? 'badge-info-premium' : 'badge-warning-premium'}`} style={{ fontSize: '0.65rem' }}>
                      {trip.status}
                    </span>
                    <div className="fw-bold mt-1 text-muted" style={{ fontSize: '0.75rem' }}>{formatCurrency(trip.revenue)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Upcoming Maintenance Ticker */}
        <div className="col-12">
          <div className="card-premium p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Pending Maintenance Scheduler</h5>
              <button onClick={() => navigate('/maintenance')} className="btn btn-link btn-sm text-decoration-none text-primary p-0">Service Calendar</button>
            </div>
            
            <div className="row g-3">
              {maintenance.filter(m => m.status !== 'Completed').slice(0, 3).map(maint => (
                <div className="col-md-4" key={maint.id}>
                  <div className="p-3 border rounded-3 hover-lift h-100" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-card)' }}>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <span className="badge bg-warning bg-opacity-10 text-warning" style={{ fontSize: '0.7rem' }}>{maint.status}</span>
                      <small className="text-muted">{maint.date}</small>
                    </div>
                    <div className="fw-bold mb-1" style={{ fontSize: '0.9rem' }}>{maint.serviceType}</div>
                    <p className="text-muted small mb-2">{maint.notes}</p>
                    <div className="d-flex justify-content-between align-items-center mt-3 pt-2 border-top" style={{ borderColor: 'var(--border-color)' }}>
                      <span className="small text-primary fw-semibold">{maint.vehiclePlate}</span>
                      <span className="fw-bold text-danger">{formatCurrency(maint.cost)}</span>
                    </div>
                  </div>
                </div>
              ))}
              {maintenance.filter(m => m.status !== 'Completed').length === 0 && (
                <div className="col-12 text-center text-muted py-4">
                  <i className="bi bi-clipboard-check fs-2 mb-2 d-block"></i>
                  All vehicles healthy. No pending service tickets.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
