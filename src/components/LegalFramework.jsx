import React from 'react';
import { ShieldCheck, Scale, AlertOctagon, CheckCircle2, FileText } from 'lucide-react';

export default function LegalFramework() {
  const categories = [
    {
      color: 'Roja',
      cat: 'Categoría I',
      badge: 'bg-red-500/20 text-red-400 border-red-500/40',
      border: 'border-red-500/30',
      title: 'Muy Alto Valor de Conservación',
      status: 'PROHIBIDA LA INTERVENCIÓN',
      desc: 'Sectores que por sus valores biológicos deben mantenerse como bosque nativo a perpetuidad. No se permite desmonte ni raleo de masa boscosa.',
      impact: 'En el proyecto, cualquier rebrote detectado en zona roja queda excluido automáticamente de los mapas de prescripción técnica.',
    },
    {
      color: 'Amarilla',
      cat: 'Categoría II',
      badge: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
      border: 'border-yellow-500/30',
      title: 'Mediano Valor de Conservación',
      status: 'MANEJO SUSTENTABLE AUTORIZABLE',
      desc: 'Sectores que pueden ser sometidos a aprovechamiento sostenible, raleo selectivo de leñosas invasoras y planes de manejo silvopastoril.',
      impact: 'El algoritmo identifica parches de aromito sobre los cuales se puede solicitar plan de raleo autorizado ante la autoridad de aplicación.',
    },
    {
      color: 'Verde',
      cat: 'Categoría III',
      badge: 'bg-green-500/20 text-green-400 border-green-500/40',
      border: 'border-green-500/30',
      title: 'Bajo Valor de Conservación',
      status: 'TRANSFORMACIÓN HABILITADA',
      desc: 'Sectores que pueden transformarse parcialmente o en su totalidad para uso productivo agrícola-ganadero, previo cumplimiento de normas.',
      impact: 'Áreas habilitadas para control mecánico y químico focalizado, maximizando la recuperación del tapiz herbáceo sin trabas legales.',
    },
  ];

  return (
    <section id="marco-legal" className="bg-[#0a3038] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center justify-center gap-2">
            <Scale className="w-4 h-4 text-[#e6ff2a]" />
            CUMPLIMIENTO NORMATIVO AMBIENTAL
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            MARCO LEGAL <span className="text-[#e6ff2a]">Y LEY DE BOSQUES</span>
          </h2>
          <p className="text-[#898a8e] max-w-2xl mx-auto mt-2 text-base leading-relaxed">
            Ley Nacional N° 26.331 y Ley Provincial de Entre Ríos N° 10.284 (Ordenamiento Territorial de Bosques Nativos - OTBN).
          </p>
        </div>

        {/* 3 Categories Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {categories.map((c, idx) => (
            <div
              key={idx}
              className={`bg-[#08282d] border ${c.border} p-8 rounded-xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 shadow-xl`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-['Barlow_Condensed'] font-bold uppercase border ${c.badge}`}>
                    {c.cat} — ZONA {c.color.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase mb-2 text-[#f7f6f1]">
                  {c.title}
                </h3>
                <div className="font-['Barlow_Condensed'] font-bold text-xs uppercase tracking-wider text-[#e6ff2a] mb-4">
                  {c.status}
                </div>

                <p className="text-sm text-[#898a8e] leading-relaxed mb-6">
                  {c.desc}
                </p>

                <div className="bg-[#0d3a41] p-4 rounded-lg border border-white/5">
                  <div className="text-xs font-['Barlow_Condensed'] font-bold text-[#e6ff2a] uppercase tracking-wider mb-1">
                    Capa de Decisión en el Sistema:
                  </div>
                  <p className="text-xs text-[#f7f6f1]/80 leading-relaxed">
                    {c.impact}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
