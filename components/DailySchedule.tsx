
import React, { useState, useEffect } from 'react';
import { Appointment, Barber } from '../types';
import { BARBERS, SERVICES, BUSINESS_HOURS } from '../constants';
import { Clock, Monitor, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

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
  const todayAppointments = appointments.filter(app => app.date === today && app.status !== 'cancelled');

  const getStatusInfo = (app: Appointment) => {
    if (app.confirmationStatus === 'confirmed') return { color: 'bg-green-500/20 border-green-500', icon: <CheckCircle2 size={12}/>, text: 'Confirmado' };
    if (app.confirmationStatus === 'pending') return { color: 'bg-amber-500/20 border-amber-500 animate-pulse', icon: <AlertCircle size={12}/>, text: 'Pendente' };
    if (app.status === 'cancelled' || app.confirmationStatus === 'cancelled') return { color: 'bg-red-500/10 border-red-900', icon: <XCircle size={12}/>, text: 'Cancelado' };
    return { color: 'bg-zinc-800/40 border-zinc-700', icon: <Clock size={12}/>, text: 'Agendado' };
  };

  // Verifica se um horário específico está dentro de um agendamento
  const getAppointmentAtTime = (barberId: string, slotTime: string) => {
    const slotMin = (t: string) => {
      const [h, m] = t.split(':').map(Number);
      return h * 60 + m;
    };
    const currentSlot = slotMin(slotTime);

    return todayAppointments.find(app => {
      if (app.barberId !== barberId) return false;
      const appService = SERVICES.find(s => s.id === app.serviceId);
      const start = slotMin(app.time);
      const end = start + (appService?.duration || 15);
      return currentSlot >= start && currentSlot < end;
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-4 md:p-8">
      <div className="max-w-[1600px] mx-auto space-y-8">
        <div className="flex justify-between items-center bg-zinc-900 border border-zinc-800 p-6 rounded-3xl">
          <div className="flex items-center gap-4">
            <Monitor className="text-amber-600" size={32} />
            <h1 className="text-2xl font-serif font-black uppercase tracking-tight">Agenda Operacional</h1>
          </div>
          <div className="text-4xl font-mono font-bold text-amber-500 tabular-nums">
            {currentTime.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>

        <div className="overflow-x-auto rounded-3xl border border-zinc-800 bg-zinc-900/50">
          <div className="min-w-[1200px]">
            {/* Header */}
            <div className="grid grid-cols-[100px_repeat(5,1fr)] border-b border-zinc-800 bg-zinc-900/80">
              <div className="p-4 text-center text-[10px] font-black uppercase text-zinc-600">Hora</div>
              {BARBERS.map(barber => (
                <div key={barber.id} className="p-4 flex items-center justify-center gap-3 border-l border-zinc-800">
                  <img src={barber.avatar} className="w-8 h-8 rounded-full grayscale border border-zinc-700" alt="" />
                  <span className="font-bold text-xs uppercase tracking-tighter">{barber.name}</span>
                </div>
              ))}
            </div>

            {/* Body */}
            <div className="divide-y divide-zinc-800/30">
              {BUSINESS_HOURS.map(time => (
                <div key={time} className="grid grid-cols-[100px_repeat(5,1fr)] min-h-[50px]">
                  <div className="flex items-center justify-center text-[11px] font-mono font-bold text-zinc-500 bg-zinc-950/20">{time}</div>
                  {BARBERS.map(barber => {
                    const app = getAppointmentAtTime(barber.id, time);
                    const isStart = app?.time === time;
                    const status = app ? getStatusInfo(app) : null;

                    return (
                      <div key={barber.id} className={`border-l border-zinc-800/50 p-1 relative`}>
                        {app ? (
                          <div className={`h-full w-full border rounded-lg px-2 flex flex-col justify-center transition-all ${status?.color} ${!isStart ? 'opacity-70 border-t-0 rounded-t-none' : 'rounded-b-none border-b-0'}`}>
                            {isStart && (
                              <>
                                <div className="flex items-center gap-1 text-[8px] font-black uppercase mb-0.5">
                                  {status?.icon} {status?.text}
                                </div>
                                <p className="text-[10px] font-bold text-white truncate uppercase">{app.customerName}</p>
                              </>
                            )}
                          </div>
                        ) : (
                          <div className="h-full w-full hover:bg-white/5 cursor-pointer flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                            <span className="text-[8px] font-bold text-zinc-800">VAGO</span>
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
