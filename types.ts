
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  totalVotes: number;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // in minutes
  description: string;
}

export interface Appointment {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  barberId: string;
  serviceId: string;
  date: string; // ISO string
  time: string; // "HH:mm"
  status: 'scheduled' | 'completed' | 'cancelled';
  // Added 'cancelled' to the union type
  confirmationStatus: 'pending' | 'confirmed' | 'none' | 'cancelled'; // New field for the notification logic
  isNotified: boolean; // Flag to check if 5min reminder was "sent"
}

export interface Stats {
  totalClients: number;
  totalRevenue: number;
  averageTicket: number;
  revenueByBarber: Record<string, number>;
}
