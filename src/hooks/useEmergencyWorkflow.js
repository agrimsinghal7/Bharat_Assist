import { useMemo } from 'react';
import { useApp } from '../context/AppContext';

export function useEmergencyWorkflow() {
  const { triggerEmergency, resolveIncident, activeIncident } = useApp();

  return useMemo(() => ({
    triggerEmergency,
    resolveIncident,
    activeIncident
  }), [activeIncident, resolveIncident, triggerEmergency]);
}
