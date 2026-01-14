
import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSplit } from './components/HeroSplit';
import { Services } from './components/Services';
import { UnifiedCTA } from './components/UnifiedCTA';
import { Footer } from './components/Footer';
import { MobileNav } from './components/MobileNav';
import { BusinessUnit } from './types';

const App: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<BusinessUnit>(BusinessUnit.LOGISTICS);

  const handleHeroSelection = (unit: BusinessUnit) => {
    setSelectedUnit(unit);
    const ctaSection = document.getElementById('cotizar');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden selection:bg-dt-blue selection:text-white">
      <Header />
      
      <main>
        {/* Unit-specific IDs for navigation */}
        <div id="logistica-dtodo"></div>
        <div id="distribuidora-dtodo"></div>
        
        <HeroSplit onSectionClick={handleHeroSelection} />
        
        <Services />
        
        <div id="contacto"></div>
        <UnifiedCTA initialUnit={selectedUnit} />
      </main>

      <Footer />
      <MobileNav />
      
      {/* Styles for Icons */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
    </div>
  );
};

export default App;
