
import React from 'react';
import { BusinessUnit } from '../types';

export const MobileNav: React.FC = () => {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-100 shadow-[0_-10px_25px_rgba(0,0,0,0.05)] px-4 py-2 pb-6 flex items-center justify-between rounded-t-[2.5rem]">
      <a href="#" className="flex flex-col items-center gap-1 p-2 text-dt-blue">
        <span className="material-symbols-outlined">home</span>
        <span className="text-[10px] font-bold uppercase">Inicio</span>
      </a>
      <a href="#logistica" className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-dt-blue transition-colors">
        <span className="material-symbols-outlined">local_shipping</span>
        <span className="text-[10px] font-bold uppercase">Logística</span>
      </a>
      
      <div className="relative -top-6">
        <a href="#cotizar" className="w-16 h-16 bg-dt-dark rounded-full flex items-center justify-center text-white shadow-xl ring-4 ring-white active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-3xl">add</span>
        </a>
        <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-black text-dt-dark uppercase whitespace-nowrap">Cotizar</span>
      </div>

      <a href="#distribuidora" className="flex flex-col items-center gap-1 p-2 text-slate-400 hover:text-dt-orange transition-colors">
        <span className="material-symbols-outlined">shopping_bag</span>
        <span className="text-[10px] font-bold uppercase">Distribuidora</span>
      </a>
      <a href="#contacto" className="flex flex-col items-center gap-1 p-2 text-slate-400">
        <span className="material-symbols-outlined">alternate_email</span>
        <span className="text-[10px] font-bold uppercase">Contacto</span>
      </a>
    </div>
  );
};
