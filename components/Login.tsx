
import React, { useState } from 'react';
import { Mail, Lock, User as UserIcon, LogIn, ArrowRight, Chrome, Phone } from 'lucide-react';
import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  onBack: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin, onBack }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate authentication
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: isRegistering ? formData.name : formData.email.split('@')[0],
      email: formData.email,
      phone: isRegistering ? formData.phone : '(11) 99999-9999',
    };
    onLogin(mockUser);
  };

  const handleGoogleLogin = () => {
    // Simulate Google Login
    const mockUser: User = {
      id: 'google-123',
      name: 'Cliente Google',
      email: 'cliente@google.com',
      phone: '(11) 98888-7777'
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl space-y-8 animate-in fade-in zoom-in duration-300">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif">
            {isRegistering ? 'Crie sua Conta' : 'Bem-vindo de Volta'}
          </h2>
          <p className="text-zinc-500 text-sm">
            {isRegistering ? 'Cadastre-se para gerenciar seus agendamentos' : 'Faça login para continuar sua reserva'}
          </p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={handleGoogleLogin}
            className="w-full flex items-center justify-center gap-3 bg-white text-zinc-950 font-bold py-3.5 rounded-xl hover:bg-zinc-100 transition-colors"
          >
            <Chrome size={20} />
            Entrar com Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-zinc-800"></span></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-zinc-900 px-2 text-zinc-500">Ou use e-mail</span></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegistering && (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Nome Completo</label>
                  <div className="relative">
                    <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="João Silva"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Telefone / WhatsApp</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                    <input 
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="(11) 99999-9999"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                    />
                  </div>
                </div>
              </>
            )}
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 uppercase ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                <input 
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="exemplo@email.com"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                <input 
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="••••••••"
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-600 text-zinc-950 font-bold py-4 rounded-xl hover:bg-amber-500 transition-all flex items-center justify-center gap-2 group"
            >
              {isRegistering ? 'Cadastrar' : 'Entrar'} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

        <div className="text-center pt-4">
          <button 
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-sm text-zinc-400 hover:text-amber-500 transition-colors"
          >
            {isRegistering ? 'Já tem uma conta? Entre aqui' : 'Não tem conta? Cadastre-se grátis'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
