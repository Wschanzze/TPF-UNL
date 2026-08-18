import React from 'react';
import { Plane, Cpu, Code2, Globe, Database, MonitorPlay } from 'lucide-react';

export default function TechStack() {
  const stack = [
    {
      icon: <Plane className="w-7 h-7 text-[#e6ff2a]" />,
      title: 'Dron + Sensor RGB/Multiespectral',
      category: 'Captura de Datos',
      desc: 'Relevamiento aéreo multitemporal de alta resolución espacial (GSD centimétrico) para captura de la estructura del monte nativo.',
    },
    {
      icon: <Cpu className="w-7 h-7 text-[#e6ff2a]" />,
      title: 'Pix4D / WebODM',
      category: 'Procesamiento Fotogramétrico',
      desc: 'Generación de nubes de puntos 3D, modelos digitales de superficie (DSM) y ortomosaicos georreferenciados.',
    },
    {
      icon: <Code2 className="w-7 h-7 text-[#e6ff2a]" />,
      title: 'Python (YOLO, OpenCV, Scikit-learn)',
      category: 'Inteligencia Artificial & Visión',
      desc: 'Entrenamiento de modelos Deep Learning para la detección de objetos y clasificación automatizada del aromito (*Vachellia caven*).',
    },
    {
      icon: <Database className="w-7 h-7 text-[#e6ff2a]" />,
      title: 'Geopandas & QGIS',
      category: 'Análisis Espacial GIS',
      desc: 'Cruce espacial vectorial entre las coberturas identificadas por IA y la cartografía oficial del OTBN de Entre Ríos.',
    },
    {
      icon: <MonitorPlay className="w-7 h-7 text-[#e6ff2a]" />,
      title: 'Streamlit Dashboard',
      category: 'Visualización & Toma de Decisiones',
      desc: 'Interfaz interactiva en web para explorar mapas de manejo, estadísticas por potrero y reportes técnicos de factibilidad.',
    },
  ];

  return (
    <section id="tecnologias" className="bg-[#08282d] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2">
            STACK TECNOLÓGICO UTILIZADO
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            TECNOLOGÍAS <span className="text-[#e6ff2a]">DE VANGUARDIA</span>
          </h2>
          <p className="text-[#898a8e] max-w-xl mx-auto mt-2 text-base">
            Herramientas open-source y comerciales integradas en un pipeline automatizado de teledetección e IA.
          </p>
        </div>

        {/* Grid of technologies */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stack.map((tech, idx) => (
            <div
              key={idx}
              className="bg-[#0d3a41] border border-white/10 p-7 rounded-xl hover:border-[#e6ff2a]/40 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-[#08282d] rounded-xl border border-white/10">
                    {tech.icon}
                  </div>
                  <span className="font-['Martian_Mono'] text-[10px] uppercase text-[#e6ff2a] bg-[#e6ff2a]/10 px-2.5 py-1 rounded-full border border-[#e6ff2a]/20">
                    {tech.category}
                  </span>
                </div>

                <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase mb-3 text-[#f7f6f1]">
                  {tech.title}
                </h3>
                <p className="text-sm text-[#898a8e] leading-relaxed">
                  {tech.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
