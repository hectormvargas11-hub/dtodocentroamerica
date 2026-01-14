
import React, { useState } from 'react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-dt-blue rounded-lg flex items-center justify-center transition-transform group-hover:scale-110">
            <span className="text-white font-black text-xl italic">D</span>
          </div>
          <span className="text-2xl font-extrabold tracking-tighter text-dt-dark uppercase">
            Todo<span className="text-dt-blue">.</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {['Inicio', 'Logística DTodo', 'Distribuidora DTodo', 'Servicios', 'Cotizar', 'Contacto'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
              className="text-sm font-semibold text-slate-600 hover:text-dt-blue transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-dt-blue transition-all group-hover:w-full"></span>
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:block">
          <button className="bg-dt-dark text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-md active:scale-95">
            Portal B2B
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 text-slate-600"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-white z-40 animate-fade-in">
          <nav className="flex flex-col p-6 gap-6">
            {['Inicio', 'Logística DTodo', 'Distribuidora DTodo', 'Servicios', 'Cotizar', 'Contacto'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(/\s/g, '-')}`}
                className="text-xl font-bold text-slate-800"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="mt-4 bg-dt-blue text-white py-4 rounded-xl font-bold">
              Cotizar ahora
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
