
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Credibility from './components/Credibility';
import Problems from './components/Problems';
import Solution from './components/Solution';
import Benefits from './components/Benefits';
import Differentials from './components/Differentials';
import ForWhom from './components/ForWhom';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Urgency from './components/Urgency';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SuccessModal from './components/SuccessModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFormSubmit = () => {
    setIsModalOpen(true);
  };

  return (
    <div className="overflow-x-hidden">
      <Header />
      <Hero />
      <Credibility />
      <Problems />
      <Solution />
      <Benefits />
      <Differentials />
      <ForWhom />
      <Testimonials />
      <Process />
      <FAQ />
      <Urgency />
      <ContactForm onFormSubmit={handleFormSubmit} />
      <Footer />
      <WhatsAppButton />
      {isModalOpen && <SuccessModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default App;
