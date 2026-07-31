import React from 'react';
import { LayoutDashboard, Mic, MapPin, Activity, PhoneCall, Shield } from 'lucide-react';

const navItems = [
  { label: 'Operations', icon: LayoutDashboard },
  { label: 'Voice Assist', icon: Mic },
  { label: 'Map Response', icon: MapPin },
  { label: 'Telemetry', icon: Activity },
  { label: 'Helplines', icon: PhoneCall }
];

export default function SidebarNav() {
  return (
    <aside className="sidebar-card">
      <div className="brand-block">
        <div className="brand-icon">
          <Shield size={20} />
        </div>
        <div>
          <h3>Bharat Assist</h3>
          <p>AI emergency network</p>
        </div>
      </div>

      <nav className="nav-list">
        {navItems.map(({ label, icon: Icon }) => (
          <button key={label} type="button" className="nav-item">
            <Icon size={16} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>24x7 responder posture</p>
        <strong>112 / 108 / 100</strong>
      </div>
    </aside>
  );
}
