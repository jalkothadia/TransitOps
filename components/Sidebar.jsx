import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const navigationItems = [
  { path: '/dashboard', label: 'Dashboard', icon: 'bi-grid-1x2-fill' },
  { path: '/vehicles', label: 'Vehicles', icon: 'bi-truck' },
  { path: '/drivers', label: 'Drivers', icon: 'bi-people' },
  { path: '/trips', label: 'Trips', icon: 'bi-map' },
  { path: '/maintenance', label: 'Maintenance', icon: 'bi-wrench-adjustable' },
  { path: '/fuel', label: 'Fuel Management', icon: 'bi-fuel-pump' },
  { path: '/expenses', label: 'Expenses', icon: 'bi-currency-dollar' },
  { path: '/reports', label: 'Analytics Reports', icon: 'bi-bar-chart-line' },
  { path: '/settings', label: 'Settings', icon: 'bi-gear' }
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const [currentWorkspace, setCurrentWorkspace] = useState('TransitOps Main Depot');

  return (
    <aside 
      className="sidebar-custom d-flex flex-column h-100 position-fixed top-0 start-0 text-white"
      style={{ width: collapsed ? '72px' : '260px', zIndex: 1040 }}
    >
      {/* Brand logo */}
      <div className="sidebar-logo justify-content-between">
        <div className="d-flex align-items-center gap-2 overflow-hidden">
          <div 
            className="d-flex align-items-center justify-content-center bg-primary rounded-3 text-white"
            style={{ minWidth: '36px', height: '36px' }}
          >
            <i className="bi bi-rocket-takeoff-fill fs-5"></i>
          </div>
          {!collapsed && (
            <span className="fw-bold fs-5 tracking-tight animate-fade-in text-white">
              Transit<span className="text-primary">Ops</span>
            </span>
          )}
        </div>
      </div>

      {/* Workspace Selector */}
      {!collapsed ? (
        <div className="px-3 py-3 border-bottom border-secondary border-opacity-10">
          <div className="p-2 rounded bg-dark bg-opacity-20 border border-secondary border-opacity-10 d-flex align-items-center justify-content-between">
            <div className="overflow-hidden">
              <div className="text-muted" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>WORKSPACE</div>
              <div className="text-truncate fw-semibold text-white-50" style={{ fontSize: '0.85rem' }}>{currentWorkspace}</div>
            </div>
            <i className="bi bi-chevron-down text-muted fs-7"></i>
          </div>
        </div>
      ) : (
        <div className="text-center py-3 border-bottom border-secondary border-opacity-10">
          <i className="bi bi-building fs-5 text-muted"></i>
        </div>
      )}

      {/* Nav Menu */}
      <div className="flex-grow-1 px-3 py-3 overflow-y-auto">
        <ul className="nav nav-pills flex-column gap-1">
          {navigationItems.map((item) => (
            <li key={item.path} className="nav-item">
              <NavLink
                to={item.path}
                className={({ isActive }) => 
                  `sidebar-link ${isActive ? 'active' : ''} ${collapsed ? 'justify-content-center px-0' : ''}`
                }
                title={collapsed ? item.label : undefined}
              >
                <i className={`bi ${item.icon} ${collapsed ? 'm-0' : ''}`}></i>
                {!collapsed && <span className="animate-fade-in">{item.label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* Collapse Trigger Button / Footer */}
      <div className="p-3 border-top border-secondary border-opacity-10 text-center">
        <button 
          className="btn btn-dark btn-sm bg-transparent border-0 w-100 text-muted hover-lift"
          onClick={() => setCollapsed(!collapsed)}
        >
          <i className={`bi ${collapsed ? 'bi-chevron-right' : 'bi-chevron-left'} fs-5`}></i>
          {!collapsed && <span className="ms-2">Collapse Menu</span>}
        </button>
      </div>
    </aside>
  );
}
