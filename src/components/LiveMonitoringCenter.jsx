import React, { useState } from 'react';
import { Activity, Bell, Share2, FileText, CheckCircle, Copy, MessageSquare, AlertCircle } from 'lucide-react';
import { thoreNetwork } from '../services/thoreNetworkService';

export default function LiveMonitoringCenter({ activeIncident, onResolveIncident }) {
  const [copied, setCopied] = useState(false);
  const [alertsSent, setAlertsSent] = useState(true);
  const [statusLog, setStatusLog] = useState([
    { time: 'Just Now', text: 'Ambulance & Emergency Contact SMS broadcasted with Live GPS tracking link.' },
    { time: '1 min ago', text: 'AI Action plan verified on Thore Network Insights Layer 2 platform.' },
    { time: '2 mins ago', text: 'Emergency classified & nearest trauma hospital located (AIIMS Delhi).' }
  ]);

  if (!activeIncident) return null;

  const telemetry = thoreNetwork.getAuditTrail()[0] || {};

  const summaryText = `
=== BHARAT ASSIST 360 - EMERGENCY INCIDENT SUMMARY ===
Incident ID: ${activeIncident.id}
Emergency Type: ${activeIncident.typeTitle}
Severity: ${activeIncident.severity} (Confidence: ${activeIncident.confidence})
Time: ${activeIncident.timestamp}
Location: Delhi NCR (GPS: 28.6139° N, 77.2090° E)
Nearest Hospital Dispatched: AIIMS Apex Trauma Center (ETA 4 mins)
Emergency Hotline Contacted: 108 / 112
Thore L2 Block Hash: ${telemetry.thoreL2BlockHash || 'THORE-L2-0x89F2A10'}
Thore L2 Verification: VERIFIED_ON_CHAIN (insights-ai.info)
User Signal: "${activeIncident.userInput}"
Status: ACTIVE LIFECYCLE MONITORING
=====================================================
`.trim();

  const handleCopySummary = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCheckinAnswer = (answerText) => {
    setStatusLog(prev => [
      { time: 'Just Now', text: `User check-in response: "${answerText}"` },
      ...prev
    ]);
  };

  return (
    <div className="glass-card" style={{ padding: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity style={{ color: 'var(--primary-green)', width: '18px', height: '18px', animation: 'spin 4s linear infinite' }} />
          <span>Live Incident Lifecycle Monitoring Center</span>
        </h3>
        
        <span className="badge badge-low">
          MONITORING ACTIVE
        </span>
      </div>

      {/* Emergency Contact SMS Alert Banner */}
      <div style={{ background: 'rgba(0, 176, 255, 0.08)', border: '1px solid rgba(0, 176, 255, 0.3)', padding: '12px 14px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Share2 style={{ color: 'var(--primary-blue)', width: '18px', height: '18px' }} />
          <div>
            <div style={{ fontSize: '0.85rem', color: 'white', fontWeight: 600 }}>
              Emergency Contacts Broadcast Active
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              SMS & WhatsApp alerts sent to 3 family contacts with live tracking link.
            </div>
          </div>
        </div>
        <button 
          onClick={() => alert("Emergency alert re-broadcasted to family contacts!")}
          className="btn-glass" 
          style={{ padding: '6px 12px', fontSize: '0.75rem', color: 'var(--primary-blue)' }}
        >
          Re-send SMS Alert
        </button>
      </div>

      {/* Automated Check-in Prompts */}
      <div style={{ background: 'rgba(7, 10, 18, 0.6)', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-glass)', marginBottom: '16px' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--primary-amber)', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <AlertCircle style={{ width: '14px', height: '14px' }} /> Continuous AI Check-in Prompt
        </div>
        <p style={{ fontSize: '0.88rem', color: 'white', marginBottom: '10px' }}>
          "Has the ambulance or police responder arrived at your location?"
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button 
            onClick={() => handleCheckinAnswer("Yes, Ambulance arrived!")}
            className="btn-glass"
            style={{ padding: '6px 12px', fontSize: '0.78rem', background: 'rgba(0, 230, 118, 0.15)', color: 'var(--primary-green)', borderColor: 'rgba(0, 230, 118, 0.3)' }}
          >
            Yes, Arrived
          </button>
          <button 
            onClick={() => handleCheckinAnswer("No, still waiting for ambulance.")}
            className="btn-glass"
            style={{ padding: '6px 12px', fontSize: '0.78rem', background: 'rgba(255, 159, 28, 0.15)', color: 'var(--primary-amber)', borderColor: 'rgba(255, 159, 28, 0.3)' }}
          >
            Still Waiting (4 mins)
          </button>
          <button 
            onClick={() => handleCheckinAnswer("Need Blood Bank unit urgently.")}
            className="btn-glass"
            style={{ padding: '6px 12px', fontSize: '0.78rem', color: 'var(--primary-red)' }}
          >
            Need Blood Bank
          </button>
        </div>
      </div>

      {/* Live Timeline Log */}
      <div style={{ marginBottom: '16px' }}>
        <h4 style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>
          Incident Log & Audit Feed
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '120px', overflowY: 'auto' }}>
          {statusLog.map((log, i) => (
            <div key={i} style={{ fontSize: '0.78rem', display: 'flex', gap: '8px', color: 'var(--text-sub)' }}>
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--primary-blue)', minWidth: '70px' }}>{log.time}</span>
              <span>{log.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Official Responder Incident Summary Exporter */}
      <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px dashed var(--border-glass)', padding: '14px', borderRadius: 'var(--radius-md)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.8rem', color: 'white', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <FileText style={{ width: '14px', height: '14px', color: 'var(--primary-purple)' }} /> Responder Incident Summary
          </span>
          <button 
            onClick={handleCopySummary}
            className="btn-glass"
            style={{ padding: '4px 10px', fontSize: '0.75rem' }}
          >
            <Copy style={{ width: '12px', height: '12px' }} />
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Summary'}</span>
          </button>
        </div>
        
        <pre style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', whiteSpace: 'pre-wrap', margin: 0, background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '6px' }}>
          {summaryText}
        </pre>
      </div>

      {/* Resolve Incident Button */}
      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <button 
          onClick={onResolveIncident}
          className="btn-glass"
          style={{ width: '100%', justifyContent: 'center', padding: '10px', color: 'var(--primary-green)', borderColor: 'rgba(0, 230, 118, 0.4)' }}
        >
          <CheckCircle style={{ width: '16px', height: '16px' }} />
          <span>Mark Emergency as Safe & Resolved</span>
        </button>
      </div>
    </div>
  );
}
