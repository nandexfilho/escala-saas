import React from 'react';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Deliverables from './components/Deliverables';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans text-brand-black antialiased bg-brand-cream selection:bg-brand-yellow selection:text-brand-black">
      <Hero />
      <PainPoints />
      <Deliverables />
      <Pricing />
      <FAQ />
      <Footer />
      
      {/* Floating AI Assistant */}
      <ChatBot />
    </div>
  );
};

export default App;