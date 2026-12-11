import React from 'react';
import { PhoneCall, MapPin, Cpu, FileCheck2, Plane, RefreshCw } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      icon: <PhoneCall className="w-5 h-5 text-[#08282d]" />,
      title: 'Contratación',
      desc: 'El productor informa ubicación, hectáreas y antecedentes. Referencia inicial sobre imagen satelital.',
    },
    {
      num: '02',
      icon: <MapPin className="w-5 h-5 text-[#08282d]" />,
      title: 'Visita y Mapeo',
      desc: 'Vuelo multiespectral con DJI Mavic 3M según pronóstico climático y recorrida a pie de verificación.',
    },
    {
      num: '03',
      icon: <Cpu className="w-5 h-5 text-[#08282d]" />,
      title: 'Análisis IA + OTBN',
      desc: 'En ~3 días hábiles: ortomosaico Pix4D, detección YOLO de renovales, cruce OTBN y validación agronómica.',
    },
    {
      num: '04',
      icon: <FileCheck2 className="w-5 h-5 text-[#08282d]" />,
      title: 'Propuesta y Receta',
      desc: 'Entrega digital (7–10 días totales) del mapa, pasto recuperable, presupuesto y receta agronómica obligatoria.',
    },
    {
      num: '05',
      icon: <Plane className="w-5 h-5 text-[#08282d]" />,
      title: 'Aplicación Focalizada',
      desc: 'Opcional: dron KING 100 aplica únicamente en los focos marcados. Gestión de envases según Ley 11.178.',
    },
    {
      num: '06',
      icon: <RefreshCw className="w-5 h-5 text-[#08282d]" />,
      title: 'Visita de Control',
      desc: 'Opcional: nuevo vuelo semanas después para comparar mapas, medir eficacia del control y detectar rebrotes.',
    },
  ];

  return (
    <section id="metodologia" className="bg-[#0a3038] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2">
            SECCIÓN 6 · PROCESO PRODUCTIVO DE AEROMONTE (FIGURA 4)
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            LA SOLUCIÓN / <span className="text-[#e6ff2a]">6 ETAPAS OPERATIVAS</span>
          </h2>
          <p className="text-[#9cb0b3] max-w-2xl mx-auto mt-2 text-base">
            Desde la contratación hasta la propuesta transcurren entre <strong className="text-[#f7f6f1]">7 y 10 días</strong>.
            El productor puede contratar solo relevamiento (USD 6/ha) o el servicio completo (USD 26/ha aplicada).
          </p>
        </div>

        {/* 6 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#08282d] border border-white/10 p-6 rounded-xl group hover:border-[#e6ff2a]/40 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-[#e6ff2a] text-[#08282d] rounded-full font-['Barlow_Condensed'] font-black text-lg flex items-center justify-center shadow-lg shadow-[#e6ff2a]/20 group-hover:scale-110 transition-transform">
                    {step.num}
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#e6ff2a]/15 border border-[#e6ff2a]/30 text-[#e6ff2a]">
                    {React.cloneElement(step.icon, { className: 'w-5 h-5 text-[#e6ff2a]' })}
                  </div>
                </div>
                <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase mb-2 text-[#f7f6f1] group-hover:text-[#e6ff2a] transition-colors leading-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-[#9cb0b3] leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
