import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const CATEGORY_COLORS = {
  "Fuel": "#0284c7",
  "Maintenance": "#f59e0b",
  "Driver Salaries": "#10b981",
  "Insurance": "#6366f1",
  "Tolls & Permits": "#a855f7",
  "Office Operations": "#64748b"
};

export default function Expenses() {
  const { expenses, addExpense } = useData();

  // Search & Filter
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // New Expense form
  const [category, setCategory] = useState('Office Operations');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Aggregate Category Totals
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const chartData = Object.keys(categoryTotals).map(cat => ({
    name: cat,
    value: categoryTotals[cat],
    color: CATEGORY_COLORS[cat] || '#cbd5e1'
  }));

  const totalExpense = expenses.reduce((acc, e) => acc + e.amount, 0);
  const avgExpense = expenses.length > 0 ? (totalExpense / expenses.length).toFixed(2) : '0.00';

  // Filter logs
  const filteredExpenses = expenses.filter(e => {
    const matchSearch = e.description.toLowerCase().includes(search.toLowerCase()) ||
                        e.id.toLowerCase().includes(search.toLowerCase());
    const matchCat = categoryFilter ? e.category === categoryFilter : true;
    return matchSearch && matchCat;
  });

  const totalItems = filteredExpenses.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentExpenses = filteredExpenses.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleExpenseSubmit = (e) => {
    e.preventDefault();
    if (!amount || !description) return;
    addExpense({
      category,
      amount: parseFloat(amount),
      description,
      date
    });
    setAmount('');
    setDescription('');
  };

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  return (
    <div className="animate-fade-in">
      
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Expense Console</h2>
          <p className="text-muted m-0">Monitor operational overhead, log transactions, and evaluate category outlays.</p>
        </div>
        <div className="text-muted small fw-semibold">
          Current Year Overhead: {formatCurrency(totalExpense)}
        </div>
      </div>

      {/* KPI summaries */}
      <div className="row g-3 mb-4">
        <div className="col-md-6 col-12">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Total Cost Outlay</span>
            <h4 className="fw-bold text-danger mt-1 mb-0">{formatCurrency(totalExpense)}</h4>
          </div>
        </div>
        <div className="col-md-6 col-12">
          <div className="card-premium p-3 text-center">
            <span className="text-muted small fw-semibold text-uppercase">Avg Transaction Cost</span>
            <h4 className="fw-bold text-primary mt-1 mb-0">{formatCurrency(avgExpense)}</h4>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        
        {/* Category breakdown pie chart */}
        <div className="col-lg-7 col-12">
          <div className="card-premium p-4 h-100">
            <h5 className="fw-bold mb-1" style={{ color: 'var(--text-primary)' }}>Cost Breakdown by Category</h5>
            <p className="text-muted small mb-4">Proportionate visualization of all operational overhead logs.</p>
            
            <div className="row align-items-center">
              <div className="col-md-7" style={{ height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend List with aggregates */}
              <div className="col-md-5">
                <div className="d-flex flex-column gap-2">
                  {chartData.map((entry, idx) => (
                    <div className="d-flex justify-content-between align-items-center" key={idx} style={{ fontSize: '0.8rem' }}>
                      <div className="d-flex align-items-center gap-2">
                        <span className="d-inline-block rounded-circle" style={{ width: '10px', height: '10px', backgroundColor: entry.color }}></span>
                        <span className="text-muted">{entry.name}</span>
                      </div>
                      <span className="fw-bold" style={{ color: 'var(--text-primary)' }}>{formatCurrency(entry.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Record Transaction Form */}
        <div className="col-lg-5 col-12">
          <div className="card-premium p-4 h-100">
            <h5 className="fw-bold mb-3" style={{ color: 'var(--text-primary)' }}>Record Manual Expense</h5>
            <form onSubmit={handleExpenseSubmit} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label text-muted small fw-bold">Operational Category</label>
                <select 
                  className="form-select bg-primary bg-opacity-5 border"
                  value={category} 
                  onChange={e => setCategory(e.target.value)}
                >
                  <option value="Office Operations">Office Operations</option>
                  <option value="Fuel">Fuel Procurement</option>
                  <option value="Maintenance">Maintenance Parts</option>
                  <option value="Driver Salaries">Driver Salaries</option>
                  <option value="Insurance">Insurance Policy Premium</option>
                  <option value="Tolls & Permits">Tolls & Permits</option>
                </select>
              </div>

              <div className="row g-2">
                <div className="col">
                  <label className="form-label text-muted small fw-bold">Amount ($)</label>
                  <input 
                    type="number" 
                    step="any"
                    placeholder="250.00"
                    className="form-control bg-primary bg-opacity-5 border" 
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    required
                  />
                </div>
                <div className="col">
                  <label className="form-label text-muted small fw-bold">Record Date</label>
                  <input 
                    type="date" 
                    className="form-control bg-primary bg-opacity-5 border" 
                    value={date}
                    onChange={e => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="form-label text-muted small fw-bold">Expense Description</label>
                <input 
                  type="text" 
                  placeholder="e.g. Depot AC Maintenance checkup"
                  className="form-control bg-primary bg-opacity-5 border" 
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-premium btn-primary-premium w-100 py-2.5 mt-2 fw-semibold">
                Submit Transaction
              </button>
            </form>
          </div>
        </div>

      </div>

      {/* Transaction log Registry grid */}
      <div className="card-premium overflow-hidden shadow-sm mb-4">
        <div className="p-3 border-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2" style={{ borderColor: 'var(--border-color)' }}>
          <h6 className="fw-bold m-0" style={{ color: 'var(--text-primary)' }}>Expense Transaction Registry</h6>
          
          <div className="d-flex gap-2">
            <input 
              type="text" 
              className="form-control form-control-sm bg-primary bg-opacity-5 border"
              placeholder="Search description..."
              value={search}
              onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
            />
            <select 
              className="form-select form-select-sm bg-primary bg-opacity-5 border"
              value={categoryFilter}
              onChange={e => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
            >
              <option value="">All Categories</option>
              <option value="Office Operations">Office</option>
              <option value="Fuel">Fuel</option>
              <option value="Maintenance">Maintenance</option>
              <option value="Driver Salaries">Salaries</option>
              <option value="Insurance">Insurance</option>
              <option value="Tolls & Permits">Tolls</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table-premium">
            <thead>
              <tr>
                <th>Log ID</th>
                <th>Category</th>
                <th>Description</th>
                <th>Date Logged</th>
                <th>Clearing Status</th>
                <th className="text-end">Overhead Amount</th>
              </tr>
            </thead>
            <tbody>
              {currentExpenses.map(e => (
                <tr key={e.id}>
                  <td className="fw-semibold text-primary">{e.id}</td>
                  <td>
                    <span 
                      className="badge badge-premium" 
                      style={{ 
                        backgroundColor: `${CATEGORY_COLORS[e.category] || '#ccc'}15`, 
                        color: CATEGORY_COLORS[e.category] || '#666',
                        border: `1px solid ${CATEGORY_COLORS[e.category] || '#ccc'}30`
                      }}
                    >
                      {e.category}
                    </span>
                  </td>
                  <td>{e.description}</td>
                  <td>{e.date}</td>
                  <td>
                    <span className="badge bg-success bg-opacity-10 text-success small">
                      {e.status}
                    </span>
                  </td>
                  <td className="text-end fw-bold text-danger">{formatCurrency(e.amount)}</td>
                </tr>
              ))}
              {currentExpenses.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-4 text-muted">No expense transactions matched search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-color)' }}>
            <span className="small text-muted">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, totalItems)} of {totalItems} entries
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
