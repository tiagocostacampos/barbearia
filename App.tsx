
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import BookingForm from './components/BookingForm';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';
import DailySchedule from './components/DailySchedule';
import { Appointment, Barber, User } from './types';
import { BARBERS as INITIAL_BARBERS } from './constants';
import { Scissors, Star, MapPin, Phone, Instagram, Facebook, Lock, AlertCircle, MessageSquare, Send } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'client' | 'admin' | 'login' | 'schedule'>('client');
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [barbers, setBarbers] = useState<Barber[]>(INITIAL_BARBERS);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  
  // User Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Rating state
  const [selectedBarberForRating, setSelectedBarberForRating] = useState('');
  const [ratingStars, setRatingStars] = useState(5);
  const [ratingSuccess, setRatingSuccess] = useState(false);

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const sample: Appointment[] = [
      { id: '1', customerId: 'u1', customerName: 'André Santos', customerEmail: 'andre@email.com', customerPhone: '(11) 98765-4321', barberId: 'b1', serviceId: 's1', date: today, time: '10:00', status: 'scheduled' },
      { id: '2', customerId: 'u2', customerName: 'Felipe Melo', customerEmail: 'felipe@email.com', customerPhone: '(11) 91234-5678', barberId: 'b2', serviceId: 's2', date: today, time: '11:30', status: 'scheduled' },
      { id: '3', customerId: 'u3', customerName: 'João Silva', customerEmail: 'joao@email.com', customerPhone: '(11) 95555-4444', barberId: 'b3', serviceId: 's3', date: today, time: '14:00', status: 'scheduled' },
    ];
    setAppointments(sample);
  }, []);

  const handleNewBooking = (appData: Omit<Appointment, 'id' | 'status'>) => {
    const newApp: Appointment = {
      ...appData,
      id: Math.random().toString(36).substr(2, 9),
      status: 'scheduled'
    };
    setAppointments(prev => [...prev, newApp]);
  };

  const handleRatingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBarberForRating) return;

    setBarbers(prev => prev.map(barber => {
      if (barber.id === selectedBarberForRating) {
        const totalVotes = barber.totalVotes + 1;
        const newRating = ((barber.rating * barber.totalVotes) + ratingStars) / totalVotes;
        return { ...barber, rating: newRating, totalVotes };
      }
      return barber;
    }));

    setRatingSuccess(true);
    setTimeout(() => {
      setRatingSuccess(false);
      setSelectedBarberForRating('');
    }, 3000);
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPassword === 'tiagoadmin') {
      setIsAdminAuthenticated(true);
      setPasswordError(false);
    } else {
      setPasswordError(true);
      setAdminPassword('');
    }
  };

  const handleSetView = (newView: 'client' | 'admin' | 'login' | 'schedule') => {
    if (newView === 'client' || newView === 'schedule') {
      setIsAdminAuthenticated(false);
      setAdminPassword('');
      setPasswordError(false);
    }
    setView(newView);
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    setView('client');
    setTimeout(() => {
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('client');
  };

  return (
    <Layout view={view} setView={handleSetView} currentUser={currentUser} onLogout={handleLogout}>
      {view === 'client' ? (
        <div className="space-y-0">
          <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=1920" 
                alt="Tiago Barbearia Interior" 
                className="w-full h-full object-cover opacity-40 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
            </div>
            
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-600/10 border border-amber-600/20 rounded-full text-amber-500 text-xs font-bold tracking-widest uppercase mb-6">
                <Star size={14} fill="currentColor" /> Estilo que fala por você
              </div>
              <h1 className="text-6xl md:text-8xl font-serif font-black tracking-tighter mb-6">
                TIAGO <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-700">BARBEARIA.</span>
              </h1>
              <p className="text-zinc-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
                {currentUser ? `Seja bem-vindo, ${currentUser.name.split(' ')[0]}! Pronto para dar um tapa no visual?` : 'Excelência no corte, tradição na navalha. Faça seu login e garanta seu horário.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => {
                    const el = document.getElementById('booking');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-10 py-5 bg-amber-600 text-zinc-950 font-bold rounded-full text-lg hover:bg-amber-500 hover:scale-105 transition-all shadow-xl shadow-amber-600/20"
                >
                  Agende Seu Horário
                </button>
                {!currentUser && (
                  <button 
                    onClick={() => setView('login')}
                    className="px-10 py-5 bg-zinc-900 border border-zinc-800 text-white font-bold rounded-full text-lg hover:bg-zinc-800 transition-colors"
                  >
                    Fazer Login
                  </button>
                )}
              </div>
            </div>
          </section>

          <section id="features" className="py-24 bg-zinc-950 border-y border-zinc-900">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div className="space-y-4">
                <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto text-amber-600 border border-zinc-800">
                  <Scissors size={32} />
                </div>
                <h3 className="text-xl font-bold font-serif">Mestres das Máquinas</h3>
                <p className="text-zinc-500 text-sm">João, JP e toda a equipe são treinados nas últimas tendências de Fade e Design.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto text-amber-600 border border-zinc-800">
                  <Star size={32} />
                </div>
                <h3 className="text-xl font-bold font-serif">Controle Total</h3>
                <p className="text-zinc-500 text-sm">Crie sua conta e tenha acesso fácil a todos os seus agendamentos e histórico.</p>
              </div>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto text-amber-600 border border-zinc-800">
                  <MapPin size={32} />
                </div>
                <h3 className="text-xl font-bold font-serif">Sempre Conectados</h3>
                <p className="text-zinc-500 text-sm">Receba lembretes automáticos e promoções exclusivas direto no seu e-mail.</p>
              </div>
            </div>
          </section>

          <section id="booking" className="py-24 bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-serif font-bold mb-4">Reserve sua Cadeira</h2>
                <p className="text-zinc-400">Agendamento rápido vinculado à sua conta.</p>
              </div>
              <BookingForm 
                barbers={barbers} 
                existingAppointments={appointments} 
                currentUser={currentUser}
                onBook={handleNewBooking}
                onRequestLogin={() => setView('login')}
              />
            </div>
          </section>

          {/* Ratings Section */}
          <section id="ratings-section" className="py-24 bg-zinc-900/50">
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-4xl font-serif font-bold mb-6">Satisfação dos Clientes</h2>
                  <p className="text-zinc-400 mb-8 leading-relaxed">
                    Sua opinião é fundamental para mantermos o padrão Tiago Barbearia. Avalie seu barbeiro após o atendimento!
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {barbers.slice(0, 4).map(barber => (
                      <div key={barber.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center gap-4">
                        <img src={barber.avatar} className="w-12 h-12 rounded-full grayscale" alt="" />
                        <div>
                          <p className="font-bold text-sm">{barber.name}</p>
                          <div className="flex items-center gap-1 text-amber-500">
                             <Star size={12} fill="currentColor" />
                             <span className="text-xs font-bold">{barber.rating.toFixed(1)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl relative">
                  {ratingSuccess ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-500/50">
                        <Star className="text-green-500" size={32} fill="currentColor" />
                      </div>
                      <h3 className="text-2xl font-bold font-serif text-white">Valeu pelo feedback!</h3>
                      <p className="text-zinc-500 text-sm">Sua avaliação ajuda nossa equipe a crescer.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleRatingSubmit} className="space-y-6">
                      <div className="flex items-center gap-2 text-amber-500 mb-4">
                        <MessageSquare size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">Feedback</span>
                      </div>
                      <h3 className="text-2xl font-bold font-serif mb-6">Avaliar Profissional</h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-zinc-500 text-xs font-bold mb-2 uppercase">Barbeiro</label>
                          <select 
                            required
                            value={selectedBarberForRating}
                            onChange={(e) => setSelectedBarberForRating(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-4 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-600 transition-all"
                          >
                            <option value="">Escolha um barbeiro...</option>
                            {barbers.map(b => (
                              <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <div className="flex justify-center gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                onClick={() => setRatingStars(star)}
                                className="p-2 transition-transform hover:scale-125"
                              >
                                <Star 
                                  size={36} 
                                  className={star <= ratingStars ? 'text-amber-500' : 'text-zinc-800'} 
                                  fill={star <= ratingStars ? 'currentColor' : 'none'}
                                />
                              </button>
                            ))}
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={!selectedBarberForRating || !currentUser}
                          className="w-full bg-amber-600 text-zinc-950 font-bold py-5 rounded-xl hover:bg-amber-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-4"
                        >
                          {currentUser ? 'Enviar Avaliação' : 'Faça Login para Avaliar'} <Send size={20} />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        </div>
      ) : view === 'schedule' ? (
        <DailySchedule appointments={appointments} />
      ) : view === 'login' ? (
        <Login onLogin={handleLoginSuccess} onBack={() => setView('client')} />
      ) : !isAdminAuthenticated ? (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
          <form 
            onSubmit={handleAdminLogin}
            className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl space-y-6"
          >
            <div className="text-center space-y-2">
              <div className="w-16 h-16 bg-amber-600/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="text-amber-600" size={32} />
              </div>
              <h2 className="text-2xl font-bold font-serif">Área Restrita</h2>
              <p className="text-zinc-400 text-sm">Acesso exclusivo para administradores.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-zinc-500 text-xs font-bold uppercase tracking-widest mb-2">Senha Mestra</label>
                <input 
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full bg-zinc-950 border ${passwordError ? 'border-red-500' : 'border-zinc-800'} rounded-xl py-4 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-600 transition-all`}
                />
                {passwordError && <p className="mt-2 text-red-500 text-xs">Senha incorreta.</p>}
              </div>
              <button
                type="submit"
                className="w-full bg-amber-600 text-zinc-950 font-bold py-4 rounded-xl hover:bg-amber-500 transition-colors"
              >
                Entrar no Dashboard
              </button>
            </div>
          </form>
        </div>
      ) : (
        <AdminDashboard appointments={appointments} />
      )}
    </Layout>
  );
};

export default App;
