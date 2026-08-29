import React from 'react';
import { Check, MapPin, ArrowRight, ShieldCheck, Award } from 'lucide-react';

export default function Differential() {
  const points = [
    'Aplicación uniforme y centimétrica en toda la superficie del lote.',
    'Trazabilidad digital completa de cada aplicación realizada.',
    'Menor uso de agua e insumos — reduciendo costos operativos y más margen.',
    'Capacidad de operar en momentos óptimos tras lluvias o suelos anegados.',
    'Cero pisoteo de cultivo: ganancia directa de hasta un 5% en tu rendimiento.',
    'Acompañamiento agronómico experto en cada etapa del vuelo.',
  ];

  return (
    <section id="diferencial" className="bg-[#08282d] py-24 px-[5%] relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center gap-2">
            <Award className="w-4 h-4 text-[#e6ff2a]" />
            AGROINTELIGENCIA DE VANGUARDIA
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight mb-6">
            POR QUÉ ELEGIR <span className="text-[#e6ff2a]">NUESTRO SISTEMA</span>
          </h2>
          <p className="text-[#898a8e] text-base leading-relaxed mb-8">
            Transformamos la protección de cultivos mediante tecnología aérea autónoma de máxima resolución,
            optimizando cada gota de agua y cada litro de insumo.
          </p>

          <ul className="space-y-3">
            {points.map((pt, idx) => (
              <li
                key={idx}
                className="bg-[#0d3a41] border border-white/5 hover:border-[#e6ff2a]/30 rounded-lg p-4 flex items-start gap-3 transition-colors duration-200"
              >
                <div className="w-6 h-6 rounded bg-[#e6ff2a]/15 text-[#e6ff2a] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  →
                </div>
                <span className="text-sm sm:text-base text-[#f7f6f1] leading-snug font-medium">
                  {pt}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Visual Box */}
        <div className="lg:col-span-5">
          <div className="bg-[#0d3a41] border border-[#e6ff2a]/20 rounded-2xl p-8 text-center shadow-2xl relative">
            <div className="absolute top-4 right-4 bg-[#e6ff2a]/10 p-2 rounded-lg border border-[#e6ff2a]/20">
              <ShieldCheck className="w-6 h-6 text-[#e6ff2a]" />
            </div>

            <div className="font-['Barlow_Condensed'] font-black text-6xl sm:text-7xl text-[#e6ff2a] leading-none mb-1">
              5.250
            </div>
            <div className="text-xs uppercase tracking-[2px] text-[#898a8e] font-semibold mb-6">
              Hectáreas totales trabajadas
            </div>

            <div className="h-px bg-white/10 my-6" />

            <div className="font-['Barlow_Condensed'] font-black text-5xl sm:text-6xl text-[#e6ff2a] leading-none mb-1">
              +40
            </div>
            <div className="text-xs uppercase tracking-[2px] text-[#898a8e] font-semibold mb-6">
              Clientes en Córdoba y zona núcleo
            </div>

            <div className="h-px bg-white/10 my-6" />

            <div className="font-['Barlow_Condensed'] font-bold text-sm text-[#e6ff2a] uppercase tracking-wider mb-5 flex items-center justify-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#e6ff2a]" />
              Operamos en Córdoba y zona núcleo
            </div>

            <a
              href="https://wa.me/5493536563684?text=Hola%20buen%20dia%2C%20quisiera%20coordinar%20una%20aplicacion.%20Gracias"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-base tracking-[1.5px] uppercase py-3.5 rounded transition-all duration-200 hover:bg-white flex items-center justify-center gap-2 shadow-lg shadow-[#e6ff2a]/10"
            >
              <span>Coordiná tu aplicación</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
