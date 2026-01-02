
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string; // Added phone field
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
  customerPhone: string; // Added customer phone
  barberId: string;
  serviceId: string;
  date: string; // ISO string
  time: string; // "HH:mm"
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Stats {
  totalClients: number;
  totalRevenue: number;
  averageTicket: number;
  revenueByBarber: Record<string, number>;
}
