export const MOCK_INCIDENTS = [
  {
    id: "INC-9821",
    type: "SOS Call",
    severity: 5,
    location: "Polokwane CBD, Market St",
    distance: "1.2km",
    timestamp: new Date().toISOString(),
    description: "Citizen reported armed robbery in progress at local convenience store.",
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
    description: "Loud shouting and physical altercation reported by neighbors.",
    status: "Active",
    coordinates: { lat: -23.8567, lng: 29.3945 }
  }
];

export const CRIME_HOTSPOTS = [
  { latitude: -23.91, longitude: 29.45, type: "robbery", description: "Market Street corridor" },
  { latitude: -23.88, longitude: 29.42, type: "burglary", description: "Industrial zone near N1" }
];

export const OFFICER_PROFILE = {
  name: "Sgt. Thabo Molefe",
  rank: "Sergeant",
  id: "SAPS-772910",
  station: "Polokwane Central",
  powPoints: 1240,
  status: "Standby" as const
};