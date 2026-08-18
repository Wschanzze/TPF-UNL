import React, { useState, useEffect } from 'react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import campo1 from '../assets/campo1.jpg';
import campo2 from '../assets/campo2.jpg';
import campo3 from '../assets/campo3.jpg';
import campo4 from '../assets/campo4.jpg';
import campo5 from '../assets/campo5.jpg';
import campo6 from '../assets/campo6.jpg';
import campo7 from '../assets/campo7.jpg';
import campo8 from '../assets/campo8.jpg';
import campo9 from '../assets/campo9.jpg';

export default function Gallery() {
  const images = [
    { src: campo1, caption: 'Operación de pulverización con dron en maíz' },
    { src: campo2, caption: 'Mapeo y diagnóstico de canopia en soja' },
    { src: campo3, caption: 'Equipo Kairoo preparando insumos a campo' },
    { src: campo4, caption: 'Vuelo de precisión centimétrica en lote extensivo' },
    { src: campo5, caption: 'Recorrida y calibración de boquillas atomizadoras' },
    { src: campo6, caption: 'Vista aérea de lote tratado sin pisoteo' },
    { src: campo7, caption: 'Control de malezas en presiembra' },
    { src: campo8, caption: 'Operaciones en atardecer en zona núcleo' },
    { src: campo9, caption: 'Trazabilidad y datos integrados post-vuelo' },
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
            EN EL CAMPO
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            KAIROO <span className="text-[#e6ff2a]">EN ACCIÓN</span>
          </h2>
          <p className="text-[#898a8e] max-w-xl mx-auto mt-2 text-base">
            Imágenes reales de nuestras operaciones de precisión en lotes de Córdoba y zona núcleo.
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
                Foto {currentIndex + 1} de {images.length}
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
