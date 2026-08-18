import React from 'react';
import { AlertTriangle, TreePine, Scale, TrendingDown, ShieldAlert } from 'lucide-react';

export default function ProblemSection() {
  const problemPoints = [
    {
      icon: <TrendingDown className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Reducción de la Oferta Forrajera',
      desc: 'El avance no controlado del aromito (Vachellia caven) invade el estrato herbáceo del potrero, reduciendo drásticamente la masa foliar pastoreable y la carga animal admisible por hectárea.',
    },
    {
      icon: <TreePine className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Obstáculo para el Manejo Ganadero',
      desc: 'Formación de renovales densos e impenetrable matorral que dificulta el arreo del rodeo, el control sanitario y la visualización de los animales en el campo.',
    },
    {
      icon: <Scale className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Riesgo Regulatorio & Multas',
      desc: 'Intervenir el monte nativo sin un diagnóstico espacial de zonificación OTBN (Ley 10.284 Entre Ríos / Ley 26.331) puede derivar en infracciones graves, actas de desmonte y paralizaciones legales.',
    },
  ];

  return (
    <section id="problema" className="bg-[#0d3a41] py-24 px-[5%] border-y border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center justify-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#e6ff2a]" />
            DESAFÍO PRODUCTIVO & AMBIENTAL EN EL ESPINAL
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            EL PROBLEMA DEL <span className="text-[#e6ff2a]">REBROTE DE LEÑOSAS</span>
          </h2>
          <p className="text-[#898a8e] max-w-2xl mx-auto mt-2 text-base leading-relaxed">
            El avance del aromito (*Vachellia caven*) en el monte nativo del norte entrerriano plantea un doble dilema: la pérdida de productividad ganadera y la estricta regulación de la Ley de Bosques.
          </p>
        </div>

        {/* 3 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {problemPoints.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#08282d] border border-white/10 p-8 rounded-xl flex flex-col justify-between hover:border-[#e6ff2a]/40 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              <div>
                <div className="p-3 bg-[#0d3a41] w-fit rounded-xl border border-[#e6ff2a]/20 mb-6">
                  {item.icon}
                </div>
                <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase mb-3 text-[#f7f6f1]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#898a8e] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Callout box */}
        <div className="bg-[#08282d]/90 border border-[#e6ff2a]/20 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-[#e6ff2a]/10 rounded-2xl border border-[#e6ff2a]/30 shrink-0">
              <ShieldAlert className="w-8 h-8 text-[#e6ff2a]" />
            </div>
            <div>
              <h4 className="font-['Barlow_Condensed'] font-extrabold text-xl uppercase text-[#f7f6f1]">
                ¿Por qué es indispensable un diagnóstico preciso?
              </h4>
              <p className="text-sm text-[#898a8e] mt-1 max-w-2xl leading-relaxed">
                Sin herramientas de teledetección multitemporal y cruce GIS, resulta imposible diferenciar visualmente a simple vista las zonas de arbustización renoval autorizables de los parches de monte nativo protegido.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
