import React from 'react';
import { ArrowRight, ChevronDown, Cpu, TreePine, GraduationCap, Satellite } from 'lucide-react';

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
              TFC · Tecnicatura en Administración de Empresas Agropecuarias · FCA UNL
            </span>
          </div>

          {/* Subheader */}
          <div className="font-['Barlow_Condensed'] font-semibold text-sm sm:text-base tracking-[3px] uppercase text-[#e6ff2a] mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#e6ff2a]" />
            AEROMONTE · DRONES + INTELIGENCIA ARTIFICIAL + CRUCE LEGAL OTBN
          </div>

          {/* Main Title */}
          <h1 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl xl:text-7xl uppercase leading-[0.93] tracking-tight mb-6 text-[#f7f6f1]">
            MONITOREO Y CONTROL DE <br />
            <span className="text-[#e6ff2a] relative inline-block drop-shadow-[0_0_25px_rgba(230,255,42,0.3)]">
              RENOVALES (ESPINILLO)
            </span>{' '}
            <br />
            CON DRONES E IA
          </h1>

          {/* Subtitle Tagline */}
          <p className="text-base sm:text-xl text-[#c2d1d4] font-light leading-relaxed max-w-2xl mb-4">
            Servicio de precisión para la ganadería extensiva de <strong className="text-[#f7f6f1]">Federal y La Paz (Entre Ríos)</strong>:
            mapeo con DJI Mavic 3M, detección de <em className="text-[#e6ff2a]">Vachellia caven</em> con YOLO, cruce
            referencial con el OTBN (Ley 10.284) y aplicación focalizada con KING 100.
          </p>

          <p className="text-xs sm:text-sm text-[#9cb0b3] font-mono mb-8">
            Autores: Santiago Taha, Valentín Gottig, Joshua González · Prof. guía: Mariela Analía Maina · 2026
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mb-10 w-full sm:w-auto">
            <a
              href="#mapa-satelital"
              className="w-full sm:w-auto bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-base tracking-[1.5px] uppercase px-8 py-3.5 rounded transition-all duration-200 hover:bg-white hover:-translate-y-0.5 shadow-lg shadow-[#e6ff2a]/15 flex items-center justify-center gap-2"
            >
              <Satellite className="w-5 h-5" />
              <span>Explorar Visor Satelital</span>
              <ArrowRight className="w-5 h-5" />
            </a>

            <a
              href="#simulador"
              className="w-full sm:w-auto bg-transparent border-[1.5px] border-[#f7f6f1]/25 text-[#f7f6f1] font-['Barlow_Condensed'] font-bold text-base tracking-[1.5px] uppercase px-8 py-3.5 rounded transition-all duration-200 hover:border-[#e6ff2a] hover:text-[#e6ff2a] flex items-center justify-center"
            >
              Simulador OTBN & Retorno
            </a>
          </div>

          {/* Metrics Grid — 100% Real TFC Data */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-[#e6ff2a]/10 w-full">
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                USD 26/ha
              </div>
              <div className="text-xs uppercase tracking-wider text-[#9cb0b3] mt-1">
                Servicio Completo (USD 6 mapeo)
              </div>
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                1,9× – 3,8×
              </div>
              <div className="text-xs uppercase tracking-wider text-[#9cb0b3] mt-1">
                Relación Beneficio / Costo Año 1
              </div>
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                553 ha/mes
              </div>
              <div className="text-xs uppercase tracking-wider text-[#9cb0b3] mt-1">
                Punto de Equilibrio Operativo
              </div>
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#e6ff2a]">
                ~1.300
              </div>
              <div className="text-xs uppercase tracking-wider text-[#9cb0b3] mt-1">
                Establ. Federal y La Paz
              </div>
            </div>
          </div>
        </div>

        {/* Right Column Visual — Original Tall Drone Glow Card with Real Drone Over Forest Photo */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-2xl overflow-hidden border border-[#e6ff2a]/25 bg-[#0d3a41]/60 shadow-2xl shadow-black/80 aspect-[4/5] group">
            <div className="absolute inset-0 bg-gradient-to-t from-[#08282d] via-transparent to-transparent z-10 opacity-75 pointer-events-none" />

            <img
              src="/images/drone-sobre-monte.webp"
              alt="Dron agrícola aplicando sobre vegetación leñosa en monte"
              className="w-full h-full object-cover object-center contrast-[1.06] saturate-[1.1] transition-transform duration-700 group-hover:scale-105"
            />

            {/* Top Floating Tech Badge */}
            <div className="absolute top-5 left-5 z-20 bg-[#08282d]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#e6ff2a]/30 text-[11px] font-['Martian_Mono'] uppercase text-[#e6ff2a]">
              KING 100 · DJI MAVIC 3M · YOLO
            </div>

            {/* Floating Glassmorphism Tag */}
            <div className="absolute bottom-6 left-6 right-6 z-20 bg-[#08282d]/90 backdrop-blur-md p-4 rounded-xl border border-[#e6ff2a]/25 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#e6ff2a] animate-ping shrink-0" />
                <div>
                  <div className="font-['Barlow_Condensed'] font-bold text-base uppercase text-[#f7f6f1]">
                    <em>Vachellia caven</em> (Espinillo / Aromito)
                  </div>
                  <div className="text-xs text-[#9cb0b3]">
                    Control focalizado sin compactación · Ley 10.284
                  </div>
                </div>
              </div>
              <TreePine className="w-6 h-6 text-[#e6ff2a] shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="text-center pt-8 z-10 hidden md:block">
        <a
          href="#problema"
          className="inline-flex flex-col items-center gap-1 text-[#9cb0b3] hover:text-[#e6ff2a] transition-colors"
        >
          <span className="text-xs uppercase tracking-widest font-mono">Ver problema y entrevistas</span>
          <ChevronDown className="w-5 h-5 animate-bounce text-[#e6ff2a]" />
        </a>
      </div>
    </section>
  );
}
