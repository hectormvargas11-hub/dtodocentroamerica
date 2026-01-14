
import React from 'react';
import { BusinessUnit } from '../types';

export const Services: React.FC = () => {
  const services = [
    {
      id: 1,
      title: 'Última Milla',
      description: 'Entregas express en zonas urbanas densas con optimización de rutas mediante IA.',
      icon: '🚚',
      unit: BusinessUnit.LOGISTICS
    },
    {
      id: 2,
      title: 'Distribución Nacional',
      description: 'Cobertura total en el territorio nacional con red de depósitos propios y aliados.',
      icon: '🌍',
      unit: BusinessUnit.LOGISTICS
    },
    {
      id: 3,
      title: 'Abastecimiento Harinas',
      description: 'Suministro constante de harinas de trigo de alta calidad para panificadoras.',
      icon: '🌾',
      unit: BusinessUnit.DISTRIBUTION
    },
    {
      id: 4,
      title: 'Comercio Plásticos',
      description: 'Distribución de insumos plásticos y descartables para comercios gastronómicos.',
      icon: '📦',
      unit: BusinessUnit.DISTRIBUTION
    }
  ];

  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-extrabold text-dt-dark mb-4">Servicios que Impulsan tu Negocio</h2>
          <p className="text-dt-gray text-lg max-w-2xl mx-auto">
            Soluciones integrales de logística y distribución diseñadas para maximizar tu rentabilidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className={`group p-8 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
            >
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-6 shadow-sm ${
                service.unit === BusinessUnit.LOGISTICS ? 'bg-dt-blue/10' : 'bg-dt-orange/10'
              }`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-dt-dark mb-3 group-hover:text-dt-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 leading-relaxed mb-6">
                {service.description}
              </p>
              <button className={`text-sm font-bold flex items-center gap-2 ${
                service.unit === BusinessUnit.LOGISTICS ? 'text-dt-blue' : 'text-dt-orange'
              }`}>
                Detalles del servicio
                <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
