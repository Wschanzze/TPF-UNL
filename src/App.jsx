import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import Process from './components/Process';
import OtbnSimulator from './components/OtbnSimulator';
import TechStack from './components/TechStack';
import LegalFramework from './components/LegalFramework';
import StudyArea from './components/StudyArea';
import Team from './components/Team';
import Press from './components/Press';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08282d] text-[#f7f6f1] overflow-x-hidden selection:bg-[#e6ff2a] selection:text-[#08282d]">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <Process />
        <OtbnSimulator />
        <TechStack />
        <LegalFramework />
        <StudyArea />
        <Team />
        <Press />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
