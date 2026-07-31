const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export async function classifyIncidentAsync(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/emergency/classify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error('Backend classification unavailable');
    }

    return response.json();
  } catch (error) {
    console.warn('Backend unavailable, using local emergency classifier.', error);
    return null;
  }
}

export async function fetchEmergencyResources(category = 'MEDICAL') {
  try {
    const response = await fetch(`${API_BASE_URL}/api/emergency/resources?category=${encodeURIComponent(category)}`);
    if (!response.ok) {
      throw new Error('Unable to load emergency resources');
    }
    return response.json();
  } catch (error) {
    console.warn(error);
    return { resources: [] };
  }
}
