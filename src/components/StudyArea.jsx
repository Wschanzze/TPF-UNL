import React from 'react';
import { MapPin, Sparkles, Compass, TreePine, ShieldCheck } from 'lucide-react';
import campo6Img from '../assets/campo6.jpg';

export default function StudyArea() {
  const departments = [
    { name: 'San José de Feliciano', desc: 'Zona ganadera por excelencia con presencia densa de aromito en montes abiertos.' },
    { name: 'Federal', desc: 'Áreas de sabanas y montes nativos del Espinal con requerimientos de raleo controlado.' },
    { name: 'La Paz', desc: 'Transición entre lomadas y montes ribereños con diversidad en zonificación OTBN.' },
  ];

  return (
    <section id="region" className="bg-[#08282d] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7">
            <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#e6ff2a]" />
              ECORREGIÓN DEL ESPINAL ENTRERRIANO
            </div>
            <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight mb-6">
              REGIÓN DE ESTUDIO <span className="text-[#e6ff2a]">& ORIGINALIDAD</span>
            </h2>
            <p className="text-[#898a8e] text-base leading-relaxed mb-6">
              El proyecto se enfoca en los departamentos del norte de la provincia de Entre Ríos (<strong className="text-[#f7f6f1]">Feliciano, Federal y La Paz</strong>), caracterizados por sistemas ganaderos de cría sobre pastizales y bosques nativos de la provincia fitogeográfica del Espinal.
            </p>

            <div className="space-y-3 mb-8">
              {departments.map((dep, idx) => (
                <div key={idx} className="bg-[#0d3a41] border border-white/5 p-4 rounded-xl flex items-start gap-3">
                  <div className="p-2 bg-[#e6ff2a]/10 rounded-lg text-[#e6ff2a] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1]">
                      Departamento {dep.name}
                    </div>
                    <div className="text-xs text-[#898a8e] leading-snug">
                      {dep.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#0d3a41]/80 border border-[#e6ff2a]/20 p-5 rounded-xl">
              <div className="flex items-center gap-2 font-['Barlow_Condensed'] font-bold text-sm uppercase text-[#e6ff2a] mb-1">
                <Sparkles className="w-4 h-4 text-[#e6ff2a]" />
                ¿Por qué es una propuesta innovadora?
              </div>
              <p className="text-xs text-[#898a8e] leading-relaxed">
                Integra **teledetección multitemporal + modelos de Deep Learning (YOLO) + cartografía oficial de leyes ambientales**. Transforma imágenes aéreas en decisiones agronómicas y legales seguras para los productores de la región.
              </p>
            </div>
          </div>

          {/* Right Visual Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#e6ff2a]/30 bg-black aspect-[4/5] shadow-2xl group">
              <img
                src={campo6Img}
                alt="Vista aérea de monte nativo del Espinal en Entre Ríos"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08282d] via-transparent to-transparent opacity-80 pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 z-10 bg-[#08282d]/90 backdrop-blur-md p-5 rounded-xl border border-[#e6ff2a]/20">
                <div className="flex items-center gap-2 font-['Barlow_Condensed'] font-bold text-base uppercase text-[#e6ff2a]">
                  <TreePine className="w-5 h-5 text-[#e6ff2a]" />
                  Monte Nativo del Espinal
                </div>
                <div className="text-xs text-[#898a8e] mt-1">
                  Mapeo espacial georreferenciado para decisiones ganaderas sustentables.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
