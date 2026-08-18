import Navbar from '../src/components/Navbar';
import Hero from '../src/components/Hero';
import ProblemSection from '../src/components/ProblemSection';
import Process from '../src/components/Process';
import OtbnSimulator from '../src/components/OtbnSimulator';
import TechStack from '../src/components/TechStack';
import LegalFramework from '../src/components/LegalFramework';
import StudyArea from '../src/components/StudyArea';
import Team from '../src/components/Team';
import Press from '../src/components/Press';
import Gallery from '../src/components/Gallery';
import Contact from '../src/components/Contact';
import Footer from '../src/components/Footer';
import WhatsAppFab from '../src/components/WhatsAppFab';

export default function Home() {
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
