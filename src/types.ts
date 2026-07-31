export type NavTab = 'services' | 'solutions' | 'network' | 'track' | 'company' | 'dashboard';

export type DashboardSubTab = 'dashboard' | 'history' | 'tracking' | 'payments' | 'support';

export interface Shipment {
  id: string;
  trackingId: string;
  serviceType: string;
  origin: string;
  destination: string;
  estimatedDelivery: string;
  status: 'In Transit' | 'Delivered' | 'Pending' | 'Customs Hold' | 'Out for Delivery';
  weight: string;
  sender: string;
  recipient: string;
  events: {
    time: string;
    location: string;
    description: string;
    completed: boolean;
  }[];
}

export interface ShippingQuote {
  origin: string;
  destination: string;
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  standardPrice: number;
  standardDays: string;
  expressPrice: number;
  expressDays: string;
}

export interface HubLocation {
  id: string;
  name: string;
  code: string;
  city: string;
  country: string;
  topPercent: string;
  leftPercent: string;
  status: string;
  capacity: string;
}

export interface ShippingLane {
  id: string;
  title: string;
  codePair: string;
  fromCode: string;
  toCode: string;
  transitTime: string;
  frequency: string;
  capacityPercent: number;
  capacityLabel: string;
  type: 'flight' | 'sea';
}

export interface JourneyMilestone {
  year: string;
  title: string;
  description: string;
}
