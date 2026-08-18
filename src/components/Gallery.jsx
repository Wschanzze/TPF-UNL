'use client';

import React, { useState, useEffect } from 'react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export default function Gallery() {
  const images = [
    { src: '/assets/campo1.jpg', caption: 'Operación de monitoreo con dron en pastizales de Entre Ríos' },
    { src: '/assets/campo2.jpg', caption: 'Diagnóstico multitemporal y densidad de aromito en canopia' },
    { src: '/assets/campo3.jpg', caption: 'Equipo técnico en relevamiento de monte nativo' },
    { src: '/assets/campo4.jpg', caption: 'Vuelo de precisión georreferenciado en potrero ganadero' },
    { src: '/assets/campo5.jpg', caption: 'Inspección de campo y calibración de sensores fotogramétricos' },
    { src: '/assets/campo6.jpg', caption: 'Vista aérea de parches de arbustivas e inserción OTBN' },
    { src: '/assets/campo7.jpg', caption: 'Identificación de renuevos de Vachellia caven en estrato arbustivo' },
    { src: '/assets/campo8.jpg', caption: 'Operación multitemporal en atardecer en el Espinal' },
    { src: '/assets/campo9.jpg', caption: 'Procesamiento de datos GIS y cruce vectorial final' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Autoplay slider
  useEffect(() => {
    if (isLightboxOpen) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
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
            REGISTRO DE CAMPO
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            TELEDETECCIÓN <span className="text-[#e6ff2a]">EN ACCIÓN</span>
          </h2>
          <p className="text-[#898a8e] max-w-xl mx-auto mt-2 text-base">
            Imágenes reales de relevamientos aéreos y procesamiento espacial en potreros del Espinal entrerriano.
          </p>
        </div>

        {/* Main Slideshow Container */}
        <div className="relative rounded-2xl overflow-hidden border border-[#e6ff2a]/20 bg-black aspect-[16/9] shadow-2xl group">
          <img
            src={images[currentIndex].src}
            alt={images[currentIndex].caption}
            className="w-full h-full object-cover transition-all duration-700 brightness-[0.92]"
          />

          {/* Bottom Gradient overlay with caption */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex items-end justify-between">
            <div>
              <div className="font-['Barlow_Condensed'] font-bold text-lg text-[#e6ff2a] uppercase tracking-wider">
                {images[currentIndex].caption}
              </div>
              <div className="text-xs text-[#898a8e] font-mono">
                Imagen {currentIndex + 1} de {images.length}
              </div>
            </div>

            <button
              onClick={() => setIsLightboxOpen(true)}
              className="p-2.5 bg-[#08282d]/80 backdrop-blur-md rounded-xl text-[#f7f6f1] hover:text-[#e6ff2a] border border-white/20 hover:border-[#e6ff2a] transition-all"
              title="Ver a pantalla completa"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-[#e6ff2a] hover:text-[#08282d] transition-all opacity-0 group-hover:opacity-100"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-black/50 text-white hover:bg-[#e6ff2a] hover:text-[#08282d] transition-all opacity-0 group-hover:opacity-100"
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
                  : 'border-transparent opacity-50 hover:opacity-100'
              }`}
            >
              <img src={img.src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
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
              alt=""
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
