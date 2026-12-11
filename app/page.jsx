import Navbar from '../src/components/Navbar';
import Hero from '../src/components/Hero';
import ProblemSection from '../src/components/ProblemSection';
import SatelliteMapSection from '../src/components/SatelliteMapSection';
import Process from '../src/components/Process';
import OtbnSimulator from '../src/components/OtbnSimulator';
import FinancialPlan from '../src/components/FinancialPlan';
import LegalFramework from '../src/components/LegalFramework';
import Gallery from '../src/components/Gallery';
import Footer from '../src/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#08282d] text-[#f7f6f1] overflow-x-hidden selection:bg-[#e6ff2a] selection:text-[#08282d]">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <SatelliteMapSection />
        <Process />
        <OtbnSimulator />
        <FinancialPlan />
        <LegalFramework />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
