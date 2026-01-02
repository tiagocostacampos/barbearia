
import React, { useState } from 'react';
import { SERVICES, BUSINESS_HOURS } from '../constants';
import { Appointment, Barber, User as UserType } from '../types';
import { CheckCircle2, User, Scissors, Clock, Calendar as CalendarIcon, ChevronRight, ChevronLeft, Star, Mail, Phone } from 'lucide-react';

interface BookingFormProps {
  barbers: Barber[];
  existingAppointments: Appointment[];
  currentUser: UserType | null;
  onBook: (app: Omit<Appointment, 'id' | 'status'>) => void;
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

  const isTimeOccupied = (time: string) => {
    return existingAppointments.some(
      app => app.date === formData.date && 
             app.time === time && 
             app.barberId === formData.barberId
    );
  };

  const nextStep = () => {
    if (step === 3 && !currentUser) {
      onRequestLogin();
      return;
    }
    setStep(s => s + 1);
  };
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    
    onBook({
      ...formData,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerEmail: currentUser.email,
      customerPhone: currentUser.phone || '(Não informado)'
    });
    setStep(5); // Success step
  };

  const canGoNext = () => {
    if (step === 1) return formData.barberId !== '';
    if (step === 2) return formData.serviceId !== '';
    if (step === 3) return formData.time !== '';
    return true;
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      {/* Progress Bar */}
      {step < 5 && (
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i}
                className={`w-1/4 h-1.5 rounded-full mx-1 transition-all duration-500 ${step >= i ? 'bg-amber-600' : 'bg-zinc-800'}`}
              />
            ))}
          </div>
          <p className="text-center text-zinc-500 text-sm font-medium uppercase tracking-widest">
            Etapa {step} de 4
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
        {step === 1 && (
          <div className="p-8 space-y-6">
            <h2 className="text-2xl font-bold font-serif text-center">Escolha seu Barbeiro</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {barbers.map((barber) => (
                <button
                  type="button"
                  key={barber.id}
                  onClick={() => { setFormData({ ...formData, barberId: barber.id }); nextStep(); }}
                  className={`p-6 rounded-2xl border-2 transition-all group ${formData.barberId === barber.id ? 'border-amber-600 bg-amber-600/5' : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950'}`}
                >
                  <div className="relative mb-4">
                    <img src={barber.avatar} alt={barber.name} className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-zinc-800" />
                    {formData.barberId === barber.id && (
                      <div className="absolute -bottom-2 right-1/2 translate-x-12 bg-amber-600 p-1 rounded-full text-zinc-950">
                        <CheckCircle2 size={16} />
                      </div>
                    )}
                  </div>
                  <h3 className="font-bold text-lg">{barber.name}</h3>
                  <p className="text-zinc-400 text-sm mb-2">{barber.role}</p>
                  <div className="flex justify-center items-center gap-1 text-amber-500">
                    <Star size={14} fill="currentColor" />
                    <span className="text-sm font-bold">{barber.rating.toFixed(1)}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="p-8 space-y-6">
            <h2 className="text-2xl font-bold font-serif text-center">O que vamos fazer hoje?</h2>
            <div className="grid grid-cols-1 gap-4">
              {SERVICES.map((service) => (
                <button
                  type="button"
                  key={service.id}
                  onClick={() => { setFormData({ ...formData, serviceId: service.id }); nextStep(); }}
                  className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${formData.serviceId === service.id ? 'border-amber-600 bg-amber-600/5' : 'border-zinc-800 hover:border-zinc-700 bg-zinc-950'}`}
                >
                  <div className="text-left">
                    <h3 className="font-bold text-lg">{service.name}</h3>
                    <p className="text-zinc-500 text-sm">{service.description}</p>
                    <div className="mt-2 flex items-center gap-4 text-xs text-zinc-400">
                      <span className="flex items-center gap-1 font-bold text-amber-500">R$ {service.price}</span>
                      <span className="flex items-center gap-1"><Clock size={12}/> {service.duration} min</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="p-8 space-y-6">
            <h2 className="text-2xl font-bold font-serif text-center">Agendamento de Horário</h2>
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider block">Selecione a Data</label>
                <input 
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>
              <div className="flex-[2]">
                <label className="text-sm font-medium text-zinc-400 uppercase tracking-wider block mb-4">Horários Disponíveis</label>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {BUSINESS_HOURS.map((time) => {
                    const occupied = isTimeOccupied(time);
                    return (
                      <button
                        type="button"
                        key={time}
                        disabled={occupied}
                        onClick={() => { setFormData({ ...formData, time }); }}
                        className={`py-3 rounded-lg text-sm font-medium border-2 transition-all ${occupied ? 'bg-zinc-800 text-zinc-600 border-zinc-800 cursor-not-allowed' : formData.time === time ? 'bg-amber-600 text-zinc-950 border-amber-600' : 'bg-zinc-950 text-zinc-300 border-zinc-800 hover:border-amber-600/50'}`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="p-8 space-y-8">
            <h2 className="text-2xl font-bold font-serif text-center">Revisão do Agendamento</h2>
            
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
                <span className="text-zinc-500">Cliente</span>
                <div className="text-right">
                  <span className="font-bold block">{currentUser?.name}</span>
                  <div className="flex flex-col items-end gap-0.5 mt-1">
                    <span className="text-xs text-zinc-500 flex items-center gap-1"><Mail size={10}/> {currentUser?.email}</span>
                    <span className="text-xs text-amber-500 flex items-center gap-1 font-bold"><Phone size={10}/> {currentUser?.phone}</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
                <span className="text-zinc-500">Barbeiro</span>
                <span className="font-bold">{barbers.find(b => b.id === formData.barberId)?.name}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
                <span className="text-zinc-500">Serviço</span>
                <span className="font-bold">{SERVICES.find(s => s.id === formData.serviceId)?.name}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-zinc-800">
                <span className="text-zinc-500">Data e Hora</span>
                <span className="font-bold">{formData.date} às {formData.time}</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-zinc-500 font-medium">Total</span>
                <span className="text-2xl font-bold text-amber-500">R$ {SERVICES.find(s => s.id === formData.serviceId)?.price}</span>
              </div>
            </div>

            <p className="text-center text-zinc-500 text-xs italic">
              * Enviaremos uma confirmação via WhatsApp para o número informado.
            </p>

            <button
              type="submit"
              className="w-full bg-amber-600 text-zinc-950 font-bold py-5 rounded-2xl hover:bg-amber-500 transition-colors flex items-center justify-center gap-2 text-lg shadow-xl shadow-amber-600/20"
            >
              Confirmar Agora <CheckCircle2 size={24} />
            </button>
          </div>
        )}

        {step === 5 && (
          <div className="p-12 text-center space-y-6">
            <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-500/50">
              <CheckCircle2 className="text-green-500" size={48} />
            </div>
            <h2 className="text-3xl font-bold font-serif">Agendado com Sucesso!</h2>
            <p className="text-zinc-400 max-w-md mx-auto">
              <strong>{currentUser?.name}</strong>, seu horário foi reservado. Você receberá uma confirmação em breve no seu telefone.
            </p>
            <div className="pt-8">
              <button
                type="button"
                onClick={() => { setStep(1); setFormData({ barberId: '', serviceId: '', date: new Date().toISOString().split('T')[0], time: '' }); }}
                className="px-8 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-full transition-colors"
              >
                Novo Agendamento
              </button>
            </div>
          </div>
        )}

        {step < 4 && (
          <div className="p-6 bg-zinc-950/50 border-t border-zinc-800 flex justify-between items-center">
            <button
              type="button"
              disabled={step === 1}
              onClick={prevStep}
              className={`flex items-center gap-2 text-zinc-400 hover:text-white transition-colors disabled:opacity-0`}
            >
              <ChevronLeft size={20} /> Voltar
            </button>
            <button
              type="button"
              disabled={!canGoNext()}
              onClick={nextStep}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${canGoNext() ? 'bg-amber-600 text-zinc-950 hover:bg-amber-400' : 'bg-zinc-800 text-zinc-500'}`}
            >
              Continuar <ChevronRight size={20} />
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default BookingForm;
