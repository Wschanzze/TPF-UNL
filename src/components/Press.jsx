import React, { useState } from 'react';
import { Newspaper, ExternalLink, Play, Radio, Filter } from 'lucide-react';
import laVozLogo from '../assets/lavoz.png';

export default function Press() {
  const [filter, setFilter] = useState('all');

  const pressItems = [
    {
      id: 1,
      type: 'nota',
      outlet: 'Innovar y Emprender CBA',
      date: '2 abr 2026',
      title: 'Mentorías del Triple F: acompañamiento estratégico para startups cordobesas',
      desc: 'Kairoo como parte del programa de coinversión Triple F del Gobierno de Córdoba, repensando estrategias y avanzando con mayor claridad.',
      link: 'https://innovaryemprendercba.com.ar/mentorias-del-triple-f-acompanamiento-estrategico-para-startups-cordobesas/',
      sourceName: 'Agencia Córdoba Innovar y Emprender',
    },
    {
      id: 2,
      type: 'radio',
      outlet: 'Radio Villa María',
      date: '13 mar 2026',
      title: 'Martín Comba: "Cada hectárea es un aprendizaje y una trazabilidad de datos"',
      desc: 'Entrevista al director agronómico de Kairoo sobre precisión, trazabilidad y el futuro de la aplicación con drones en el campo argentino.',
      link: 'https://radiovillamaria.com.ar/nota/186316/martin-comba-cada-hectarea-es-un-aprendizaje-y-una-trazabilidad-de-datos',
      sourceName: 'LV28 · AM 930',
    },
    {
      id: 3,
      type: 'nota',
      outlet: 'Ruta 9 Noticias',
      date: '20 feb 2026',
      title: 'De Pozo del Molle al campo argentino: la agtech que usa drones para revolucionar la agricultura',
      desc: 'El camino de Kairoo desde el interior cordobés hasta convertirse en referente de la agricultura de precisión con drones.',
      link: 'https://ruta9noticias.com/2026/02/20/de-pozo-del-molle-al-campo-argentino-la-agtech-que-usa-drones-para-revolucionar-la-agricultura/',
      sourceName: 'Ruta 9 Noticias',
    },
    {
      id: 4,
      type: 'destacado',
      outlet: 'La Voz del Interior',
      outletLogo: laVozLogo,
      date: '16 feb 2026',
      title: 'La agtech cordobesa que usa drones para hacer más eficiente la agricultura',
      desc: 'Nacida en Pozo del Molle, apuesta a optimizar los costos de las aplicaciones agrícolas y garantizar trazabilidad digital.',
      link: 'https://www.lavoz.com.ar/negocios/la-agtech-cordobesa-que-usa-drones-para-hacer-mas-eficiente-la-agricultura/',
      sourceName: 'Pablo Moragues · La Voz del Interior',
      featured: true,
    },
    {
      id: 5,
      type: 'nota',
      outlet: 'Next from Argentina · Cancillería',
      date: '16 ene 2026',
      title: 'Kairoo ingresa al Portfolio oficial Next from Argentina',
      desc: 'Desde el interior productivo al reconocimiento nacional: Kairoo forma parte del portfolio de empresas tecnológicas argentinas de Cancillería.',
      link: 'https://cancilleria.gob.ar/es/nuevas-tecnologias/next-from-argentina/kairoo',
      sourceName: 'Ministerio de Relaciones Exteriores',
    },
    {
      id: 6,
      type: 'radio',
      outlet: 'FM Fénix 100.3',
      date: '9 oct 2025',
      title: 'Café de Ideas — FM Fénix 100.3',
      desc: 'Kairoo en la radio alternativa de la zona norte del Gran Buenos Aires, compartiendo la visión de la agrointeligencia con drones.',
      link: 'https://www.youtube.com/live/GHCbVJxnGes',
      sourceName: 'FM Fénix 100.3 · Martínez',
    },
    {
      id: 7,
      type: 'video',
      outlet: 'Agrofy News',
      date: '7 oct 2025',
      title: 'La Posta en vivo: ¿Y la soja? Espacio y agro — BPAs para la agricultura',
      desc: 'Kairoo presente en el programa de Agrofy News, hablando sobre buenas prácticas agrícolas y el rol de los drones en la agricultura moderna.',
      link: 'https://www.youtube.com/live/4iq9fgCx3PM',
      sourceName: 'Agrofy News · YouTube',
    },
  ];

  const filteredItems = pressItems.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'notas') return item.type === 'nota' || item.type === 'destacado';
    if (filter === 'multimedia') return item.type === 'radio' || item.type === 'video';
    return true;
  });

  return (
    <section id="prensa" className="bg-[#0a3038] py-24 px-[5%] border-t border-[#e6ff2a]/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-[#e6ff2a]" />
              NOS HABLAN
            </div>
            <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
              EN LA <span className="text-[#e6ff2a]">PRENSA</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-[#08282d] p-1.5 rounded-xl border border-white/10 w-fit">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-['Barlow_Condensed'] font-bold uppercase transition-all ${
                filter === 'all'
                  ? 'bg-[#e6ff2a] text-[#08282d]'
                  : 'text-[#898a8e] hover:text-[#f7f6f1]'
              }`}
            >
              Todos ({pressItems.length})
            </button>
            <button
              onClick={() => setFilter('notas')}
              className={`px-4 py-1.5 rounded-lg text-xs font-['Barlow_Condensed'] font-bold uppercase transition-all ${
                filter === 'notas'
                  ? 'bg-[#e6ff2a] text-[#08282d]'
                  : 'text-[#898a8e] hover:text-[#f7f6f1]'
              }`}
            >
              Artículos
            </button>
            <button
              onClick={() => setFilter('multimedia')}
              className={`px-4 py-1.5 rounded-lg text-xs font-['Barlow_Condensed'] font-bold uppercase transition-all ${
                filter === 'multimedia'
                  ? 'bg-[#e6ff2a] text-[#08282d]'
                  : 'text-[#898a8e] hover:text-[#f7f6f1]'
              }`}
            >
              Radio & Video
            </button>
          </div>
        </div>

        {/* Press Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className={`bg-[#0d3a41] border rounded-xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                item.featured
                  ? 'border-[#e6ff2a]/40 bg-[#0d3a41]/90 shadow-lg shadow-[#e6ff2a]/5'
                  : 'border-white/10 hover:border-[#e6ff2a]/30'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-3">
                  {item.outletLogo ? (
                    <img src={item.outletLogo} alt={item.outlet} className="h-5 w-auto object-contain" />
                  ) : (
                    <span className="font-['Barlow_Condensed'] font-extrabold text-sm uppercase tracking-wider text-[#e6ff2a]">
                      {item.outlet}
                    </span>
                  )}
                  <span className="text-xs text-[#898a8e] font-mono flex items-center gap-1">
                    {item.type === 'video' && <Play className="w-3 h-3 text-[#e6ff2a]" />}
                    {item.type === 'radio' && <Radio className="w-3 h-3 text-[#e6ff2a]" />}
                    {item.date}
                  </span>
                </div>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Barlow_Condensed'] font-extrabold text-xl leading-snug uppercase text-[#f7f6f1] hover:text-[#e6ff2a] transition-colors block mb-3"
                >
                  {item.title}
                </a>

                <p className="text-sm text-[#898a8e] leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-[#898a8e] font-medium">{item.sourceName}</span>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Barlow_Condensed'] font-bold text-sm tracking-wider uppercase text-[#e6ff2a] hover:text-white flex items-center gap-1 group"
                >
                  <span>Leer Nota</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
