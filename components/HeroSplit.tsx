
import React from 'react';
import { BusinessUnit } from '../types';

interface HeroSplitProps {
  onSectionClick: (unit: BusinessUnit) => void;
}

export const HeroSplit: React.FC<HeroSplitProps> = ({ onSectionClick }) => {
  return (
    <section className="relative flex flex-col lg:flex-row h-screen min-h-[700px] w-full pt-20">
      {/* Logistics Section */}
      <div 
        className="relative flex-1 group cursor-pointer overflow-hidden transition-all duration-700 lg:hover:flex-[1.5]"
        onClick={() => onSectionClick(BusinessUnit.LOGISTICS)}
      >
        <div className="absolute inset-0 bg-dt-blue/90 mix-blend-multiply z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1586191582151-f737730a1632?q=80&w=2070&auto=format&fit=crop" 
          alt="Camión de carga logística JMC" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="relative z-20 h-full flex flex-col justify-center px-8 lg:px-20 text-white split-clip-left bg-dt-blue/20">
          <div className="max-w-lg">
            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest mb-4">Unidad de Transporte</span>
            <h1 className="text-4xl lg:text-7xl font-black mb-6 leading-[1.1]">
              Logística <br/> Inteligente
            </h1>
            <p className="text-lg opacity-90 mb-8 max-w-sm">
              Transporte, última milla y distribución nacional con trazabilidad total. Movemos tus metas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-dt-blue px-8 py-4 rounded-xl font-black uppercase text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95">
                Conoce nuestros servicios
              </button>
              <button className="border-2 border-white/40 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-white/20 transition-all">
                Cotizar transporte
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Distribution Section */}
      <div 
        className="relative flex-1 group cursor-pointer overflow-hidden transition-all duration-700 lg:hover:flex-[1.5]"
        onClick={() => onSectionClick(BusinessUnit.DISTRIBUTION)}
      >
        <div className="absolute inset-0 bg-dt-orange/85 mix-blend-multiply z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1534939561126-755e6365d054?q=80&w=1974&auto=format&fit=crop" 
          alt="Distribución de productos básicos y harinas" 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        <div className="relative z-20 h-full flex flex-col justify-center px-8 lg:px-20 text-white split-clip-right bg-dt-orange/20 lg:-ml-20">
          <div className="max-w-lg lg:ml-auto lg:text-right">
            <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest mb-4">Comercialización B2B</span>
            <h1 className="text-4xl lg:text-7xl font-black mb-6 leading-[1.1]">
              Distribuidora <br/> DTodo
            </h1>
            <p className="text-lg opacity-90 mb-8 max-w-sm lg:ml-auto">
              Abastecimiento constante de productos básicos. Harinas, aceites y granos directo a tu negocio.
            </p>
            <div className="flex flex-col sm:flex-row-reverse gap-4">
              <button className="bg-white text-dt-orange px-8 py-4 rounded-xl font-black uppercase text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95">
                Ver Catálogo de Productos
              </button>
              <button className="border-2 border-white/40 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-sm hover:bg-white/20 transition-all">
                Solicitar abastecimiento
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
