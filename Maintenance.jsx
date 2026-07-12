import React, { useState } from 'react';
import { useData } from '../context/DataContext';

export default function Maintenance() {
  const { maintenance, updateMaintenance, vehicles } = useData();

  // Filter States
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [workshopFilter, setWorkshopFilter] = useState('');

  // Selected date on calendar filter
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(null);

  // Formulate calendar for July 2026
  // July 2026 starts on Wednesday (offset 3 days: Sun, Mon, Tue are blank)
  const offsetDays = 3;
  const daysInJuly = 31;
  const calendarCells = [];

  for (let i = 0; i < offsetDays; i++) {
    calendarCells.push({ day: null, dateStr: null });
  }
  for (let day = 1; day <= daysInJuly; day++) {
    const formattedDay = String(day).padStart(2, '0');
    calendarCells.push({
      day: day,
      dateStr: `2026-07-${formattedDay}`
    });
  }

  // Aggregate stats
  const scheduledCount = maintenance.filter(m => m.status === 'Scheduled').length;
  const inProgressCount = maintenance.filter(m => m.status === 'In Progress').length;
  const completedCount = maintenance.filter(m => m.status === 'Completed').length;
  const totalSpend = maintenance.reduce((acc, m) => acc + m.cost, 0);

  // Filter maintenance records
  const filteredMaintenance = maintenance.filter(m => {
    const matchSearch = m.vehiclePlate.toLowerCase().includes(search.toLowerCase()) ||
                        m.vehicleModel.toLowerCase().includes(search.toLowerCase()) ||
                        m.serviceType.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter ? m.status === statusFilter : true;
    const matchWorkshop = workshopFilter ? m.workshop === workshopFilter : true;
    const matchCalendar = selectedCalendarDate ? m.date === selectedCalendarDate : true;

    return matchSearch && matchStatus && matchWorkshop && matchCalendar;
  });

  const getStatusBadge = (status) => {
    if (status === 'Completed') return 'badge-success-premium';
    if (status === 'In Progress') return 'badge-info-premium';
    return 'badge-warning-premium';
  };

  const getCalendarDayIndicators = (dateStr) => {
    if (!dateStr) return [];
    return maintenance.filter(m => m.date === dateStr);
  };

  const advanceMaintStatus = (record) => {
    if (record.status === 'Scheduled') {
      updateMaintenance(record.id, { status: 'In Progress' });
    } else if (record.status === 'In Progress') {
      updateMaintenance(record.id, { status: 'Completed' });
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
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Maintenance Scheduler</h2>
          <p className="text-muted m-0">Log service tickets, coordinate depot visits, and monitor budget spend.</p>
        </div>
        <div className="text-muted small fw-semibold">
          Yearly Budget Allocation: {formatCurrency(85000)}
        </div>
      </div>

      {/* KPI Overview */}
      <div className="row g-3 mb-4">
        <div className="col-md-3 col-6">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Total Cost Outlay</span>
            <h4 className="fw-bold text-danger mt-1 mb-0">{formatCurrency(totalSpend)}</h4>
          </div>
        </div>
        <div className="col-md-3 col-6">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">In Progress Tickets</span>
            <h4 className="fw-bold text-info mt-1 mb-0">{inProgressCount}</h4>
          </div>
        </div>
        <div className="col-md-3 col-6">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Scheduled Tickets</span>
            <h4 className="fw-bold text-warning mt-1 mb-0">{scheduledCount}</h4>
          </div>
        </div>
        <div className="col-md-3 col-6">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Completed Tasks</span>
            <h4 className="fw-bold text-success mt-1 mb-0">{completedCount}</h4>
          </div>
        </div>
      </div>

      {/* Split grid: Left Calendar, Right Tickets list */}
      <div className="row g-4 mb-4">
        
        {/* July 2026 Interactive Calendar */}
        <div className="col-lg-5">
          <div className="card-premium p-4 h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>July 2026 Scheduler</h5>
              {selectedCalendarDate && (
                <button 
                  className="btn btn-sm btn-link text-decoration-none text-danger p-0"
                  onClick={() => setSelectedCalendarDate(null)}
                >
                  Clear Date Filter
                </button>
              )}
            </div>

            {/* Days of week header */}
            <div className="calendar-grid mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div className="calendar-day-header" key={d}>{d}</div>
              ))}
            </div>

            {/* Calendar Cells */}
            <div className="calendar-grid">
              {calendarCells.map((cell, idx) => {
                const dayEvents = getCalendarDayIndicators(cell.dateStr);
                const isSelected = selectedCalendarDate === cell.dateStr;
                return cell.day ? (
                  <div 
                    key={idx}
                    className={`calendar-day cursor-pointer ${isSelected ? 'border-primary bg-primary bg-opacity-10' : ''}`}
                    onClick={() => setSelectedCalendarDate(cell.dateStr)}
                  >
                    <span className={`fw-semibold ${isSelected ? 'text-primary' : 'text-secondary'}`} style={{ fontSize: '0.85rem' }}>{cell.day}</span>
                    
                    {/* Event count indicators */}
                    {dayEvents.length > 0 && (
                      <div className="d-flex gap-1 justify-content-center mt-1">
                        {dayEvents.slice(0, 3).map(ev => (
                          <span 
                            key={ev.id} 
                            className={`d-inline-block rounded-circle ${
                              ev.status === 'Completed' ? 'bg-success' :
                              ev.status === 'In Progress' ? 'bg-info' : 'bg-warning'
                            }`}
                            style={{ width: '6px', height: '6px' }}
                            title={`${ev.vehiclePlate}: ${ev.serviceType}`}
                          ></span>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div key={idx} className="calendar-day empty"></div>
                );
              })}
            </div>

            <small className="text-muted mt-3 d-block text-center" style={{ fontSize: '0.75rem' }}>
              Select a date on the calendar board to display that day's operations.
            </small>
          </div>
        </div>

        {/* Maintenance Log tickets */}
        <div className="col-lg-7">
          <div className="card-premium p-4 h-100 d-flex flex-column">
            <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              Service Log Board {selectedCalendarDate ? `for ${selectedCalendarDate}` : ''}
            </h5>

            {/* In-list filter toolbar */}
            <div className="row g-2 mb-3">
              <div className="col-md-5">
                <input 
                  type="text" 
                  className="form-control form-control-sm bg-primary bg-opacity-5 border"
                  placeholder="Search vehicle plate, model, task..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  style={{ borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                />
              </div>
              <div className="col-md-4">
                <select 
                  className="form-select form-select-sm bg-primary bg-opacity-5 border"
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <option value="">All Statuses</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div className="col-md-3">
                <select 
                  className="form-select form-select-sm bg-primary bg-opacity-5 border"
                  value={workshopFilter}
                  onChange={e => setWorkshopFilter(e.target.value)}
                  style={{ borderColor: 'var(--border-color)' }}
                >
                  <option value="">All Workshops</option>
                  <option value="TransitOps Main Depot Shop">Main Depot</option>
                  <option value="East Coast Fleet Services">East Coast</option>
                  <option value="Dallas Heavy Truck Repair">Dallas Heavy</option>
                  <option value="Apex Fleet Maintenance">Apex Fleet</option>
                </select>
              </div>
            </div>

            {/* Records List wrapper */}
            <div className="flex-grow-1 overflow-y-auto" style={{ maxHeight: '420px' }}>
              <div className="d-flex flex-column gap-3">
                {filteredMaintenance.map(m => (
                  <div 
                    className="p-3 border rounded-3 hover-lift d-flex justify-content-between align-items-start" 
                    key={m.id}
                    style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-card)' }}
                  >
                    <div>
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <span className={`badge badge-premium ${getStatusBadge(m.status)}`} style={{ fontSize: '0.65rem' }}>
                          {m.status}
                        </span>
                        <small className="text-muted">{m.date} &bull; Ticket ID: {m.id}</small>
                      </div>
                      <h6 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>{m.serviceType}</h6>
                      <small className="text-muted d-block mb-2">Vehicle: <span className="fw-semibold text-primary">{m.vehiclePlate}</span> ({m.vehicleModel})</small>
                      <p className="small text-muted m-0"><i className="bi bi-geo-alt me-1"></i> {m.workshop}</p>
                      {m.notes && <p className="small text-muted font-italic m-0 mt-2 bg-primary bg-opacity-5 p-2 rounded">{m.notes}</p>}
                    </div>

                    <div className="text-end d-flex flex-column align-items-end justify-content-between h-100" style={{ minHeight: '80px' }}>
                      <span className="fw-bold text-danger fs-5">{formatCurrency(m.cost)}</span>
                      
                      <div className="d-flex gap-1 mt-3">
                        {m.status !== 'Completed' && (
                          <button 
                            className="btn btn-sm btn-primary-premium py-1 px-2.5"
                            style={{ fontSize: '0.75rem' }}
                            onClick={() => advanceMaintStatus(m)}
                          >
                            {m.status === 'Scheduled' ? 'Start Service' : 'Complete Ticket'}
                          </button>
                        )}
                      </div>
                    </div>

                  </div>
                ))}

                {filteredMaintenance.length === 0 && (
                  <div className="text-center py-5 text-muted">
                    <i className="bi bi-check-circle-fill fs-2 text-success mb-2 d-block"></i>
                    No maintenance tickets found for selection.
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
