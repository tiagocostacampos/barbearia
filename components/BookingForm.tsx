
import React, { useState } from 'react';
import { SERVICES, BUSINESS_HOURS } from '../constants';
import { Appointment, Barber, User as UserType } from '../types';
import { CheckCircle2, User, Scissors, Clock, Calendar as CalendarIcon, ChevronRight, ChevronLeft, Star, Mail, Phone } from 'lucide-react';

interface BookingFormProps {
  barbers: Barber[];
  existingAppointments: Appointment[];
  currentUser: UserType | null;
  onBook: (app: Omit<Appointment, 'id' | 'status' | 'confirmationStatus' | 'isNotified'>) => void;
  onRequestLogin: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({ barbers, existingAppointments, currentUser, onBook, onRequestLogin }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    barberId: '',
    serviceId: '',
    date: new Date().toISOString().split('T')[0],
    time: ''
  });

  const selectedService = SERVICES.find(s => s.id === formData.serviceId);
  const selectedBarber = barbers.find(b => b.id === formData.barberId);

  const timeToMinutes = (time: string) => {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  };

  const isTimeOccupied = (time: string) => {
    if (!selectedService || !formData.barberId) return false;
    const requestedStart = timeToMinutes(time);
    const requestedEnd = requestedStart + selectedService.duration;

    return existingAppointments.some(app => {
      if (app.date !== formData.date || app.barberId !== formData.barberId || app.status === 'cancelled') return false;
      const appService = SERVICES.find(s => s.id === app.serviceId);
      if (!appService) return false;
      const appStart = timeToMinutes(app.time);
      const appEnd = appStart + appService.duration;
      return (requestedStart < appEnd && requestedEnd > appStart);
    });
  };

  const handleSelectBarber = (id: string) => {
    setFormData({ ...formData, barberId: id });
    setTimeout(() => setStep(2), 200); // Pequeno delay para feedback visual
  };

  const handleSelectService = (id: string) => {
    setFormData({ ...formData, serviceId: id });
    setTimeout(() => setStep(3), 200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      onRequestLogin();
      return;
    }
    onBook({
      ...formData,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerEmail: currentUser.email,
      customerPhone: currentUser.phone || '(Não informado)'
    });
    setStep(5);
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      {step < 5 && (
        <div className="mb-8 md:mb-12">
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className={`w-1/4 h-1.5 rounded-full mx-1 transition-all duration-500 ${step >= i ? 'bg-amber-600' : 'bg-zinc-800'}`} />
            ))}
          </div>
          <div className="flex justify-between items-center px-2">
             <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Passo {step} de 4</p>
             {step > 1 && (
               <button onClick={() => setStep(step - 1)} className="text-amber-600 text-[10px] font-black uppercase flex items-center gap-1 hover:underline">
                 <ChevronLeft size={12}/> Voltar
               </button>
             )}
          </div>
        </div>
      )}

      <div className="bg-zinc-900 border border-zinc-800 rounded-[40px] overflow-hidden shadow-2xl">
        {step === 1 && (
          <div className="p-8 md:p-12 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-black font-serif italic">Selecione o Profissional</h2>
              <p className="text-zinc-500 text-sm">Escolha quem irá cuidar do seu estilo hoje.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {barbers.map((barber) => (
                <button
                  key={barber.id}
                  onClick={() => handleSelectBarber(barber.id)}
                  className={`group p-6 rounded-[32px] border-2 transition-all duration-300 relative overflow-hidden ${formData.barberId === barber.id ? 'border-amber-600 bg-amber-600/10' : 'border-zinc-800 hover:border-zinc-600 bg-zinc-950'}`}
                >
                  <img src={barber.avatar} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-zinc-900 shadow-xl group-hover:scale-105 transition-transform" alt={barber.name} />
                  <h3 className="font-black text-lg">{barber.name}</h3>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-2">{barber.role}</p>
                  <div className="flex justify-center items-center gap-1 text-amber-500 text-xs">
                    <Star size={12} fill="currentColor" /> {barber.rating.toFixed(1)}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-8 md:p-12 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-black font-serif italic">Qual o serviço?</h2>
              <p className="text-zinc-500 text-sm">Atendimento personalizado com os melhores produtos.</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  onClick={() => handleSelectService(service.id)}
                  className={`flex items-center justify-between p-6 md:p-8 rounded-[32px] border-2 transition-all ${formData.serviceId === service.id ? 'border-amber-600 bg-amber-600/10' : 'border-zinc-800 hover:border-zinc-600 bg-zinc-950'}`}
                >
                  <div className="text-left">
                    <h3 className="font-black text-xl">{service.name}</h3>
                    <p className="text-xs text-zinc-500 mt-1">{service.description}</p>
                    <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest mt-3">
                      <span className="text-amber-500">R$ {service.price}</span>
                      <span className="text-zinc-400"><Clock size={12} className="inline mr-1 -mt-0.5"/>{service.duration} min</span>
                    </div>
                  </div>
                  <ChevronRight className="text-zinc-700" size={24} />
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="p-8 md:p-12 space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-black font-serif italic">Data e Horário</h2>
              <p className="text-zinc-500 text-sm">Base de 15 minutos para maior flexibilidade.</p>
            </div>
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/3">
                <label className="text-[10px] font-black uppercase text-zinc-500 mb-2 block">Escolha o dia</label>
                <input 
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-zinc-950 border-2 border-zinc-800 rounded-2xl p-4 text-white font-bold focus:outline-none focus:border-amber-600 transition-colors"
                />
              </div>
              <div className="lg:w-2/3">
                <label className="text-[10px] font-black uppercase text-zinc-500 mb-2 block">Horários disponíveis</label>
                <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-2">
                  {BUSINESS_HOURS.map((time) => {
                    const occupied = isTimeOccupied(time);
                    return (
                      <button
                        key={time}
                        disabled={occupied}
                        onClick={() => setFormData({ ...formData, time })}
                        className={`py-3 rounded-xl text-[10px] font-black border-2 transition-all ${occupied ? 'bg-zinc-800/10 text-zinc-800 border-transparent cursor-not-allowed opacity-30' : formData.time === time ? 'bg-amber-600 text-zinc-950 border-amber-600 shadow-lg shadow-amber-600/20' : 'bg-zinc-950 border-zinc-800 hover:border-zinc-500 text-zinc-400'}`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="pt-8 border-t border-zinc-800 flex justify-end">
              <button 
                disabled={!formData.time} 
                onClick={() => setStep(4)} 
                className="bg-amber-600 text-zinc-950 font-black uppercase text-xs tracking-widest px-12 py-5 rounded-2xl hover:bg-amber-500 transition-all disabled:opacity-50"
              >
                Próximo Passo
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="p-8 md:p-12 space-y-8 text-center">
             <div className="space-y-2">
               <h2 className="text-3xl font-black font-serif italic">Resumo do Agendamento</h2>
               <p className="text-zinc-500 text-sm">Confirme as informações antes de finalizar.</p>
             </div>
             <div className="max-w-md mx-auto bg-zinc-950 p-8 rounded-[40px] border-2 border-zinc-800 text-left space-y-4">
               <div className="flex items-center gap-4 border-b border-zinc-800 pb-4">
                 <img src={selectedBarber?.avatar} className="w-12 h-12 rounded-full border border-zinc-700" alt=""/>
                 <div>
                   <p className="text-[10px] font-black text-zinc-500 uppercase">Barbeiro</p>
                   <p className="font-bold">{selectedBarber?.name}</p>
                 </div>
               </div>
               <p className="flex justify-between text-sm"><span>Serviço:</span> <span className="font-bold text-amber-500">{selectedService?.name}</span></p>
               <p className="flex justify-between text-sm"><span>Horário:</span> <span className="font-bold">{formData.date} às {formData.time}</span></p>
               <p className="flex justify-between text-xl pt-4 border-t border-zinc-800"><span>Total:</span> <span className="font-black text-white">R$ {selectedService?.price}</span></p>
             </div>
             <button onClick={handleSubmit} className="w-full max-w-md bg-amber-600 py-6 rounded-3xl font-black uppercase text-sm tracking-[0.2em] text-zinc-950 shadow-2xl hover:scale-[1.02] transition-transform">Confirmar Agendamento</button>
          </div>
        )}

        {step === 5 && (
          <div className="p-20 text-center space-y-6">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="text-green-500" size={48} />
            </div>
            <h2 className="text-4xl font-black font-serif italic">Tudo pronto!</h2>
            <p className="text-zinc-500 max-w-xs mx-auto">Seu horário com {selectedBarber?.name} foi reservado. Aguarde a confirmação via WhatsApp.</p>
            <button onClick={() => setStep(1)} className="mt-8 bg-zinc-800 text-white px-8 py-3 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-zinc-700">Fazer nova reserva</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingForm;
