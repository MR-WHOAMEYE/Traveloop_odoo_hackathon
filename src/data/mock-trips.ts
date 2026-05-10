export interface Trip {
  id: string;
  name: string;
  coverImage?: string;
  stops: { city: string; lat: number; lng: number }[];
  startDate: string;
  endDate: string;
  budgetTotal: number;
  budgetSpent: number;
  status: 'upcoming' | 'previous' | 'draft';
}

export const mockTrips: Trip[] = [
  {
    id: "1",
    name: "Classic Japan",
    coverImage: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop",
    stops: [
      { city: "Tokyo", lat: 35.6762, lng: 139.6503 },
      { city: "Kyoto", lat: 35.0116, lng: 135.7681 },
      { city: "Osaka", lat: 34.6937, lng: 135.5023 }
    ],
    startDate: "2026-10-12",
    endDate: "2026-10-26",
    budgetTotal: 3000,
    budgetSpent: 850,
    status: 'upcoming'
  },
  {
    id: "2",
    name: "Euro Summer",
    coverImage: "https://images.unsplash.com/photo-1515542622106-78b28af7815d?q=80&w=600&auto=format&fit=crop",
    stops: [
      { city: "Rome", lat: 41.9028, lng: 12.4964 },
      { city: "Florence", lat: 43.7695, lng: 11.2558 },
      { city: "Venice", lat: 45.4408, lng: 12.3155 }
    ],
    startDate: "2025-06-01",
    endDate: "2025-06-15",
    budgetTotal: 2500,
    budgetSpent: 2500,
    status: 'previous'
  },
  {
    id: "3",
    name: "Bali Retreat",
    coverImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop",
    stops: [
      { city: "Ubud", lat: -8.5069, lng: 115.2625 }
    ],
    startDate: "2027-02-10",
    endDate: "2027-02-20",
    budgetTotal: 1500,
    budgetSpent: 100,
    status: 'draft'
  }
];
