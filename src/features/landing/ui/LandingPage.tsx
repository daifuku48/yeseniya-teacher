import type { ReactElement } from 'react';
import { About } from './About/About';
import { Contact } from './Contact/Contact';
import { Footer } from './Footer/Footer';
import { Groups } from './Groups/Groups';
import { Header } from './Header/Header';
import { Hero } from './Hero/Hero';
import { Process } from './Process/Process';

export const LandingPage = (): ReactElement => (
  <>
    <Header />
    <main>
      <Hero />
      <About />
      <Groups />
      <Process />
      <Contact />
    </main>
    <Footer />
  </>
);
