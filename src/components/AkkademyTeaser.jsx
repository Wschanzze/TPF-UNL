import React from 'react';
import { GraduationCap, ArrowRight, MessageSquare, Calendar, MapPin, Award, Users, CheckCircle } from 'lucide-react';
import akkademyLogo from '../assets/akkademy_horizontal.svg';

export default function AkkademyTeaser() {
  const chips = [
    { icon: <Calendar className="w-3.5 h-3.5 text-[#2fd4ce]" />, text: '28 y 29 de agosto' },
    { icon: <MapPin className="w-3.5 h-3.5 text-[#2fd4ce]" />, text: 'Pergamino' },
    { icon: <Award className="w-3.5 h-3.5 text-[#2fd4ce]" />, text: 'Certifica UNNOBA' },
    { icon: <Users className="w-3.5 h-3.5 text-[#2fd4ce]" />, text: 'Cupo limitado 20' },
  ];

  return (
    <section id="akkademy" className="bg-[#08282d] text-[#f7f6f1] relative overflow-hidden py-24 px-[5%] border-t border-[#2fd4ce]/20">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-cyan-grid pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-radial from-[#2fd4ce]/15 via-transparent to-transparent pointer-events-none rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Header Badge */}
        <div className="inline-flex items-center justify-center gap-3 mb-6">
          <span className="font-['Schibsted_Grotesk'] font-bold text-xs tracking-widest text-[#08282d] bg-[#2fd4ce] px-3 py-1 rounded-full uppercase">
            NUEVO PROGRAMA
          </span>
          <img src={akkademyLogo} alt="AKKADEMY" className="h-6 w-auto" />
        </div>

        {/* Main Title */}
        <h2 className="font-['Unbounded'] font-semibold text-3xl sm:text-5xl leading-tight mb-4 text-[#f7f6f1]">
          Formate como <span className="text-[#2fd4ce]">piloto de dron aplicador</span>
        </h2>

        {/* Subtitle */}
        <p className="font-['Onest'] text-base sm:text-lg text-[#b2c8cc] max-w-2xl mx-auto mb-8 leading-relaxed">
          Dos días intensivos con teoría avanzada y vuelo real a campo, certificación oficial de la UNNOBA. La academia de entrenamiento de Kairoo.
        </p>

        {/* Chips Grid */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {chips.map((chip, idx) => (
            <div
              key={idx}
              className="font-['Martian_Mono'] text-xs text-[#f7f6f1] border border-white/20 bg-[#0d3a41]/60 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2"
            >
              {chip.icon}
              <span>{chip.text}</span>
            </div>
          ))}
        </div>

        {/* Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-10">
          <div className="bg-[#0f3940] border border-[#2fd4ce]/30 rounded-xl p-5 text-left">
            <span className="block font-['Schibsted_Grotesk'] text-xs font-semibold tracking-widest uppercase text-[#2fd4ce] mb-1">
              Financiación Exclusiva
            </span>
            <b className="font-['Onest'] font-bold text-lg text-[#f7f6f1]">
              En cuotas sin interés
            </b>
          </div>

          <div className="bg-[#0f3940] border border-[#2fd4ce]/30 rounded-xl p-5 text-left">
            <span className="block font-['Schibsted_Grotesk'] text-xs font-semibold tracking-widest uppercase text-[#2fd4ce] mb-1">
              Programa de Becas
            </span>
            <b className="font-['Onest'] font-bold text-lg text-[#f7f6f1]">
              1 beca del 50% disponible
            </b>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://www.kairooagtech.com/akkademy.html"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2fd4ce] text-[#08282d] font-['Schibsted_Grotesk'] font-bold text-base px-8 py-3.5 rounded-xl hover:bg-[#d6f7f5] hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2 shadow-lg shadow-[#2fd4ce]/20"
          >
            <span>Ver Programa del Curso</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="https://wa.me/5493536563684?text=Hola%2C%20quiero%20info%20del%20curso%20de%20piloto%20de%20dron%20aplicador"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/30 text-[#f7f6f1] font-['Schibsted_Grotesk'] font-bold text-base px-8 py-3.5 rounded-xl hover:border-[#2fd4ce] hover:text-[#2fd4ce] transition-all duration-200 flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-[#2fd4ce]" />
            <span>Consultar por WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
