import React from 'react';
import { Shield, Activity, Globe, Wifi, WifiOff, CheckCircle2, Zap } from 'lucide-react';
import { LANGUAGES } from '../services/aiEmergencyEngine';
import { thoreNetwork } from '../services/thoreNetworkService';

export default function HeaderBar({ 
  currentLang, 
  onLanguageChange, 
  isOfflineMode, 
  onToggleOffline 
}) {
  const thoreStatus = thoreNetwork.getNetworkStatus();

  return (
    <header className="glass-card" style={{ padding: '14px 24px', marginBottom: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #ff3b5c, #ff9f1c)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 16px rgba(255, 59, 92, 0.4)' }}>
          <Shield style={{ color: 'white', width: '24px', height: '24px' }} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1 style={{ fontSize: '1.4rem', color: '#ffffff', margin: 0, fontWeight: 800 }}>BHARAT ASSIST 360</h1>
            <span className="badge badge-thore">
              <Zap style={{ width: '12px', height: '12px' }} /> THORE L2 INSIGHTS
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>AI Emergency Action & Telemetry Engine • India's Golden Hour</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        {/* Thore Network L2 Telemetry Pill */}
        <a 
          href={thoreStatus.url} 
          target="_blank" 
          rel="noreferrer" 
          title="Verifiable AI Insights Streamed to Thore Network Layer 2 Platform"
          style={{ textDecoration: 'none' }}
        >
          <div style={{ background: 'rgba(0, 242, 254, 0.08)', border: '1px solid rgba(0, 242, 254, 0.3)', padding: '6px 12px', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--thore-cyan)', fontWeight: 600 }}>
            <Activity style={{ width: '14px', height: '14px', animation: 'pulse 1.5s infinite' }} />
            <span>Thore L2: Block #{thoreStatus.blockHeight}</span>
          </div>
        </a>

        {/* GPS Active Badge */}
        <div style={{ background: 'rgba(0, 230, 118, 0.08)', border: '1px solid rgba(0, 230, 118, 0.3)', padding: '6px 12px', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--primary-green)', fontWeight: 600 }}>
          <CheckCircle2 style={{ width: '14px', height: '14px' }} />
          <span>GPS Live (Delhi NCR)</span>
        </div>

        {/* Offline Emergency Mode Toggle */}
        <button 
          onClick={onToggleOffline} 
          className="btn-glass"
          style={{ padding: '6px 14px', fontSize: '0.8rem', borderColor: isOfflineMode ? 'var(--primary-amber)' : 'var(--border-glass)', background: isOfflineMode ? 'rgba(255, 159, 28, 0.15)' : 'rgba(255, 255, 255, 0.05)' }}
        >
          {isOfflineMode ? (
            <>
              <WifiOff style={{ width: '14px', height: '14px', color: 'var(--primary-amber)' }} />
              <span style={{ color: 'var(--primary-amber)' }}>Offline Mode Active</span>
            </>
          ) : (
            <>
              <Wifi style={{ width: '14px', height: '14px', color: 'var(--text-muted)' }} />
              <span>Online Cloud Mode</span>
            </>
          )}
        </button>

        {/* Language Switcher Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 255, 255, 0.06)', padding: '4px 10px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
          <Globe style={{ width: '16px', height: '16px', color: 'var(--primary-blue)' }} />
          <select 
            value={currentLang} 
            onChange={(e) => onLanguageChange(e.target.value)}
            style={{ background: 'transparent', border: 'none', color: 'white', fontWeight: 600, fontSize: '0.85rem', outline: 'none', cursor: 'pointer' }}
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code} style={{ background: '#121927', color: 'white' }}>
                {lang.native} ({lang.name})
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
