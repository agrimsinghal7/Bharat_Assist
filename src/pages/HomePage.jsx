import React, { useEffect, useMemo, useState } from 'react';
import HeaderBar from '../components/HeaderBar';
import EmergencyTriggerSection from '../components/EmergencyTriggerSection';
import AIDecisionDashboard from '../components/AIDecisionDashboard';
import EmergencyMapNavigator from '../components/EmergencyMapNavigator';
import GoldenHourFirstAidGuide from '../components/GoldenHourFirstAidGuide';
import LiveMonitoringCenter from '../components/LiveMonitoringCenter';
import StatusToast from '../components/StatusToast';
import { classifyEmergency, MULTILINGUAL_TEXT } from '../services/aiEmergencyEngine';
import { DASHBOARD_METRICS, FEATURE_HIGHLIGHTS, NAV_ITEMS } from '../constants/appContent';

export default function HomePage() {
  const [currentLang, setCurrentLang] = useState('en');
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeIncident, setActiveIncident] = useState(null);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'info', visible: false });

  const labels = MULTILINGUAL_TEXT[currentLang] || MULTILINGUAL_TEXT.en;

  useEffect(() => {
    if (!activeIncident) return;
    setIsLoading(true);
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, [activeIncident]);

  const handleTriggerEmergency = (textOrPrompt) => {
    setIsLoading(true);
    const incidentData = classifyEmergency(textOrPrompt);
    setActiveIncident(incidentData);
    setActiveNav('response');
    setToast({ message: 'Emergency workflow launched successfully.', type: 'success', visible: true });
    window.setTimeout(() => setIsLoading(false), 700);
  };

  const handleResolveIncident = () => {
    if (window.confirm('Confirm that emergency services have arrived and the situation is safe?')) {
      setActiveIncident(null);
      setActiveNav('dashboard');
      setToast({ message: 'Incident marked as resolved and safe.', type: 'success', visible: true });
    }
  };

  const heroMetrics = useMemo(() => DASHBOARD_METRICS, []);

  return (
    <div className="app-container">
      <HeaderBar
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        isOfflineMode={isOfflineMode}
        onToggleOffline={() => setIsOfflineMode(!isOfflineMode)}
      />

      {isOfflineMode && (
        <div className="status-banner" style={{ marginBottom: '20px' }}>
          ⚠️ {labels.offlineNotice}
        </div>
      )}

      <div className="glass-card hero-shell" style={{ padding: '20px', marginBottom: '20px' }}>
        <div className="hero-top">
          <div>
            <p className="eyebrow">Startup-ready public safety platform</p>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>India’s AI emergency command center for every second that matters.</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '720px' }}>
              Bharat Assist unifies SOS dispatch, multilingual guidance, live mapping, and verified first-response coordination in one premium experience.
            </p>
          </div>
          <div className="hero-nav" aria-label="Section navigation">
            {NAV_ITEMS.map((item) => (
              <button key={item.id} className={activeNav === item.id ? 'pill-active' : 'pill-neutral'} onClick={() => setActiveNav(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="hero-metrics">
          {heroMetrics.map((metric) => (
            <div key={metric.title} className="metric-card">
              <span className={`metric-pill ${metric.tone}`}>{metric.title}</span>
              <strong>{metric.value}</strong>
              <small>{metric.detail}</small>
            </div>
          ))}
        </div>
      </div>

      <EmergencyTriggerSection onTriggerEmergency={handleTriggerEmergency} isListening={isListening} setIsListening={setIsListening} />

      <div className="grid-main">
        <div>
          {isLoading && !activeIncident ? (
            <div className="glass-card" style={{ padding: '24px', textAlign: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1rem', color: 'white', marginBottom: '8px' }}>Preparing your response workflow…</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Initializing AI triage, nearest resources, and guidance in real time.</p>
            </div>
          ) : activeIncident ? (
            <AIDecisionDashboard activeIncident={activeIncident} />
          ) : (
            <div className="glass-card" style={{ padding: '24px', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'white', marginBottom: '8px' }}>System ready • standing by for emergency input</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                Trigger the SOS button, speak naturally, or choose a scenario to begin India’s Golden Hour response flow.
              </p>
              <div style={{ display: 'grid', gap: '10px', marginTop: '14px' }}>
                {FEATURE_HIGHLIGHTS.map((feature) => (
                  <div key={feature.title} className="mini-card">
                    <strong>{feature.title}</strong>
                    <p>{feature.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <GoldenHourFirstAidGuide currentLang={currentLang} />
        </div>

        <div>
          <EmergencyMapNavigator activeIncident={activeIncident} />
          {activeIncident && <LiveMonitoringCenter activeIncident={activeIncident} onResolveIncident={handleResolveIncident} />}
        </div>
      </div>

      <StatusToast message={toast.message} type={toast.type} visible={toast.visible} onClose={() => setToast((prev) => ({ ...prev, visible: false }))} />
    </div>
  );
}
