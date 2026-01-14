
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-32 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
        <div className="col-span-2 lg:col-span-2">
          <a href="#" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-dt-blue rounded flex items-center justify-center">
              <span className="text-white font-black italic">D</span>
            </div>
            <span className="text-xl font-black uppercase text-dt-dark">Todo</span>
          </a>
          <p className="text-slate-500 max-w-xs mb-6">
            Líderes regionales en la integración de soluciones logísticas y comerciales para el crecimiento de tu empresa.
          </p>
          <div className="flex gap-4">
            {['LinkedIn', 'Instagram', 'Twitter'].map(social => (
              <div key={social} className="w-8 h-8 rounded bg-slate-200 cursor-pointer hover:bg-dt-blue hover:text-white transition-colors flex items-center justify-center">
                <span className="text-[10px] font-bold">{social[0]}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-dt-dark mb-4">Empresa</h4>
          <ul className="space-y-2 text-slate-500 text-sm">
            <li className="hover:text-dt-blue cursor-pointer">Nosotros</li>
            <li className="hover:text-dt-blue cursor-pointer">Servicios</li>
            <li className="hover:text-dt-blue cursor-pointer">Casos de Éxito</li>
            <li className="hover:text-dt-blue cursor-pointer">Blog</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-dt-dark mb-4">Logística</h4>
          <ul className="space-y-2 text-slate-500 text-sm">
            <li className="hover:text-dt-blue cursor-pointer">Última Milla</li>
            <li className="hover:text-dt-blue cursor-pointer">Almacenaje</li>
            <li className="hover:text-dt-blue cursor-pointer">Distribución</li>
            <li className="hover:text-dt-blue cursor-pointer">Consultoría</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-dt-dark mb-4">Ayuda</h4>
          <ul className="space-y-2 text-slate-500 text-sm">
            <li className="hover:text-dt-blue cursor-pointer">Centro de Ayuda</li>
            <li className="hover:text-dt-blue cursor-pointer">Términos</li>
            <li className="hover:text-dt-blue cursor-pointer">Privacidad</li>
            <li className="hover:text-dt-blue cursor-pointer">FAQ</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
        © 2024 DTodo Business Group S.A. Todos los derechos reservados.
      </div>
    </footer>
  );
};
