
import React, { useState } from 'react';
import { BusinessUnit } from '../types';

interface UnifiedCTAProps {
  initialUnit?: BusinessUnit;
}

export const UnifiedCTA: React.FC<UnifiedCTAProps> = ({ initialUnit = BusinessUnit.LOGISTICS }) => {
  const [unit, setUnit] = useState<BusinessUnit>(initialUnit);

  return (
    <section id="cotizar" className="relative py-24 overflow-hidden">
      {/* Dynamic Background */}
      <div className={`absolute inset-0 transition-colors duration-1000 bg-gradient-to-br ${
        unit === BusinessUnit.LOGISTICS 
          ? 'from-dt-blue to-dt-dark' 
          : 'from-dt-orange to-[#884400]'
      }`}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center text-white">
        <div className="animate-slide-up">
          <h2 className="text-4xl lg:text-6xl font-black mb-6 leading-tight">
            ¿Listo para mover y abastecer tu negocio?
          </h2>
          <p className="text-xl opacity-80 mb-10 max-w-lg">
            Solicita una cotización personalizada. Nuestro equipo comercial se contactará contigo en menos de 24 horas.
          </p>
          <div className="flex gap-4">
            <button 
              onClick={() => setUnit(BusinessUnit.LOGISTICS)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                unit === BusinessUnit.LOGISTICS ? 'bg-white text-dt-blue scale-110 shadow-lg' : 'bg-white/10 text-white'
              }`}
            >
              Logística
            </button>
            <button 
              onClick={() => setUnit(BusinessUnit.DISTRIBUTION)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${
                unit === BusinessUnit.DISTRIBUTION ? 'bg-white text-dt-orange scale-110 shadow-lg' : 'bg-white/10 text-white'
              }`}
            >
              Distribuidora
            </button>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl text-dt-dark animate-fade-in">
          <h3 className="text-2xl font-bold mb-6">Cotización de {unit === BusinessUnit.LOGISTICS ? 'Transporte' : 'Productos'}</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Nombre Completo</label>
                <input type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-dt-blue" placeholder="Ej: Juan Pérez" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Empresa</label>
                <input type="text" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-dt-blue" placeholder="Ej: Logis Corp" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">Email Corporativo</label>
              <input type="email" className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-dt-blue" placeholder="contacto@empresa.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase">
                {unit === BusinessUnit.LOGISTICS ? 'Detalles de Carga' : 'Lista de Productos'}
              </label>
              <textarea rows={4} className="w-full bg-slate-50 border-none rounded-xl p-4 focus:ring-2 focus:ring-dt-blue" placeholder="Cuéntanos tus requerimientos..."></textarea>
            </div>
            <button className={`w-full py-4 rounded-xl font-black uppercase tracking-wider text-white transition-all shadow-lg active:scale-95 ${
              unit === BusinessUnit.LOGISTICS ? 'bg-dt-blue hover:bg-blue-700' : 'bg-dt-orange hover:bg-orange-700'
            }`}>
              Enviar Solicitud
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
