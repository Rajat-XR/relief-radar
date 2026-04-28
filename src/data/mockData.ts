import type { Volunteer, Need } from '../types';

export const MOCK_VOLUNTEERS: Volunteer[] = [
  { id: 'v1', name: 'Aarav Sharma', skills: ['Medical', 'First Aid'], status: 'Available' },
  { id: 'v2', name: 'Priya Patel', skills: ['Driving', 'Logistics'], status: 'Available' },
  { id: 'v3', name: 'Rohan Gupta', skills: ['Food Distribution', 'Communication'], status: 'Available' },
  { id: 'v4', name: 'Sneha Reddy', skills: ['Medical', 'Communication', 'First Aid'], status: 'Available' },
  { id: 'v5', name: 'Vikram Singh', skills: ['Driving', 'Logistics', 'Food Distribution'], status: 'Available' },
  { id: 'v6', name: 'Ananya Joshi', skills: ['Communication', 'Counseling'], status: 'Available' },
  { id: 'v7', name: 'Karan Mehta', skills: ['Logistics', 'Driving'], status: 'Deployed' },
  { id: 'v8', name: 'Diya Nair', skills: ['Medical', 'Counseling', 'First Aid'], status: 'Available' },
  { id: 'v9', name: 'Arjun Verma', skills: ['Food Distribution', 'Driving', 'Logistics'], status: 'Offline' },
  { id: 'v10', name: 'Meera Kapoor', skills: ['Communication', 'Medical', 'First Aid'], status: 'Available' },
];

// Jaipur neighborhood coordinates — rough approximations for demo
export const LOCATION_COORDS: Record<string, [number, number]> = {
  'mg road':        [26.9124, 75.7873],
  'sector 4':       [26.8505, 75.8040],
  'malviya nagar':  [26.8567, 75.8111],
  'c-scheme':       [26.9055, 75.7929],
  'vaishali nagar': [26.9188, 75.7380],
  'mansarovar':     [26.8653, 75.7590],
  'tonk road':      [26.8700, 75.7930],
  'raja park':      [26.9033, 75.8138],
  'jhotwara':       [26.9335, 75.7505],
  'sodala':         [26.9200, 75.7655],
  'bani park':      [26.9311, 75.7830],
  'jagatpura':      [26.8327, 75.8394],
  'sanganer':       [26.8216, 75.7860],
  'sitapura':       [26.7980, 75.8340],
  'ajmer road':     [26.8952, 75.7318],
  'jaipur':         [26.9124, 75.7873],
  'amer':           [26.9855, 75.8513],
  'nahargarh':      [26.9372, 75.8155],
  'hawa mahal':     [26.9239, 75.8267],
  'johri bazaar':   [26.9212, 75.8241],
};

export function getCoordinatesForLocation(keyword: string): [number, number] {
  const normalized = keyword.toLowerCase().trim();
  for (const [key, coords] of Object.entries(LOCATION_COORDS)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return coords;
    }
  }
  // Default: Jaipur center with slight random offset for visual spread
  const offset = () => (Math.random() - 0.5) * 0.04;
  return [26.9124 + offset(), 75.7873 + offset()];
}

export const SAMPLE_NEEDS: Need[] = [
  {
    id: 'n-demo-1',
    title: 'Emergency Medical Kits Required',
    category: 'Medical',
    urgency_level: 5,
    location_keyword: 'MG Road',
    required_skills: ['Medical', 'First Aid'],
    summary: 'Urgent requirement for 5 medical kits at MG Road area. Multiple elderly residents reporting health issues after recent flooding.',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    coordinates: [26.9124, 75.7873],
  },
  {
    id: 'n-demo-2',
    title: 'Transport Needed for Supply Delivery',
    category: 'Logistics',
    urgency_level: 3,
    location_keyword: 'Mansarovar',
    required_skills: ['Driving', 'Logistics'],
    summary: 'Need a driver with a vehicle to transport relief supplies from warehouse to Mansarovar distribution point.',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    coordinates: [26.8653, 75.7590],
  },
  {
    id: 'n-demo-3',
    title: 'Food Distribution Setup',
    category: 'Food',
    urgency_level: 4,
    location_keyword: 'Vaishali Nagar',
    required_skills: ['Food Distribution', 'Communication'],
    summary: 'Setting up community kitchen in Vaishali Nagar. Need volunteers to distribute meals to 200+ displaced families.',
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    coordinates: [26.9188, 75.7380],
  },
];

export const CATEGORY_MAP: Record<string, string> = {
  'Medical': 'heart-pulse',
  'Logistics': 'truck',
  'Food': 'utensils',
  'Shelter': 'home',
  'Communication': 'radio',
  'Rescue': 'life-buoy',
  'Water': 'droplets',
  'Counseling': 'users',
  'Education': 'book-open',
  'Infrastructure': 'wrench',
};
