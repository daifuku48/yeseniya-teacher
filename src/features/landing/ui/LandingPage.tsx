import { useState, type ReactElement } from 'react';
import { CallbackModal } from '@/features/lead-form';
import { About } from './About/About';
import { Benefits } from './Benefits/Benefits';
import { Contact } from './Contact/Contact';
import { Faq } from './Faq/Faq';
import { Footer } from './Footer/Footer';
import { Gallery } from './Gallery/Gallery';
import { Header } from './Header/Header';
import { Hero } from './Hero/Hero';
import { Prices } from './Prices/Prices';
import { Reviews } from './Reviews/Reviews';
import { Stats } from './Stats/Stats';

export const LandingPage = (): ReactElement => {
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  const openCallback = (): void => {
    setIsCallbackOpen(true);
  };

  return (
    <>
      <Header onRequestCallback={openCallback} />
      <main>
        <Hero onRequestCallback={openCallback} />
        <Stats />
        <About onRequestCallback={openCallback} />
        <Benefits />
        <Gallery />
        <Prices />
        <Reviews />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CallbackModal isOpen={isCallbackOpen} onClose={() => setIsCallbackOpen(false)} />
    </>
  );
};
