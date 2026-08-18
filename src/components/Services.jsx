import React, { useState } from 'react';
import { ShieldAlert, Crosshair, Compass, Eye, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import srvPulverizacion from '../assets/srv_pulverizacion.png';
import srvSiembra from '../assets/srv_siembra.png';
import srvMapeo from '../assets/srv_mapeo.png';
import srvId from '../assets/srv_id.png';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'pulverizacion',
      title: 'Pulverización de Precisión',
      img: srvPulverizacion,
      icon: <Crosshair className="w-6 h-6 text-[#e6ff2a]" />,
      shortDesc: 'Gota ultracontrolada, dosificación variable y aplicación localizada en manchas.',
      details: [
        'Bajo volumen por hectárea (10 a 20 L/ha).',
        'Penetración de canopia mejorada por vórtice de hélices.',
        'Zero pisoteo y cero compactación del lote.',
        'Aplicación en terrenos húmedos o cultivos altos.',
      ],
    },
    {
      id: 'siembra',
      title: 'Siembra Aérea y Cobertura',
      img: srvSiembra,
      icon: <Compass className="w-6 h-6 text-[#e6ff2a]" />,
      shortDesc: 'Siembra sobre cultivos en pie, verdeos de invierno y zonas inaccesibles.',
      details: [
        'Distribución centrada y uniforme de semilla.',
        'Siembra intercalada en maíz o soja en pie.',
        'Implantación de cultivos de servicio sin entrar con tractor.',
        'Flexibilidad total en ventanas climáticas ajustadas.',
      ],
    },
    {
      id: 'mapeo',
      title: 'Mapeo NDVI & Multiespectral',
      img: srvMapeo,
      icon: <Eye className="w-6 h-6 text-[#e6ff2a]" />,
      shortDesc: 'Diagnóstico de la salud del cultivo, mapas de prescripción y altimetría 3D.',
      details: [
        'Índices de vegetación NDVI y NDRE en alta resolución.',
        'Detección anticipada de estrés hídrico y nutricional.',
        'Generación de mapas VRA para maquinaria agrícola.',
        'Modelos digitales de terreno y curvas de nivel.',
      ],
    },
    {
      id: 'id-malezas',
      title: 'Identificación de Malezas',
      img: srvId,
      icon: <ShieldAlert className="w-6 h-6 text-[#e6ff2a]" />,
      shortDesc: 'Detección de malezas resistentes en presiembra para pulverización dirigida.',
      details: [
        'Mapeo de parches de malezas de alta definición.',
        'Generación de archivos de corte sección por sección.',
        'Reducción drástica del volumen de herbicida utilizado.',
        'Protección de la biodiversidad y ahorro directo en insumos.',
      ],
    },
  ];

  return (
    <section id="servicios" className="bg-[#08282d] py-24 px-[5%] relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2">
              SOLUCIONES AGTECH INTEGRALES
            </div>
            <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
              NUESTROS <span className="text-[#e6ff2a]">SERVICIOS</span>
            </h2>
          </div>
          <p className="text-[#898a8e] max-w-md text-base leading-relaxed">
            Combinamos robótica aérea de última generación con conocimiento agronómico para proteger y potenciar tu producción.
          </p>
        </div>

        {/* Grid 4 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((srv) => (
            <div
              key={srv.id}
              className="bg-[#0d3a41] border border-white/10 rounded-xl overflow-hidden group hover:border-[#e6ff2a]/40 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1.5 shadow-xl"
            >
              <div>
                {/* Service Image with zoom hover effect */}
                <div className="relative h-48 overflow-hidden bg-black">
                  <img
                    src={srv.img}
                    alt={srv.title}
                    className="w-full h-full object-cover brightness-[0.85] saturate-[1.1] group-hover:scale-110 group-hover:brightness-[0.98] transition-all duration-500"
                  />
                  <div className="absolute top-3 right-3 p-2 bg-[#08282d]/80 backdrop-blur-md rounded-lg border border-[#e6ff2a]/20">
                    {srv.icon}
                  </div>
                </div>

                {/* Service Body */}
                <div className="p-6">
                  <h3 className="font-['Barlow_Condensed'] font-extrabold text-xl uppercase mb-2 text-[#f7f6f1] group-hover:text-[#e6ff2a] transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-[#898a8e] leading-relaxed mb-4">
                    {srv.shortDesc}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {srv.details.slice(0, 2).map((item, i) => (
                      <li key={i} className="text-xs text-[#f7f6f1]/80 flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#e6ff2a] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Card Footer Action */}
              <div className="px-6 pb-6 pt-0">
                <button
                  onClick={() => setSelectedService(srv)}
                  className="w-full bg-[#08282d] border border-[#e6ff2a]/20 hover:border-[#e6ff2a] hover:bg-[#e6ff2a] text-[#f7f6f1] hover:text-[#08282d] font-['Barlow_Condensed'] font-bold text-sm tracking-wider uppercase py-2.5 rounded transition-all duration-200 flex items-center justify-center gap-1.5"
                >
                  <span>Ver Detalle Técnico</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Modal Detail */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0d3a41] border border-[#e6ff2a]/30 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="relative h-56">
              <img
                src={selectedService.img}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-3 right-3 bg-black/60 text-white hover:text-[#e6ff2a] w-8 h-8 rounded-full flex items-center justify-center text-lg font-bold"
              >
                ✕
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                {selectedService.icon}
                <h3 className="font-['Barlow_Condensed'] font-black text-2xl uppercase text-[#e6ff2a]">
                  {selectedService.title}
                </h3>
              </div>
              <p className="text-sm text-[#898a8e] mb-4 leading-relaxed">
                {selectedService.shortDesc}
              </p>
              <div className="space-y-2 mb-6 bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="font-['Barlow_Condensed'] font-bold text-xs uppercase tracking-widest text-[#e6ff2a] mb-2">
                  Especificaciones del servicio
                </div>
                {selectedService.details.map((point, idx) => (
                  <div key={idx} className="text-sm text-[#f7f6f1] flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#e6ff2a] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
              <a
                href={`https://wa.me/5493536563684?text=Hola%2C%20quisiera%20consultar%20por%20el%20servicio%20de%20${encodeURIComponent(selectedService.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-base uppercase py-3 rounded text-center block hover:bg-white transition-colors"
              >
                Solicitar Cotización de {selectedService.title}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
