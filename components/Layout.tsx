
import React from 'react';
import { Scissors, LayoutDashboard, Calendar, User as UserIcon, LogOut, Monitor } from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  // Fixed: Changed React.RootNode to React.ReactNode
  children: React.ReactNode;
  view: 'client' | 'admin' | 'login' | 'schedule';
  setView: (view: 'client' | 'admin' | 'login' | 'schedule') => void;
  currentUser: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, view, setView, currentUser, onLogout }) => {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('client')}>
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-600/20">
              <Scissors className="text-zinc-950" size={24} />
            </div>
            <span className="font-serif text-2xl font-bold tracking-tight uppercase">TIAGO <span className="text-amber-600">BARBEARIA</span></span>
          </div>

          <nav className="hidden lg:flex items-center gap-6">
            <button 
              onClick={() => setView('client')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${view === 'client' ? 'text-amber-500 bg-amber-500/5 font-semibold' : 'text-zinc-400 hover:text-white'}`}
            >
              <Calendar size={18} />
              Reservar
            </button>
            <button 
              onClick={() => setView('schedule')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${view === 'schedule' ? 'text-amber-500 bg-amber-500/5 font-semibold' : 'text-zinc-400 hover:text-white'}`}
            >
              <Monitor size={18} />
              Agenda do Dia
            </button>
            <button 
              onClick={() => setView('admin')}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${view === 'admin' ? 'text-amber-500 bg-amber-500/5 font-semibold' : 'text-zinc-400 hover:text-white'}`}
            >
              <LayoutDashboard size={18} />
              Gestão
            </button>
          </nav>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 p-1.5 pr-4 rounded-full">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-zinc-950 font-bold text-xs">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-bold text-white leading-none">{currentUser.name.split(' ')[0]}</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="ml-2 text-zinc-500 hover:text-red-500 transition-colors"
                  title="Sair"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setView('login')}
                className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-full hover:bg-zinc-800 transition-all text-sm font-medium"
              >
                <UserIcon size={16} />
                Entrar
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-zinc-900 py-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-zinc-500 text-sm">
            &copy; 2024 Tiago Barbearia. Design & Estilo.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
