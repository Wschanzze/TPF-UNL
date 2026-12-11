'use client';

import React, { useState, useEffect } from 'react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X, Film } from 'lucide-react';

export default function Gallery() {
  const images = [
    {
      src: '/images/drone-aplicacion-atardecer.jpg',
      caption: 'Dron agrícola aplicando en ventana climática óptima al atardecer',
    },
    {
      src: '/images/ganado-espinal-pastura.jpg',
      caption: 'Ganadería de cría en pastizal bajo monte abierto de espinillo',
    },
    {
      src: '/images/campo-ganado-renovales-fig2.jpg',
      caption: 'Figura 2 (TFC) · Ganado en lote con alta densidad de renovales en Dpto. Federal',
    },
    {
      src: '/images/drone-sobre-monte.webp',
      caption: 'Control aéreo focalizado sobre canopia leñosa sin compactación de suelo',
    },
    {
      src: '/images/ganado-bosque-integrado.jpg',
      caption: 'Manejo de Bosque con Ganadería Integrada (MBGI) en sistemas silvopastoriles',
    },
    {
      src: '/images/campo-recorrida-caballo.jpg',
      caption: 'Relevamiento propio a caballo · Avance temprano de renovales en Dpto. Federal',
    },
    {
      src: '/images/campo-monte-cerrado.jpg',
      caption: 'Sector de renoval cerrado e intransitable para maquinaria terrestre',
    },
    {
      src: '/images/campo-hereford-espinillo.jpg',
      caption: 'Rodeo Hereford entre espinillos · Relevamiento de campo en Federal, Entre Ríos',
    },
    {
      src: '/images/ganado-monte-nativo.jpg',
      caption: 'Pastizal natural en monte nativo con potencial forrajero recuperable',
    },
    {
      src: '/images/campo-renoval-aromito.jpg',
      caption: 'Renoval joven de Vachellia caven invadiendo potrero ganadero',
    },
    {
      src: '/images/campo-sendero-espinillo.jpg',
      caption: 'Espinillo en floración cerrando corredores internos del lote',
    },
    {
      src: '/images/campo-avance-renovales.jpg',
      caption: 'Dispersión de renovales en potrero extensivo · Dpto. Federal',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (isLightboxOpen) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [images.length, isLightboxOpen]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <section id="galeria" className="bg-[#08282d] py-24 px-[5%] border-t border-[#e6ff2a]/10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center justify-center gap-2">
            <Camera className="w-4 h-4 text-[#e6ff2a]" />
            REGISTRO REAL DE CAMPO & DRONES
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            CAMPO Y DRONES <span className="text-[#e6ff2a]">EN ACCIÓN</span>
          </h2>
          <p className="text-[#9cb0b3] max-w-xl mx-auto mt-2 text-base">
            Fotografías reales del relevamiento propio en el departamento Federal, ganado en el Espinal y operación
            aérea con drones.
          </p>
        </div>

        {/* Main Slideshow Container */}
        <div className="relative rounded-2xl overflow-hidden border border-[#e6ff2a]/20 bg-black aspect-[16/9] shadow-2xl group">
          <img
            src={images[currentIndex].src}
            alt={images[currentIndex].caption}
            className="w-full h-full object-cover transition-all duration-700 brightness-[0.94]"
          />

          {/* Bottom Gradient overlay with caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-6 flex items-end justify-between gap-4">
            <div>
              <div className="font-['Barlow_Condensed'] font-bold text-lg sm:text-xl text-[#e6ff2a] uppercase tracking-wider">
                {images[currentIndex].caption}
              </div>
              <div className="text-xs text-[#c2d1d4] font-mono">
                Imagen {currentIndex + 1} de {images.length}
              </div>
            </div>

            <button
              onClick={() => setIsLightboxOpen(true)}
              className="p-2.5 bg-[#08282d]/80 backdrop-blur-md rounded-xl text-[#f7f6f1] hover:text-[#e6ff2a] border border-white/20 hover:border-[#e6ff2a] transition-all shrink-0"
              title="Ver a pantalla completa"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/55 text-white hover:bg-[#e6ff2a] hover:text-[#08282d] transition-all opacity-0 group-hover:opacity-100"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/55 text-white hover:bg-[#e6ff2a] hover:text-[#08282d] transition-all opacity-0 group-hover:opacity-100"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Thumbnail Selector Strip */}
        <div className="flex gap-2.5 overflow-x-auto py-4 mt-4 no-scrollbar">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`shrink-0 w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                currentIndex === idx
                  ? 'border-[#e6ff2a] scale-105 opacity-100 shadow-md shadow-[#e6ff2a]/30'
                  : 'border-transparent opacity-55 hover:opacity-100'
              }`}
            >
              <img src={img.src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Real Field Video Card */}
        <div className="mt-10 bg-[#0d3a41] border border-[#e6ff2a]/20 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-2xl">
          <div className="lg:col-span-7 bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/campo-sendero-espinillo.jpg"
              className="w-full aspect-video object-cover"
            >
              <source src="/images/aromitos.mp4" type="video/mp4" />
              Tu navegador no soporta reproducción de video HTML5.
            </video>
          </div>
          <div className="lg:col-span-5 p-6 sm:p-8">
            <div className="inline-flex items-center gap-2 text-xs font-['Martian_Mono'] uppercase text-[#e6ff2a] mb-2">
              <Film className="w-4 h-4" />
              Video de Campo · Dpto. Federal
            </div>
            <h3 className="font-['Barlow_Condensed'] font-black text-3xl uppercase text-[#f7f6f1] leading-tight mb-3">
              Renovales de <span className="text-[#e6ff2a]">Aromito</span> en Potrero Real
            </h3>
            <p className="text-sm text-[#9cb0b3] leading-relaxed">
              Registro audiovisual propio de la densidad de <em>Vachellia caven</em> sobre pastizales del norte
              entrerriano, evidenciando la necesidad de monitoreo aéreo y control focalizado.
            </p>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8">
          <div className="flex justify-between items-center z-10">
            <span className="font-['Barlow_Condensed'] font-bold text-lg text-[#e6ff2a] uppercase">
              {images[currentIndex].caption} ({currentIndex + 1}/{images.length})
            </span>
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="p-2 text-white hover:text-[#e6ff2a] rounded-full bg-white/10"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center py-4">
            <img
              src={images[currentIndex].src}
              alt={images[currentIndex].caption}
              className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
            />

            <button
              onClick={handlePrev}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/60 text-white hover:bg-[#e6ff2a] hover:text-[#08282d]"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/60 text-white hover:bg-[#e6ff2a] hover:text-[#08282d]"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
