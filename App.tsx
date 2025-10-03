
import React from 'react';
import Hero from './components/Hero';
import TrialInfo from './components/TrialInfo';
import WhyAHS from './components/WhyAHS';
import HowToContinue from './components/HowToContinue';
import Commitment from './components/Commitment';
import CTA from './components/CTA';

const App: React.FC = () => {
  return (
    <div className="bg-ahs-cream font-sans text-gray-800">
      <main>
        <Hero />
        <TrialInfo />
        <WhyAHS />
        <HowToContinue />
        <Commitment />
        <CTA />
      </main>
    </div>
  );
};

export default App;
