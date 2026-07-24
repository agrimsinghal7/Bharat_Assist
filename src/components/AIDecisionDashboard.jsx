import React from 'react';
import { Activity, ShieldAlert, CheckCircle2, Clock, Cpu, ExternalLink, Zap, Layers } from 'lucide-react';
import { thoreNetwork } from '../services/thoreNetworkService';

export default function AIDecisionDashboard({ activeIncident }) {
  if (!activeIncident) return null;

  const getSeverityBadgeClass = (sev) => {
    switch (sev) {
      case 'Critical': return 'badge-critical';
      case 'High': return 'badge-high';
      case 'Medium': return 'badge-medium';
      default: return 'badge-low';
    }
  };

  const telemetry = activeIncident.thoreTelemetry || thoreNetwork.broadcastIncidentTelemetry(activeIncident);

  return (
    <div className="glass-card" style={{ padding: '20px', marginBottom: '20px', borderLeft: `4px solid ${activeIncident.color || '#ff3b5c'}` }}>
      
      {/* Top Banner */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid var(--border-glass)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: `${activeIncident.color}25`, border: `1px solid ${activeIncident.color}60`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldAlert style={{ color: activeIncident.color, width: '20px', height: '20px' }} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', color: 'white', margin: 0, fontWeight: 700 }}>
              AI Emergency Decision: {activeIncident.typeTitle}
            </h2>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
              Incident ID: <span style={{ fontFamily: 'var(--font-mono)', color: 'white' }}>{activeIncident.id}</span> • Reported at {activeIncident.timestamp}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className={`badge ${getSeverityBadgeClass(activeIncident.severity)}`}>
            SEVERITY: {activeIncident.severity}
          </span>
          <span className="badge" style={{ background: 'rgba(0, 176, 255, 0.15)', color: 'var(--primary-blue)', border: '1px solid rgba(0, 176, 255, 0.4)' }}>
            <Cpu style={{ width: '12px', height: '12px' }} /> Confidence: {activeIncident.confidence}
          </span>
        </div>
      </div>

      {/* Grid: User Input & Action Plan */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '16px', marginBottom: '16px' }}>
        
        {/* User Input Prompt card */}
        <div style={{ background: 'rgba(7, 10, 18, 0.6)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)' }}>
          <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.05em' }}>
            Reported Trigger Signal
          </span>
          <p style={{ fontSize: '0.9rem', color: 'white', marginTop: '6px', fontWeight: 500, fontStyle: 'italic' }}>
            "{activeIncident.userInput}"
          </p>
        </div>

        {/* Thore Network L2 Telemetry Verification Box */}
        <div style={{ background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.05), rgba(79, 172, 254, 0.08))', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0, 242, 254, 0.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--thore-cyan)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Zap style={{ width: '12px', height: '12px' }} /> Thore Network Insights Layer 2
            </span>
            <a href="https://insights-ai.info/" target="_blank" rel="noreferrer" style={{ fontSize: '0.7rem', color: 'var(--thore-cyan)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '3px' }}>
              insights-ai.info <ExternalLink style={{ width: '10px', height: '10px' }} />
            </a>
          </div>
          <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-sub)' }}>
            <div>Hash: <span style={{ color: 'white' }}>{telemetry.thoreL2BlockHash}</span></div>
            <div>Block Height: <span style={{ color: 'white' }}>#{telemetry.thoreBlockHeight}</span> • Audit: <span style={{ color: 'var(--primary-green)' }}>VERIFIED_ON_CHAIN</span></div>
          </div>
        </div>
      </div>

      {/* Dynamic Action Plan Section */}
      <div>
        <h3 style={{ fontSize: '0.95rem', color: 'white', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity style={{ width: '16px', height: '16px', color: 'var(--primary-green)' }} />
          <span>AI Action Plan Execution Flow</span>
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {activeIncident.actions.map((act, index) => (
            <div 
              key={act.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                background: act.completed ? 'rgba(0, 230, 118, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                border: act.completed ? '1px solid rgba(0, 230, 118, 0.25)' : '1px solid var(--border-glass)',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: act.completed ? 'var(--primary-green)' : 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {act.completed ? (
                  <CheckCircle2 style={{ color: '#070a12', width: '14px', height: '14px' }} />
                ) : (
                  <Clock style={{ color: 'var(--text-muted)', width: '12px', height: '12px' }} />
                )}
              </div>

              <span style={{ fontSize: '0.85rem', color: act.completed ? 'white' : 'var(--text-muted)', fontWeight: act.completed ? 600 : 400, flex: 1 }}>
                Step {index + 1}: {act.text}
              </span>

              {act.completed && (
                <span style={{ fontSize: '0.7rem', color: 'var(--primary-green)', fontWeight: 700, textTransform: 'uppercase' }}>
                  EXECUTED
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
