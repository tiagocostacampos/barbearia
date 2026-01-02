
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Appointment, Stats } from '../types';
import { BARBERS, SERVICES } from '../constants';
import { TrendingUp, Users, DollarSign, BrainCircuit, Calendar as CalendarIcon, Mail, Phone, MessageSquare } from 'lucide-react';
import { getBusinessInsights } from '../services/geminiService';

interface AdminDashboardProps {
  appointments: Appointment[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ appointments }) => {
  const [insights, setInsights] = useState<string>('Carregando insights da IA...');
  
  const stats: Stats = React.useMemo(() => {
    const totalRevenue = appointments.reduce((sum, app) => {
      const service = SERVICES.find(s => s.id === app.serviceId);
      return sum + (service?.price || 0);
    }, 0);

    const revenueByBarber: Record<string, number> = {};
    BARBERS.forEach(b => {
      revenueByBarber[b.name] = appointments
        .filter(app => app.barberId === b.id)
        .reduce((sum, app) => {
          const service = SERVICES.find(s => s.id === app.serviceId);
          return sum + (service?.price || 0);
        }, 0);
    });

    return {
      totalClients: new Set(appointments.map(a => a.customerEmail)).size,
      totalRevenue,
      averageTicket: appointments.length > 0 ? totalRevenue / appointments.length : 0,
      revenueByBarber
    };
  }, [appointments]);

  useEffect(() => {
    const fetchInsights = async () => {
      const res = await getBusinessInsights(stats, appointments);
      setInsights(res || "Insights indisponíveis.");
    };
    fetchInsights();
  }, [stats, appointments]);

  const chartData = Object.entries(stats.revenueByBarber).map(([name, value]) => ({ name, value }));
  const COLORS = ['#f59e0b', '#71717a', '#d4d4d8', '#4b5563', '#9ca3af'];

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-serif">Painel Administrativo</h1>
          <p className="text-zinc-400">Visão geral do desempenho da sua barbearia.</p>
        </div>
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 flex items-center gap-2">
          <CalendarIcon size={18} className="text-amber-500" />
          <span className="text-zinc-300 font-medium">Hoje, {new Date().toLocaleDateString('pt-BR')}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-amber-500/10 rounded-xl">
              <Users className="text-amber-500" size={24} />
            </div>
            <span className="text-zinc-400 text-sm font-medium">Clientes Atendidos</span>
          </div>
          <div className="text-3xl font-bold">{stats.totalClients}</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-green-500/10 rounded-xl">
              <DollarSign className="text-green-500" size={24} />
            </div>
            <span className="text-zinc-400 text-sm font-medium">Faturamento Total</span>
          </div>
          <div className="text-3xl font-bold">R$ {stats.totalRevenue.toLocaleString('pt-BR')}</div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center gap-4 mb-2">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <TrendingUp className="text-blue-500" size={24} />
            </div>
            <span className="text-zinc-400 text-sm font-medium">Ticket Médio</span>
          </div>
          <div className="text-3xl font-bold">R$ {stats.averageTicket.toFixed(2)}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Users size={20} className="text-amber-500" />
            Faturamento por Barbeiro
          </h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis dataKey="name" stroke="#71717a" />
                <YAxis stroke="#71717a" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" fill="#f59e0b" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-amber-500/20 p-6 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <BrainCircuit size={120} className="text-amber-500" />
          </div>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <BrainCircuit size={20} className="text-amber-500" />
            Vanguard AI Insights
          </h2>
          <div className="space-y-4 relative z-10">
            <div className="prose prose-invert prose-amber max-w-none">
              <p className="text-zinc-300 leading-relaxed whitespace-pre-wrap text-sm">
                {insights}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl">
        <h2 className="text-xl font-bold mb-6">Agendamentos Recentes</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-zinc-800 text-zinc-500 text-sm">
                <th className="pb-4 font-medium">Cliente</th>
                <th className="pb-4 font-medium">Contato</th>
                <th className="pb-4 font-medium">Barbeiro</th>
                <th className="pb-4 font-medium">Horário</th>
                <th className="pb-4 font-medium">Valor</th>
                <th className="pb-4 font-medium text-right">Ação</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/50">
              {appointments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-zinc-500">Nenhum agendamento realizado.</td>
                </tr>
              ) : (
                appointments.map((app) => {
                  const barber = BARBERS.find(b => b.id === app.barberId);
                  const service = SERVICES.find(s => s.id === app.serviceId);
                  const waUrl = `https://wa.me/55${app.customerPhone?.replace(/\D/g, '')}?text=Olá ${app.customerName}, confirmamos seu corte na Tiago Barbearia às ${app.time}.`;

                  return (
                    <tr key={app.id} className="text-zinc-300 group hover:bg-zinc-800/20 transition-colors">
                      <td className="py-4">
                        <div className="font-medium">{app.customerName}</div>
                      </td>
                      <td className="py-4">
                        <div className="flex flex-col gap-0.5">
                          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                            <Mail size={12} className="text-zinc-500" /> {app.customerEmail}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold">
                            <Phone size={12} /> {app.customerPhone}
                          </div>
                        </div>
                      </td>
                      <td className="py-4">{barber?.name}</td>
                      <td className="py-4 font-mono">{app.time}</td>
                      <td className="py-4">R$ {service?.price}</td>
                      <td className="py-4 text-right">
                        <a 
                          href={waUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white text-xs rounded-lg hover:bg-green-500 transition-colors shadow-lg shadow-green-600/10"
                        >
                          <MessageSquare size={14} /> WhatsApp
                        </a>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
