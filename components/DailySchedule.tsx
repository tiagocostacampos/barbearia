
import React, { useState, useEffect } from 'react';
import { Appointment, Barber } from '../types';
import { BARBERS, SERVICES, BUSINESS_HOURS } from '../constants';
import { Clock, Scissors, User, ChevronRight, LayoutGrid, Monitor } from 'lucide-react';

interface DailyScheduleProps {
  appointments: Appointment[];
}

const DailySchedule: React.FC<DailyScheduleProps> = ({ appointments }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(app => app.date === today);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  const getAppointmentForSlot = (barberId: string, time: string) => {
    return todayAppointments.find(app => app.barberId === barberId && app.time === time);
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto space-y-8">
        {/* Superior Dashboard Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-2xl gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-600 rounded-xl flex items-center justify-center">
              <Monitor className="text-zinc-950" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-serif font-black uppercase tracking-tight">Agenda Operacional</h1>
              <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' })}</p>
            </div>
          </div>

          <div className="flex items-center gap-8 bg-zinc-950/50 px-6 py-3 rounded-2xl border border-zinc-800">
            <div className="text-center border-r border-zinc-800 pr-8">
              <div className="text-zinc-500 text-[10px] font-bold uppercase mb-1">Status do Dia</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-bold">Barbearia Aberta</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-mono font-bold text-amber-500 tabular-nums leading-none">
                {formatTime(currentTime)}
              </div>
            </div>
          </div>
        </div>

        {/* The Barber Board - Scrollable Area */}
        <div className="overflow-x-auto pb-4 custom-scrollbar">
          <div className="min-w-[1200px] bg-zinc-900/30 rounded-3xl border border-zinc-800 overflow-hidden">
            {/* Board Header - Barber Row */}
            <div className="grid grid-cols-[100px_repeat(5,1fr)] border-b border-zinc-800 bg-zinc-900/50">
              <div className="flex items-center justify-center border-r border-zinc-800 font-bold text-zinc-600 text-xs uppercase tracking-tighter">
                Horários
              </div>
              {BARBERS.map(barber => (
                <div key={barber.id} className="p-4 flex items-center gap-3 border-r border-zinc-800 last:border-r-0">
                  <div className="relative">
                    <img src={barber.avatar} alt={barber.name} className="w-12 h-12 rounded-full object-cover border-2 border-amber-600/30" />
                    <div className="absolute -bottom-1 -right-1 bg-amber-600 p-1 rounded-full text-zinc-950">
                      <Scissors size={10} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm whitespace-nowrap">{barber.name}</h3>
                    <p className="text-[10px] text-zinc-500 uppercase font-medium">{barber.role}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Board Body - Time Slots */}
            <div className="divide-y divide-zinc-800/50">
              {BUSINESS_HOURS.map(time => (
                <div key={time} className="grid grid-cols-[100px_repeat(5,1fr)] min-h-[100px] group">
                  {/* Time Label */}
                  <div className="flex items-center justify-center border-r border-zinc-800 bg-zinc-900/20 group-hover:bg-zinc-900 transition-colors">
                    <span className="font-mono text-lg font-bold text-zinc-500">{time}</span>
                  </div>

                  {/* Barber Columns for this Time Slot */}
                  {BARBERS.map(barber => {
                    const appointment = getAppointmentForSlot(barber.id, time);
                    const service = SERVICES.find(s => s.id === appointment?.serviceId);
                    const isPassed = time < formatTime(currentTime);

                    return (
                      <div key={`${barber.id}-${time}`} className="border-r border-zinc-800 last:border-r-0 p-2 relative group-hover:bg-zinc-800/20 transition-all">
                        {appointment ? (
                          <div className={`h-full w-full rounded-xl p-3 border shadow-lg transition-all transform hover:scale-[1.02] cursor-default flex flex-col justify-between ${isPassed ? 'bg-zinc-800 border-zinc-700 opacity-60' : 'bg-gradient-to-br from-amber-600/20 to-amber-900/20 border-amber-500/30'}`}>
                            <div>
                              <div className="flex justify-between items-start mb-1">
                                <span className={`text-[10px] font-black uppercase tracking-widest ${isPassed ? 'text-zinc-500' : 'text-amber-500'}`}>
                                  {isPassed ? 'Concluído' : 'Em breve'}
                                </span>
                                <User size={12} className="text-zinc-600" />
                              </div>
                              <h4 className="font-bold text-sm truncate leading-tight">{appointment.customerName}</h4>
                              <p className="text-[10px] text-zinc-400 line-clamp-1 mt-0.5">{service?.name}</p>
                            </div>
                            
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-800/50">
                               <div className="flex items-center gap-1 text-[10px] font-bold text-zinc-500">
                                 <Clock size={10} /> {service?.duration}m
                               </div>
                               {!isPassed && (
                                 <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                               )}
                            </div>
                          </div>
                        ) : (
                          <div className="h-full w-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-[10px] font-bold text-zinc-700 uppercase tracking-widest">Livre</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DailySchedule;
