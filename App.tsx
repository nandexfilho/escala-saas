import React from 'react';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Deliverables from './components/Deliverables';
import Methodology from './components/Methodology';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-brand-black antialiased bg-brand-cream selection:bg-brand-yellow selection:text-brand-black">
      <Hero />
      <PainPoints />
      <Deliverables />
      <Methodology />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;