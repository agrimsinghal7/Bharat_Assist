export function getSeverityClass(severity) {
  switch ((severity || '').toLowerCase()) {
    case 'critical':
      return 'badge-critical';
    case 'high':
      return 'badge-high';
    case 'medium':
      return 'badge-medium';
    default:
      return 'badge-low';
  }
}

export function formatTimeLabel(date = new Date()) {
  return new Intl.DateTimeFormat('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  }).format(date);
}

export function buildEmergencyToast(incident, labels = {}) {
  return {
    type: 'success',
    title: labels.incidentSummary || 'Emergency routed',
    message: `${incident?.typeTitle || 'Incident'} assigned ${incident?.severity || 'urgent'} priority.`
  };
}
