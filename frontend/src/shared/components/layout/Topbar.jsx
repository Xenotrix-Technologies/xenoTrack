import React from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BsList } from 'react-icons/bs';

const routeLabels = {
  '/dashboard':         'Dashboard',
  '/members':           'Members',
  '/programs':          'Programs',
  '/groups':            'Groups',
  '/staff':             'Staff Directory',
  '/attendance':        'Attendance Tracker',
  '/fee-plans':         'Fee Plans',
  '/fee-records':       'Fee Records',
  '/payments':          'Payments & Transactions',
  '/reports/attendance':'Attendance Report',
  '/reports/collections':'Collection Report',
  '/reports/outstanding':'Outstanding Balances',
  '/settings':          'Institute Settings',
  '/settings/logs':     'Audit Logs',
  '/profile':           'User Profile',
};

export default function Topbar({ onMenuClick }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const label = Object.entries(routeLabels).find(([k]) => pathname.startsWith(k))?.[1] || 'Overview';

  // Compute initials from user full name
  const initials = user?.full_name
    ? user.full_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="btn btn-icon btn-secondary mobile-menu-btn"
          id="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <BsList size={18} />
        </button>
        <div className="topbar-breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: 500 }}>Institute</span>
          <span style={{ fontSize: '12px', color: 'var(--color-border-strong)' }}>/</span>
          <h1 className="page-title">{label}</h1>
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-user-info" style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text)', lineHeight: 1.2 }}>
            {user?.full_name || 'User'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', textTransform: 'capitalize' }}>
            {user?.role || 'Staff'}
          </div>
        </div>

        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '6px',
          backgroundColor: 'var(--color-primary-light)',
          border: '1px solid var(--color-border-strong)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-text)',
          fontSize: '12px',
          fontWeight: 700,
          letterSpacing: '0.02em'
        }}>
          {initials}
        </div>
      </div>
    </header>
  );
}
