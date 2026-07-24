import React, { useState } from 'react';
import HeaderBar from './components/HeaderBar';
import EmergencyTriggerSection from './components/EmergencyTriggerSection';
import AIDecisionDashboard from './components/AIDecisionDashboard';
import EmergencyMapNavigator from './components/EmergencyMapNavigator';
import GoldenHourFirstAidGuide from './components/GoldenHourFirstAidGuide';
import LiveMonitoringCenter from './components/LiveMonitoringCenter';
import { classifyEmergency, MULTILINGUAL_TEXT } from './services/aiEmergencyEngine';

export default function App() {
  const [currentLang, setCurrentLang] = useState('en');
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeIncident, setActiveIncident] = useState(null);

  const labels = MULTILINGUAL_TEXT[currentLang] || MULTILINGUAL_TEXT['en'];

  const handleTriggerEmergency = (textOrPrompt) => {
    const incidentData = classifyEmergency(textOrPrompt);
    setActiveIncident(incidentData);
  };

  const handleResolveIncident = () => {
    if (window.confirm("Confirm that emergency services have arrived and situation is safe?")) {
      setActiveIncident(null);
    }
  };

  return (
    <div className="app-container">
      {/* Header Bar */}
      <HeaderBar 
        currentLang={currentLang} 
        onLanguageChange={setCurrentLang} 
        isOfflineMode={isOfflineMode} 
        onToggleOffline={() => setIsOfflineMode(!isOfflineMode)} 
      />

      {/* Offline Mode Banner */}
      {isOfflineMode && (
        <div style={{ background: 'rgba(255, 159, 28, 0.15)', border: '1px solid rgba(255, 159, 28, 0.4)', color: 'var(--primary-amber)', padding: '10px 18px', borderRadius: 'var(--radius-md)', marginBottom: '20px', fontSize: '0.85rem', fontWeight: 600, textAlign: 'center' }}>
          ⚠️ {labels.offlineNotice}
        </div>
      )}

      {/* Main Emergency Trigger Section */}
      <EmergencyTriggerSection 
        onTriggerEmergency={handleTriggerEmergency}
        isListening={isListening}
        setIsListening={setIsListening}
      />

      {/* Grid Layout when active emergency is running or default state */}
      <div className="grid-main">
        {/* Left Column */}
        <div>
          {activeIncident ? (
            <AIDecisionDashboard activeIncident={activeIncident} />
          ) : (
            <div className="glass-card" style={{ padding: '24px', textAlign: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'white', marginBottom: '8px' }}>
                System Ready • Standing by for Emergency Input
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Press the big SOS button above, speak hands-free, or select an emergency category to initiate India's Golden Hour AI Response Agent.
              </p>
            </div>
          )}

          <GoldenHourFirstAidGuide currentLang={currentLang} />
        </div>

        {/* Right Column */}
        <div>
          <EmergencyMapNavigator activeIncident={activeIncident} />

          {activeIncident && (
            <LiveMonitoringCenter 
              activeIncident={activeIncident} 
              onResolveIncident={handleResolveIncident} 
            />
          )}
        </div>
      </div>
    </div>
  );
}
