
import { Barber, Service } from './types';

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'João Barber',
    role: 'Especialista em Clássicos',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.9,
    totalVotes: 124,
  },
  {
    id: 'b2',
    name: 'Paulo Black',
    role: 'Mestre do Fade',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.8,
    totalVotes: 98,
  },
  {
    id: 'b3',
    name: 'Elias Silva',
    role: 'Visagista Senior',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 5.0,
    totalVotes: 156,
  },
  {
    id: 'b4',
    name: 'Pedro PB',
    role: 'Especialista em Barba',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.7,
    totalVotes: 82,
  },
  {
    id: 'b5',
    name: 'JP Barber',
    role: 'Tendências Modernas',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200',
    rating: 4.9,
    totalVotes: 110,
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Corte Tiago Style',
    price: 60,
    duration: 30, // Reduzido para testar flexibilidade
    description: 'Corte personalizado com acabamento premium.',
  },
  {
    id: 's2',
    name: 'Barba Terapia',
    price: 45,
    duration: 30,
    description: 'Barba feita com toalha quente e óleos essenciais.',
  },
  {
    id: 's3',
    name: 'Combo Completo',
    price: 95,
    duration: 60, // Ocupará 4 blocos de 15min
    description: 'Corte e barba com direito a uma bebida gelada.',
  },
  {
    id: 's4',
    name: 'Sobrancelha',
    price: 20,
    duration: 15, // Bloco único de 15min
    description: 'Design e limpeza na navalha.',
  }
];

// Gerar horários dinamicamente a cada 15 min de 09:00 às 19:00
export const BUSINESS_HOURS = (() => {
  const times = [];
  for (let hour = 9; hour < 19; hour++) {
    for (let min of ['00', '15', '30', '45']) {
      times.push(`${hour.toString().padStart(2, '0')}:${min}`);
    }
  }
  return times;
})();
