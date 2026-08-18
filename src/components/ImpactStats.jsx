import React from 'react';
import { Droplets, Sprout, MapPin, TrendingDown, AlertCircle } from 'lucide-react';

export default function ImpactStats() {
  const impactCards = [
    {
      icon: <Droplets className="w-8 h-8 text-[#e6ff2a]" />,
      num: '95%',
      label: 'Menos uso de agua',
      desc: 'Pulverización ultracontrolada con bajo volumen por hectárea',
    },
    {
      icon: <Sprout className="w-8 h-8 text-[#e6ff2a]" />,
      num: '0%',
      label: 'Pisoteo del cultivo',
      desc: 'Cero aplastamiento de plantas y sin compactación del suelo',
    },
    {
      icon: <MapPin className="w-8 h-8 text-[#e6ff2a]" />,
      num: '100%',
      label: 'Trazabilidad digital',
      desc: 'Reporte georreferenciado en tiempo real de cada hectárea',
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-[#e6ff2a]" />,
      num: '-20%',
      label: 'Costos de insumos',
      desc: 'Aplicación dirigida por manchas y dosificación variable inteligente',
    },
  ];

  return (
    <section id="impacto" className="bg-[#0d3a41] border-y border-[#e6ff2a]/10 py-16 px-[5%] relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-['Barlow_Condensed'] font-black text-3xl sm:text-5xl uppercase tracking-tight">
            IMPACTO DIRECTO EN <span className="text-[#e6ff2a]">TU RENDIMIENTO</span>
          </h2>
          <p className="text-[#898a8e] max-w-xl mx-auto mt-2 text-base">
            Tecnología aplicada para llevar la máxima eficiencia agronómica a cada metro cuadrado.
          </p>
        </div>

        {/* Grid 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {impactCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#08282d]/80 border border-[#e6ff2a]/10 p-6 rounded-xl flex flex-col items-center text-center gap-3 transition-all duration-300 hover:border-[#e6ff2a]/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#e6ff2a]/5 group"
            >
              <div className="p-3 bg-[#e6ff2a]/10 rounded-xl group-hover:bg-[#e6ff2a]/20 transition-colors">
                {card.icon}
              </div>
              <div className="font-['Barlow_Condensed'] font-black text-4xl sm:text-5xl text-[#e6ff2a] tracking-tight">
                {card.num}
              </div>
              <div className="font-['Barlow_Condensed'] font-bold text-sm tracking-widest uppercase text-[#f7f6f1]">
                {card.label}
              </div>
              <p className="text-xs text-[#898a8e] leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Highlight Banner Note */}
        <div className="bg-[#e6ff2a]/5 border border-[#e6ff2a]/20 rounded-xl p-5 text-center flex flex-col sm:flex-row items-center justify-center gap-3">
          <AlertCircle className="w-6 h-6 text-[#e6ff2a] shrink-0" />
          <p className="text-sm sm:text-base text-[#898a8e] leading-relaxed">
            La tecnología de drones permite aplicar en el <strong className="text-[#e6ff2a]">momento óptimo</strong> incluso con suelo húmedo o anegado, <strong className="text-[#f7f6f1]">eliminando la pérdida por pisoteo de hasta un 5% del rinde</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}
