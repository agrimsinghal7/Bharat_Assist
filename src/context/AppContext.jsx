import React, { createContext, useContext, useMemo, useState } from 'react';
import { classifyEmergency, MULTILINGUAL_TEXT } from '../services/aiEmergencyEngine';
import { buildEmergencyToast } from '../utils/formatters';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentLang, setCurrentLang] = useState('en');
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [activeIncident, setActiveIncident] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const removeToast = (id) => {
    setNotifications((prev) => prev.filter((item) => item.id !== id));
  };

  const addToast = (toast) => {
    const id = Date.now() + Math.random();
    const entry = { id, ...toast };
    setNotifications((prev) => [entry, ...prev].slice(0, 4));
    window.setTimeout(() => removeToast(id), 5000);
  };

  const toggleOfflineMode = () => {
    setIsOfflineMode((prev) => {
      const next = !prev;
      addToast({
        type: next ? 'warning' : 'success',
        title: next ? 'Offline mode enabled' : 'Connectivity restored',
        message: next ? 'Cached guides and hotlines are now ready.' : 'Cloud telemetry is back online.'
      });
      return next;
    });
  };

  const triggerEmergency = (textOrPrompt) => {
    setIsLoading(true);
    window.setTimeout(() => {
      const incidentData = classifyEmergency(textOrPrompt);
      setActiveIncident(incidentData);
      addToast(buildEmergencyToast(incidentData, MULTILINGUAL_TEXT[currentLang] || MULTILINGUAL_TEXT.en));
      setIsLoading(false);
    }, 700);
  };

  const resolveIncident = () => {
    if (!window.confirm('Confirm that emergency services have arrived and the scene is safe?')) {
      return;
    }

    setActiveIncident(null);
    addToast({
      type: 'success',
      title: 'Incident resolved',
      message: 'Emergency state cleared and responders have been handed off.'
    });
  };

  const labels = MULTILINGUAL_TEXT[currentLang] || MULTILINGUAL_TEXT.en;

  const value = useMemo(
    () => ({
      currentLang,
      setCurrentLang,
      isOfflineMode,
      toggleOfflineMode,
      isListening,
      setIsListening,
      activeIncident,
      setActiveIncident,
      notifications,
      addToast,
      removeToast,
      isLoading,
      setIsLoading,
      triggerEmergency,
      resolveIncident,
      labels
    }),
    [activeIncident, currentLang, isListening, isLoading, isOfflineMode, notifications, labels]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
