import React, { useEffect } from 'react';
import { MapPin, Navigation, Phone, Hospital, Shield, Flame, Droplet, ExternalLink } from 'lucide-react';
import { getNearestResources } from '../services/emergencyResources';

export default function EmergencyMapNavigator({ activeIncident }) {
  const emergencyType = activeIncident ? activeIncident.type : 'MEDICAL';
  const resources = getNearestResources(28.6139, 77.2090, emergencyType);

  useEffect(() => {
    // Initialize Leaflet Map dynamically
    if (window.L && document.getElementById('leaflet-map')) {
      const existingMap = window.L.DomUtil.get('leaflet-map');
      if (existingMap && existingMap._leaflet_id) {
        existingMap._leaflet_id = null;
      }

      const map = window.L.map('leaflet-map').setView([28.6139, 77.2090], 13);
      
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(map);

      // User location marker
      const userIcon = window.L.divIcon({
        className: 'custom-user-marker',
        html: '<div style="background:#ff3b5c;width:18px;height:18px;border-radius:50%;border:3px solid white;box-shadow:0 0 12px #ff3b5c"></div>',
        iconSize: [18, 18]
      });

      window.L.marker([28.6139, 77.2090], { icon: userIcon })
        .addTo(map)
        .bindPopup('<b>Your Live Emergency GPS Location</b><br/>Delhi NCR (Accuracy: 4 meters)');

      // Emergency resource markers
      resources.forEach(res => {
        window.L.marker([res.lat, res.lng])
          .addTo(map)
          .bindPopup(`<b>${res.name}</b><br/>${res.type}<br/>Distance: ${res.distanceKm} (${res.etaMin} ETA)<br/>Phone: ${res.phone}`);
      });
    }
  }, [emergencyType]);

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case 'MEDICAL': return <Hospital style={{ color: 'var(--primary-red)', width: '18px', height: '18px' }} />;
      case 'CRIME': return <Shield style={{ color: 'var(--primary-blue)', width: '18px', height: '18px' }} />;
      case 'FIRE': return <Flame style={{ color: 'var(--primary-amber)', width: '18px', height: '18px' }} />;
      default: return <Droplet style={{ color: 'var(--primary-green)', width: '18px', height: '18px' }} />;
    }
  };

  return (
    <div className="glass-card" style={{ padding: '20px', marginBottom: '20px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
        <h3 style={{ fontSize: '1rem', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MapPin style={{ color: 'var(--primary-red)', width: '18px', height: '18px' }} />
          <span>Golden Hour Map & Resource Navigation</span>
        </h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--primary-green)', fontWeight: 600 }}>
          LIVE GPS • 24/7 Verified Resources
        </span>
      </div>

      {/* Leaflet Map Frame */}
      <div style={{ width: '100%', height: '220px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border-glass)', marginBottom: '16px' }}>
        <div id="leaflet-map" style={{ width: '100%', height: '100%' }}></div>
      </div>

      {/* Nearby Resources List */}
      <div>
        <h4 style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Dispatched Nearby Facilities ({resources.length})
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {resources.slice(0, 3).map(res => (
            <div 
              key={res.id} 
              style={{
                background: 'rgba(7, 10, 18, 0.6)',
                border: '1px solid var(--border-glass)',
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ padding: '8px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)' }}>
                  {getCategoryIcon(res.category)}
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', color: 'white', fontWeight: 700 }}>{res.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {res.address} • <span style={{ color: 'var(--primary-amber)', fontWeight: 600 }}>{res.distanceKm} ({res.etaMin} ETA)</span>
                  </div>
                  {res.bedsAvailable && (
                    <div style={{ fontSize: '0.72rem', color: 'var(--primary-green)', fontWeight: 600, marginTop: '2px' }}>
                      Beds Available: {res.bedsAvailable} | ICU: {res.icuAvailable} | {res.bloodBank}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <a 
                  href={`tel:${res.phone}`} 
                  className="btn-emergency" 
                  style={{ padding: '8px 12px', fontSize: '0.8rem' }}
                >
                  <Phone style={{ width: '14px', height: '14px' }} />
                  <span>Call {res.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
