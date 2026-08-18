import React from 'react';
import { Target, HeartHandshake, ShieldCheck, Zap } from 'lucide-react';

export default function Values() {
  const values = [
    {
      num: '01',
      icon: <Target className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Precisión con Propósito',
      desc: 'Drones de última generación y conocimiento agronómico profundo para lograr servicios exactos, optimizar insumos y cuidar el medio ambiente.',
    },
    {
      num: '02',
      icon: <HeartHandshake className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Confianza que Perdura',
      desc: 'Relaciones sólidas con productores e instituciones respaldadas por trazabilidad digital transparente y experiencia comprobada en el terreno.',
    },
    {
      num: '03',
      icon: <ShieldCheck className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Profesionalismo Absoluto',
      desc: 'Procesos operativos claros, rigurosos estándares de seguridad y foco en resultados cuantitativos que mejoran la rentabilidad.',
    },
    {
      num: '04',
      icon: <Zap className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Innovación Constante',
      desc: 'Investigamos e integraremos continuamente sensores y algoritmos IA para evolucionar hacia la agrointeligencia predictiva en tiempo real.',
    },
  ];

  return (
    <section id="valores" className="bg-[#08282d] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2">
            PILARES CULTURALES
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            NUESTROS <span className="text-[#e6ff2a]">VALORES</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v, idx) => (
            <div
              key={idx}
              className="bg-[#0d3a41] p-8 rounded-xl border border-white/5 hover:bg-[#0a3038] hover:border-[#e6ff2a]/30 transition-all duration-300 relative group overflow-hidden"
            >
              <div className="font-['Barlow_Condensed'] font-black text-6xl text-[#e6ff2a]/10 group-hover:text-[#e6ff2a]/20 transition-colors absolute top-2 right-4 pointer-events-none select-none">
                {v.num}
              </div>

              <div className="p-3 bg-[#08282d] w-fit rounded-lg border border-white/10 mb-4 group-hover:border-[#e6ff2a]/40 transition-colors">
                {v.icon}
              </div>

              <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase mb-3 text-[#f7f6f1] group-hover:text-[#e6ff2a] transition-colors">
                {v.title}
              </h3>
              <p className="text-sm text-[#898a8e] leading-relaxed relative z-10">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
