
import React, { useState, useEffect, useRef } from 'react';
import Layout from './components/Layout';
import BookingForm from './components/BookingForm';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import DailySchedule from './components/DailySchedule';
import { Appointment, Barber, User } from './types';
import { BARBERS as INITIAL_BARBERS } from './constants';
import { Scissors, Star, MapPin, Phone, CheckCircle2, XCircle, Clock, AlertCircle, Bell, MessageSquare, Send, Lock } from 'lucide-react';

const SENDER_NUMBER = "83 98814-1747";

const App: React.FC = () => {
  const [view, setView] = useState<'client' | 'admin' | 'login' | 'schedule'>('client');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>(INITIAL_BARBERS);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showConfirmationModal, setShowConfirmationModal] = useState<Appointment | null>(null);

  // Ref para evitar loops na automação
  const automationQueue = useRef<Set<string>>(new Set());

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const sample: Appointment[] = [
      { id: '1', customerId: 'u1', customerName: 'André Santos', customerEmail: 'andre@email.com', customerPhone: '83900000000', barberId: 'b1', serviceId: 's3', date: today, time: '10:00', status: 'scheduled', confirmationStatus: 'confirmed', isNotified: true },
    ];
    setAppointments(sample);
  }, []);

  // Motor de Verificação de Proximidade (Gatilho de Pendente)
  useEffect(() => {
    const checkInterval = setInterval(() => {
      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];

      setAppointments(prev => {
        let hasChanges = false;
        const updated = prev.map(app => {
          if (app.date === todayStr && app.status === 'scheduled' && app.confirmationStatus === 'none' && !app.isNotified) {
            const [h, m] = app.time.split(':').map(Number);
            const appDate = new Date();
            appDate.setHours(h, m, 0, 0);
            
            const diffMs = appDate.getTime() - now.getTime();
            const diffMin = diffMs / 60000;

            // Se faltar entre 0 e 5 minutos
            if (diffMin > 0 && diffMin <= 5) {
              hasChanges = true;
              if (currentUser && app.customerId === currentUser.id) {
                setShowConfirmationModal(app);
              }
              return { ...app, isNotified: true, confirmationStatus: 'pending' as const };
            }
          }
          return app;
        });
        return hasChanges ? updated : prev;
      });
    }, 5000);

    return () => clearInterval(checkInterval);
  }, [currentUser]);

  // Automação de Resposta (Simula o cliente respondendo ao WhatsApp)
  useEffect(() => {
    const pendingApps = appointments.filter(a => a.confirmationStatus === 'pending');
    
    pendingApps.forEach(app => {
      if (!automationQueue.current.has(app.id)) {
        automationQueue.current.add(app.id);
        
        // Simula o tempo que o cliente leva para responder (8 a 15 segundos)
        const delay = Math.floor(Math.random() * 7000) + 8000;
        
        setTimeout(() => {
          setAppointments(current => current.map(a => 
            a.id === app.id && a.confirmationStatus === 'pending' 
              ? { ...a, confirmationStatus: 'confirmed' as const } 
              : a
          ));
          automationQueue.current.delete(app.id);
        }, delay);
      }
    });
  }, [appointments]);

  const handleUpdateAppStatus = (appId: string, status: 'confirmed' | 'cancelled') => {
    setAppointments(prev => prev.map(app => {
      if (app.id === appId) {
        return { 
          ...app, 
          confirmationStatus: status,
          status: status === 'cancelled' ? 'cancelled' : app.status 
        };
      }
      return app;
    }));
    setShowConfirmationModal(null);
  };

  const handleNewBooking = (appData: Omit<Appointment, 'id' | 'status' | 'confirmationStatus' | 'isNotified'>) => {
    const newApp: Appointment = {
      ...appData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'scheduled',
      confirmationStatus: 'none',
      isNotified: false
    };
    setAppointments(prev => [...prev, newApp]);
  };

  return (
    <Layout view={view} setView={setView} currentUser={currentUser} onLogout={() => setCurrentUser(null)}>
      {showConfirmationModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <div className="bg-zinc-900 border border-amber-500/50 w-full max-w-sm p-8 rounded-[40px] shadow-2xl space-y-8">
             <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto">
                  <MessageSquare className="text-amber-500 animate-pulse" size={32} />
                </div>
                <h2 className="text-xl font-serif font-black uppercase italic tracking-tighter">Confirmação via WhatsApp</h2>
                <p className="text-zinc-500 text-xs">O sistema enviou uma mensagem para você. <br/> Seu horário é as <span className="text-white font-bold">{showConfirmationModal.time}</span>.</p>
             </div>
             <div className="flex flex-col gap-3">
               <button onClick={() => handleUpdateAppStatus(showConfirmationModal.id, 'confirmed')} className="w-full bg-green-600 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all hover:scale-105 active:scale-95">Confirmar Presença</button>
               <button onClick={() => handleUpdateAppStatus(showConfirmationModal.id, 'cancelled')} className="w-full bg-zinc-800 text-zinc-500 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:text-red-500">Cancelar Agendamento</button>
             </div>
          </div>
        </div>
      )}

      {view === 'client' ? (
        <div className="space-y-0">
          <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center grayscale opacity-10" />
            <div className="relative z-10 text-center px-4">
               <h1 className="text-7xl md:text-9xl font-serif font-black tracking-tighter italic leading-none">
                 TIAGO<br/><span className="text-amber-600">BARBER.</span>
               </h1>
               <div className="mt-6 flex items-center justify-center gap-4">
                 <div className="h-[1px] w-12 bg-zinc-800" />
                 <p className="text-zinc-500 font-bold uppercase tracking-[0.5em] text-[10px]">Agendamento Inteligente</p>
                 <div className="h-[1px] w-12 bg-zinc-800" />
               </div>
            </div>
          </section>
          
          <section id="booking" className="py-12 bg-zinc-950">
             <BookingForm 
               barbers={barbers} 
               existingAppointments={appointments} 
               currentUser={currentUser} 
               onBook={handleNewBooking} 
               onRequestLogin={() => setView('login')} 
             />
          </section>
        </div>
      ) : view === 'schedule' ? (
        <DailySchedule appointments={appointments} />
      ) : view === 'login' ? (
        <Login onLogin={(user) => { setCurrentUser(user); setView('client'); }} onBack={() => setView('client')} />
      ) : !isAdminAuthenticated ? (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
          <form onSubmit={(e) => { e.preventDefault(); if(adminPassword === 'tiagoadmin') setIsAdminAuthenticated(true); }} className="bg-zinc-900 border border-zinc-800 p-10 rounded-[40px] w-full max-w-sm shadow-2xl">
             <div className="text-center mb-8">
                <Lock className="mx-auto text-amber-600 mb-4" size={32} />
                <h2 className="text-2xl font-serif font-bold">Gestão Interna</h2>
                <p className="text-zinc-500 text-xs">Acesse os indicadores e agenda do dia</p>
             </div>
             <input 
               type="password" 
               value={adminPassword} 
               onChange={(e) => setAdminPassword(e.target.value)} 
               placeholder="Senha de Acesso" 
               className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 px-6 mb-4 focus:ring-2 focus:ring-amber-600 transition-all outline-none" 
             />
             <button type="submit" className="w-full bg-amber-600 py-4 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-amber-500 transition-all">Acessar Painel</button>
          </form>
        </div>
      ) : (
        <AdminDashboard appointments={appointments} onUpdateStatus={handleUpdateAppStatus} />
      )}
    </Layout>
  );
};

export default App;
