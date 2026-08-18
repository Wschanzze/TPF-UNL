import React from 'react';
import { ArrowRight, ChevronDown, Cpu, ShieldCheck, TreePine, MapPin, GraduationCap } from 'lucide-react';
import droneImg from '../assets/drone.png';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen relative overflow-hidden bg-agtech-grid pt-28 lg:pt-36 pb-16 px-[5%] flex flex-col justify-between"
    >
      {/* Radial Glows */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-radial from-[#e6ff2a]/10 via-[#e6ff2a]/3 to-transparent pointer-events-none rounded-full blur-3xl animate-glow" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-radial from-[#2fd4ce]/10 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 my-auto">
        {/* Left Column: Title & Text */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* TFC Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full border border-[#2fd4ce]/40 bg-[#2fd4ce]/10">
            <GraduationCap className="w-4 h-4 text-[#2fd4ce]" />
            <span className="font-['Schibsted_Grotesk'] font-bold text-xs tracking-wider uppercase text-[#2fd4ce]">
              TFC Licenciatura en Administración Agraria · UNL
            </span>
          </div>

          {/* Subheader */}
          <div className="font-['Barlow_Condensed'] font-semibold text-sm sm:text-base tracking-[3px] uppercase text-[#e6ff2a] mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#e6ff2a]" />
            TELEDETECCIÓN + INTELIGENCIA ARTIFICIAL + MARCO LEGAL AMBIENTAL
          </div>

          {/* Main Title */}
          <h1 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl xl:text-7xl uppercase leading-[0.93] tracking-tight mb-6 text-[#f7f6f1]">
            DETECCIÓN DE REBROTE DE <br />
            <span className="text-[#e6ff2a] relative inline-block drop-shadow-[0_0_25px_rgba(230,255,42,0.3)]">
              LEÑOSAS (AROMITO)
            </span> <br />
            Y LEY DE BOSQUES
          </h1>

          {/* Subtitle Tagline */}
          <p className="text-base sm:text-xl text-[#898a8e] font-light leading-relaxed max-w-2xl mb-8 italic">
            "Del monte a la decisión: teledetección + IA + marco legal para el manejo ganadero en el Espinal entrerriano."
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto">
            <a
              href="#metodologia"
              className="w-full sm:w-auto bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-base tracking-[1.5px] uppercase px-8 py-3.5 rounded transition-all duration-200 hover:bg-white hover:-translate-y-0.5 shadow-lg shadow-[#e6ff2a]/15 flex items-center justify-center gap-2"
            >
              <span>Ver Metodología & Pipeline</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="#simulador"
              className="w-full sm:w-auto bg-transparent border-1.5 border-[#f7f6f1]/20 text-[#f7f6f1] font-['Barlow_Condensed'] font-bold text-base tracking-[1.5px] uppercase px-8 py-3.5 rounded transition-all duration-200 hover:border-[#e6ff2a] hover:text-[#e6ff2a] flex items-center justify-center"
            >
              Simulador OTBN
            </a>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#e6ff2a]/10 w-full">
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                2 Fechas
              </div>
              <div className="text-xs uppercase tracking-wider text-[#898a8e] mt-1">
                Vuelo Multitemporal
              </div>
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                YOLO IA
              </div>
              <div className="text-xs uppercase tracking-wider text-[#898a8e] mt-1">
                Detección de Objetos
              </div>
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                100% OTBN
              </div>
              <div className="text-xs uppercase tracking-wider text-[#898a8e] mt-1">
                Cruce Ley 10.284/26.331
              </div>
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                Espinal
              </div>
              <div className="text-xs uppercase tracking-wider text-[#898a8e] mt-1">
                Norte de Entre Ríos
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Visual */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden border border-[#e6ff2a]/25 bg-[#0d3a41]/60 shadow-2xl shadow-black/80 aspect-[4/5] group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#08282d] via-transparent to-transparent z-10 opacity-70 pointer-events-none" />

            <img
              src={droneImg}
              alt="Dron de monitoreo de leñosas en monte nativo del Espinal"
              className="w-full h-full object-cover object-center contrast-[1.08] saturate-[1.1] transition-transform duration-700 group-hover:scale-105"
            />

            {/* Floating Glassmorphism Tag */}
            <div className="absolute bottom-6 left-6 right-6 z-20 bg-[#08282d]/90 backdrop-blur-md p-4 rounded-xl border border-[#e6ff2a]/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#e6ff2a] animate-ping" />
                <div>
                  <div className="font-['Barlow_Condensed'] font-bold text-sm uppercase text-[#f7f6f1]">
                    Vachellia caven (Aromito)
                  </div>
                  <div className="text-xs text-[#898a8e]">
                    Mapeo de rebrote en potreros ganaderos
                  </div>
                </div>
              </div>
              <TreePine className="w-6 h-6 text-[#e6ff2a]" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="text-center pt-8 z-10 hidden md:block">
        <a href="#problema" className="inline-flex flex-col items-center gap-1 text-[#898a8e] hover:text-[#e6ff2a] transition-colors">
          <span className="text-xs uppercase tracking-widest font-mono">Ver problema productivo</span>
          <ChevronDown className="w-5 h-5 animate-bounce text-[#e6ff2a]" />
        </a>
      </div>
    </section>
  );
}
