export const MOCK_EMERGENCY_RESOURCES = [
  {
    id: 'HOSP-1',
    name: 'AIIMS Apex Trauma Center',
    type: 'Trauma Hospital & ICU',
    category: 'MEDICAL',
    address: 'Ring Road, Safdarjung Enclave, New Delhi',
    phone: '011-26588500',
    distanceKm: '1.8 km',
    etaMin: '4 mins',
    bedsAvailable: 14,
    icuAvailable: 4,
    bloodBank: 'A+, B+, O+, AB- Available',
    lat: 28.5672,
    lng: 77.2100
  },
  {
    id: 'HOSP-2',
    name: 'Fortis Emergency & Cardiac Care',
    type: 'Super Specialty Hospital',
    category: 'MEDICAL',
    address: 'Sector 62, Noida / NCR',
    phone: '0120-4300222',
    distanceKm: '3.2 km',
    etaMin: '7 mins',
    bedsAvailable: 8,
    icuAvailable: 2,
    bloodBank: 'All Groups Stocked',
    lat: 28.6272,
    lng: 77.3725
  },
  {
    id: 'POLICE-1',
    name: 'Central District PCR Control Station',
    type: 'Police Headquarters & PCR Van Patrol',
    category: 'CRIME',
    address: 'Connaught Place Police Station, New Delhi',
    phone: '100',
    distanceKm: '1.2 km',
    etaMin: '3 mins',
    pcrVansDispatched: 2,
    lat: 28.6315,
    lng: 77.2167
  },
  {
    id: 'FIRE-1',
    name: 'Delhi Fire Service Headquarters station',
    type: 'Fire & Rescue Station',
    category: 'FIRE',
    address: 'Connaught Circus, New Delhi',
    phone: '101',
    distanceKm: '2.4 km',
    etaMin: '5 mins',
    fireTendersReady: 4,
    lat: 28.6289,
    lng: 77.2215
  },
  {
    id: 'BLOOD-1',
    name: 'Red Cross Society National Blood Bank',
    type: '24/7 Regional Blood Bank',
    category: 'MEDICAL',
    address: '1 Red Cross Road, New Delhi',
    phone: '011-23716441',
    distanceKm: '2.1 km',
    etaMin: '5 mins',
    bloodUnits: 'O Negative, A Positive, B Positive',
    lat: 28.6210,
    lng: 77.2140
  }
];

export function getNearestResources(lat, lng, emergencyType) {
  // Returns sorted list of resources according to proximity and emergency type
  return MOCK_EMERGENCY_RESOURCES.sort((a, b) => {
    if (a.category === emergencyType) return -1;
    if (b.category === emergencyType) return 1;
    return parseFloat(a.distanceKm) - parseFloat(b.distanceKm);
  });
}
