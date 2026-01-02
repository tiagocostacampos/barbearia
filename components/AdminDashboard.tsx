
import React, { useState, useEffect } from 'react';
import { Appointment, Stats } from '../types';
import { BARBERS, SERVICES } from '../constants';
// Added Phone to the lucide-react imports
import { TrendingUp, Users, DollarSign, BrainCircuit, CheckCircle2, XCircle, Clock, ShieldCheck, Star, Scissors, Phone } from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';

const SENDER_NUMBER = "83 98814-1747";

interface AdminDashboardProps {
  appointments: Appointment[];
  onUpdateStatus: (id: string, status: 'confirmed' | 'cancelled') => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ appointments, onUpdateStatus }) => {
  const [insights, setInsights] = useState<string>('Analisando performance...');
  
  const stats: Stats = React.useMemo(() => {
    const activeApps = appointments.filter(a => a.status !== 'cancelled');
    const totalRevenue = activeApps.reduce((sum, app) => {
      const service = SERVICES.find(s => s.id === app.serviceId);
      return sum + (service?.price || 0);
    }, 0);

    const revenueByBarber: Record<string, number> = {};
    BARBERS.forEach(b => {
      revenueByBarber[b.name] = appointments
        .filter(app => app.barberId === b.id && app.status !== 'cancelled')
        .reduce((sum, app) => {
          const service = SERVICES.find(s => s.id === app.serviceId);
          return sum + (service?.price || 0);
        }, 0);
    });

    return {
      totalClients: new Set(appointments.map(a => a.customerEmail)).size,
      totalRevenue,
      averageTicket: activeApps.length > 0 ? totalRevenue / activeApps.length : 0,
      revenueByBarber
    };
  }, [appointments]);

  const barberMetrics = BARBERS.map(barber => {
    const apps = appointments.filter(a => a.barberId === barber.id && a.status !== 'cancelled');
    const revenue = apps.reduce((sum, app) => {
      const service = SERVICES.find(s => s.id === app.serviceId);
      return sum + (service?.price || 0);
    }, 0);
    const avgTicket = apps.length > 0 ? revenue / apps.length : 0;

    return {
      ...barber,
      totalServices: apps.length,
      revenue,
      avgTicket
    };
  }).sort((a, b) => b.revenue - a.revenue);

  useEffect(() => {
    const fetchInsights = async () => {
      const res = await getBusinessInsights(stats, appointments);
      setInsights(res || "Insights indisponíveis.");
    };
    fetchInsights();
  }, [stats, appointments]);

  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-zinc-900 border border-zinc-800 p-6 md:p-10 rounded-[40px] gap-6">
        <div>
           <h2 className="text-2xl md:text-3xl font-serif font-black uppercase italic tracking-tight">Gestão Estratégica</h2>
           <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-1">Indicadores de faturamento e performance</p>
        </div>
        <div className="flex items-center gap-3 bg-zinc-950 px-6 py-3.5 rounded-2xl border border-zinc-800 w-full md:w-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-black uppercase text-zinc-400">WhatsApp de Disparo: <span className="text-amber-600">{SENDER_NUMBER}</span></span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-[35px] shadow-xl">
          <p className="text-zinc-500 text-[10px] font-black uppercase mb-4 tracking-tighter flex items-center gap-2"><DollarSign size={14} className="text-amber-600"/> Faturamento Hoje</p>
          <div className="text-2xl md:text-4xl font-black text-white">R$ {stats.totalRevenue}</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-[35px] shadow-xl">
          <p className="text-zinc-500 text-[10px] font-black uppercase mb-4 tracking-tighter flex items-center gap-2"><TrendingUp size={14} className="text-amber-600"/> Ticket Médio</p>
          <div className="text-2xl md:text-4xl font-black text-white">R$ {stats.averageTicket.toFixed(0)}</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-[35px] shadow-xl">
          <p className="text-zinc-500 text-[10px) font-black uppercase mb-4 tracking-tighter flex items-center gap-2"><Users size={14} className="text-amber-600"/> Clientes Únicos</p>
          <div className="text-2xl md:text-4xl font-black text-white">{stats.totalClients}</div>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-[35px] shadow-xl">
          <p className="text-zinc-500 text-[10px) font-black uppercase mb-4 tracking-tighter flex items-center gap-2"><CheckCircle2 size={14} className="text-amber-600"/> Atendimentos</p>
          <div className="text-2xl md:text-4xl font-black text-white">{appointments.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* TABELA DE PERFORMANCE POR BARBEIRO - O QUE FOI PEDIDO */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-[40px] overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-zinc-800 bg-zinc-900/50 flex items-center justify-between">
            <h3 className="text-xl font-serif font-black uppercase italic">Performance do Time</h3>
            <Scissors size={20} className="text-zinc-700"/>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-950 text-zinc-600 text-[10px] uppercase font-black tracking-widest">
                  <th className="py-6 px-10">Barbeiro</th>
                  <th className="py-6 px-10">Serviços</th>
                  <th className="py-6 px-10 text-right">Faturamento</th>
                  <th className="py-6 px-10 text-right">Ticket Médio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {barberMetrics.map((barber) => (
                  <tr key={barber.id} className="hover:bg-zinc-800/20 transition-all">
                    <td className="py-6 px-10">
                      <div className="flex items-center gap-4">
                        <img src={barber.avatar} className="w-12 h-12 rounded-full border-2 border-zinc-800" alt=""/>
                        <div>
                          <p className="font-bold text-white">{barber.name}</p>
                          <p className="text-[10px] text-zinc-500 uppercase font-bold">{barber.role}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 px-10 font-bold text-zinc-400">{barber.totalServices} atend.</td>
                    <td className="py-6 px-10 text-right font-black text-white">R$ {barber.revenue}</td>
                    <td className="py-6 px-10 text-right font-black text-amber-500">R$ {barber.avgTicket.toFixed(0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-zinc-900 border border-amber-600/30 p-8 rounded-[40px] relative overflow-hidden flex flex-col justify-between">
          <div className="relative z-10">
             <h2 className="text-xl font-black font-serif italic mb-6 text-amber-500 flex items-center gap-3">
               <BrainCircuit size={24}/> Insights de IA
             </h2>
             <p className="text-zinc-400 text-sm leading-relaxed font-medium">{insights}</p>
          </div>
          <div className="mt-8 pt-8 border-t border-zinc-800 text-[9px] font-black uppercase text-zinc-600 tracking-widest text-center">
            Analise gerada em tempo real com base nos dados de hoje
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-zinc-800 bg-zinc-900/50 flex justify-between items-center">
          <h2 className="text-xl font-serif font-black uppercase italic">Fluxo de Hoje</h2>
          <span className="text-[10px] font-bold text-zinc-500 uppercase flex items-center gap-2"><ShieldCheck size={14} className="text-amber-600"/> Confirmações Automatizadas</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-950 text-zinc-600 text-[10px] uppercase font-black tracking-widest">
                <th className="py-5 px-10">Cliente</th>
                <th className="py-5 px-10">Horário</th>
                <th className="py-5 px-10">Status do Bot</th>
                <th className="py-5 px-10 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {appointments.map((app) => (
                <tr key={app.id} className="hover:bg-zinc-800/10 transition-all">
                  <td className="py-6 px-10">
                    <div className="font-bold text-white text-sm">{app.customerName}</div>
                    <div className="text-[10px] text-zinc-500 font-bold mt-1 flex items-center gap-1"><Phone size={10}/> {app.customerPhone}</div>
                  </td>
                  <td className="py-6 px-10 font-mono text-amber-600 font-bold text-sm">{app.time}</td>
                  <td className="py-6 px-10">
                    {app.confirmationStatus === 'confirmed' ? (
                      <div className="text-green-500 text-[10px] font-black uppercase flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500"/> Confirmado</div>
                    ) : app.confirmationStatus === 'pending' ? (
                      <div className="text-amber-500 text-[10px] font-black uppercase flex items-center gap-2 animate-pulse"><div className="w-1.5 h-1.5 rounded-full bg-amber-500"/> Pendente</div>
                    ) : app.confirmationStatus === 'cancelled' ? (
                      <div className="text-red-500 text-[10px] font-black uppercase flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"/> Cancelado</div>
                    ) : (
                      <div className="text-zinc-600 text-[10px] uppercase font-bold">Agendado</div>
                    )}
                  </td>
                  <td className="py-6 px-10">
                    <div className="flex justify-end gap-3">
                      {app.confirmationStatus === 'pending' && (
                        <button onClick={() => onUpdateStatus(app.id, 'confirmed')} className="w-10 h-10 bg-green-600/10 text-green-500 rounded-xl flex items-center justify-center hover:bg-green-600 hover:text-white transition-all">
                          <CheckCircle2 size={18} />
                        </button>
                      )}
                      <a href={`https://wa.me/55${app.customerPhone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-zinc-800 text-zinc-300 rounded-xl text-[10px] font-black uppercase hover:bg-green-600 hover:text-white transition-all">
                        Conversar
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
