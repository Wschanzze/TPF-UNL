import React from 'react';
import { Plane, Cpu, MapPin, Layers, CheckCircle2 } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      num: '01',
      icon: <Plane className="w-6 h-6 text-[#08282d]" />,
      title: 'Vuelo de Dron Multitemporal',
      desc: 'Captura de imágenes aéreas en 2 fechas distintas para evaluar la tasa de crecimiento y dinámica de avance del rebrote.',
    },
    {
      num: '02',
      icon: <Layers className="w-6 h-6 text-[#08282d]" />,
      title: 'Procesamiento Fotogramétrico',
      desc: 'Generación de ortomosaicos georreferenciados de alta resolución espacial mediante Pix4D / WebODM.',
    },
    {
      num: '03',
      icon: <Cpu className="w-6 h-6 text-[#08282d]" />,
      title: 'Detección con IA (YOLO)',
      desc: 'Entrenamiento e inferencia con modelos de visión artificial para clasificar e identificar parches de Vachellia caven.',
    },
    {
      num: '04',
      icon: <MapPin className="w-6 h-6 text-[#08282d]" />,
      title: 'Cruce Espacial OTBN',
      desc: 'Superposición con la cartografía oficial del Ordenamiento Territorial de Bosque Nativo (Geopandas / QGIS).',
    },
    {
      num: '05',
      icon: <CheckCircle2 className="w-6 h-6 text-[#08282d]" />,
      title: 'Mapa de Manejo Legal',
      desc: 'Zonificación prescrita para intervención focalizada sin riesgo de infracción ambiental a la Ley de Bosques.',
    },
  ];

  return (
    <section id="metodologia" className="bg-[#0a3038] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2">
            PIPELINE METODOLÓGICO & IA
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            LA SOLUCIÓN / <span className="text-[#e6ff2a]">CÓMO FUNCIONA</span>
          </h2>
          <p className="text-[#898a8e] max-w-2xl mx-auto mt-2 text-base">
            Integración de teledetección de precisión, modelos Deep Learning y procesamiento espacial GIS.
          </p>
        </div>

        {/* 5 Steps Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-[#08282d] border border-white/10 p-6 rounded-xl text-center group hover:border-[#e6ff2a]/40 transition-all duration-300 flex flex-col items-center justify-between"
            >
              <div>
                <div className="w-12 h-12 bg-[#e6ff2a] text-[#08282d] rounded-full font-['Barlow_Condensed'] font-black text-lg flex items-center justify-center mb-4 shadow-lg shadow-[#e6ff2a]/20 group-hover:scale-110 transition-transform">
                  {step.num}
                </div>
                <h3 className="font-['Barlow_Condensed'] font-extrabold text-lg uppercase mb-2 text-[#f7f6f1] group-hover:text-[#e6ff2a] transition-colors leading-tight">
                  {step.title}
                </h3>
                <p className="text-xs text-[#898a8e] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
