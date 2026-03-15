
export const MOCK_INCIDENTS = [
  {
    id: "INC-9821",
    type: "Armed Robbery (PREDICTED)",
    severity: 5,
    location: "Polokwane CBD, Market St",
    distance: "1.2km",
    timestamp: new Date().toISOString(),
    description: "AI Prediction: 94% correlation with stolen BMW (LPR hit). Heist imminent at Fidelity CIT transfer point. Pre-positioning units LP-311 and LP-247.",
    status: "Active",
    coordinates: { lat: -23.9045, lng: 29.4688 }
  },
  {
    id: "INC-9822",
    type: "Domestic Dispute",
    severity: 3,
    location: "Seshego Zone 4",
    distance: "4.5km",
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    description: "Loud shouting and physical altercation reported by neighbors. Elderly couple involved. No weapons sighted but high aggression levels detected via EQ scanner.",
    status: "Active",
    coordinates: { lat: -23.8567, lng: 29.3945 }
  },
  {
    id: "INC-9823",
    type: "House Break-in",
    severity: 4,
    location: "Bendor Village, Sector 2",
    distance: "2.8km",
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    description: "Silent alarm triggered. Property owners on holiday. Footage shows one suspect scaling perimeter wall. AR markers deployed for units.",
    status: "Active",
    coordinates: { lat: -23.9211, lng: 29.4899 }
  },
  {
    id: "INC-9824",
    type: "Road Hazard",
    severity: 1,
    location: "N1 Northbound, Exit 4",
    distance: "8.1km",
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    description: "Multiple reports of a severe pothole causing tire damage. Traffic override active for road maintenance crew.",
    status: "New",
    coordinates: { lat: -23.8011, lng: 29.4122 }
  }
];

export const CRIME_HOTSPOTS = [
  { latitude: -23.91, longitude: 29.45, type: "robbery", description: "Market Street corridor - AI Fusion Priority 1" },
  { latitude: -23.88, longitude: 29.42, type: "burglary", description: "Industrial zone near N1 - High Agitation Detected" },
  { latitude: -23.93, longitude: 29.50, type: "theft", description: "Savannah Mall Parking - Drone Coverage Active" }
];

export const OFFICER_PROFILE = {
  name: "Sgt. Thabo Molefe",
  rank: "Sergeant",
  id: "SAPS-772910",
  station: "Polokwane Central",
  powPoints: 1240,
  status: "Standby" as const
};
