
import React, { useState } from 'react';
import { Scissors, LayoutDashboard, Calendar, User as UserIcon, LogOut, Monitor, Menu, X } from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  view: 'client' | 'admin' | 'login' | 'schedule';
  setView: (view: 'client' | 'admin' | 'login' | 'schedule') => void;
  currentUser: User | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, view, setView, currentUser, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { id: 'client', label: 'Reservar', icon: <Calendar size={18} /> },
    { id: 'schedule', label: 'Agenda do Dia', icon: <Monitor size={18} /> },
    { id: 'admin', label: 'Gestão', icon: <LayoutDashboard size={18} /> },
  ];

  const handleNavClick = (viewId: any) => {
    setView(viewId);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <header className="sticky top-0 z-[60] bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => handleNavClick('client')}>
            <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-600/20">
              <Scissors className="text-zinc-950" size={24} />
            </div>
            <span className="font-serif text-lg md:text-2xl font-bold tracking-tight uppercase truncate">
              TIAGO <span className="text-amber-600">BARBEARIA</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${view === item.id ? 'text-amber-500 bg-amber-500/5 font-semibold' : 'text-zinc-400 hover:text-white'}`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-4">
            {currentUser ? (
              <div className="flex items-center gap-2 md:gap-3 bg-zinc-900 border border-zinc-800 p-1 md:p-1.5 md:pr-4 rounded-full">
                <div className="w-8 h-8 bg-amber-600 rounded-full flex items-center justify-center text-zinc-950 font-bold text-xs shrink-0">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="hidden sm:block">
                  <p className="text-xs font-bold text-white leading-none truncate max-w-[80px]">{currentUser.name.split(' ')[0]}</p>
                </div>
                <button 
                  onClick={onLogout}
                  className="p-1 text-zinc-500 hover:text-red-500 transition-colors"
                  title="Sair"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => handleNavClick('login')}
                className="flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-full hover:bg-zinc-800 transition-all text-xs md:text-sm font-medium"
              >
                <UserIcon size={16} />
                <span className="hidden xs:inline">Entrar</span>
              </button>
            )}

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[55] lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
          <div className="absolute right-0 top-20 bottom-0 w-[280px] bg-zinc-900 border-l border-zinc-800 p-6 shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="flex flex-col gap-4">
              <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-2">Navegação</p>
              {navItems.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${view === item.id ? 'bg-amber-600 text-zinc-950 font-bold' : 'bg-zinc-950 text-zinc-400 hover:text-white border border-zinc-800'}`}
                >
                  {item.icon}
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-zinc-900 py-12 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
            &copy; 2024 Tiago Barbearia. Design & Estilo.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
