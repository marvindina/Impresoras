import React, { useState, useEffect } from 'react';
import { Header, Footer, StickyCTA } from './components/Layout';
import { Hero, TrustSection, WhyUs, HowItWorks, NotFoundModelSection, ServiceShowcase } from './components/Sections';
import { ProductGallery } from './components/ProductGallery';
import { ContactForm } from './components/ContactForm';
import { WhatsAppModal } from './components/WhatsAppModal';
import { ThankYou } from './components/ThankYou';
import { WhatsAppRedirect } from './components/WhatsAppRedirect';
import { UTMParams } from './types';

function App() {
  const [view, setView] = useState<'landing' | 'thank-you' | 'wa-redirect'>('landing');
  const [selectedModel, setSelectedModel] = useState<string>('');
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [utms, setUtms] = useState<UTMParams>({
    utm_source: '',
    utm_medium: '',
    utm_campaign: '',
    utm_term: '',
    utm_content: ''
  });

  // 1. Capture UTMs on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setUtms({
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        utm_term: params.get('utm_term') || '',
        utm_content: params.get('utm_content') || ''
    });
  }, []);

  // 2. Navigation Handlers
  const handleModelSelect = (model: string) => {
    setSelectedModel(model);
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCotizarGeneral = () => {
    setSelectedModel('');
    const contactSection = document.getElementById('contacto');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCotizarOtro = () => {
      setSelectedModel('Otro');
      const contactSection = document.getElementById('contacto');
      if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
      }
  };

  const handleNavigate = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 3. Render Views
  if (view === 'wa-redirect') {
      return <WhatsAppRedirect />;
  }

  if (view === 'thank-you') {
      return <ThankYou onBack={() => setView('landing')} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        onOpenWhatsApp={() => setIsWhatsAppModalOpen(true)} 
        onNavigate={handleNavigate}
      />
      
      <main>
        <Hero 
            onCotizarClick={handleCotizarGeneral} 
            onOpenWhatsApp={() => setIsWhatsAppModalOpen(true)}
        />
        <ProductGallery onSelectModel={handleModelSelect} />
        <NotFoundModelSection onCotizarOtro={handleCotizarOtro} />
        <ServiceShowcase />
        <TrustSection />
        <WhyUs />
        <HowItWorks />
        <ContactForm 
            selectedModel={selectedModel} 
            utms={utms}
            onSuccess={() => setView('thank-you')}
        />
      </main>

      <Footer onOpenWhatsApp={() => setIsWhatsAppModalOpen(true)} />
      <StickyCTA onOpenWhatsApp={() => setIsWhatsAppModalOpen(true)} />

      <WhatsAppModal 
        isOpen={isWhatsAppModalOpen} 
        onClose={() => setIsWhatsAppModalOpen(false)}
        utms={utms}
        onSuccess={() => setView('wa-redirect')}
      />
    </div>
  );
}

export default App;