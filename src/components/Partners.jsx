import React from 'react';
import innovarImg from '../assets/innovar_emprender.jpg';
import laSirenaImg from '../assets/la_sirena.png';
import agroAcopioImg from '../assets/agroacopio.jpg';
import agroSupertinoImg from '../assets/agro_supertino.jpg';

export default function Partners() {
  const partners = [
    { name: 'Agencia Córdoba Innovar y Emprender', img: innovarImg },
    { name: 'La Sirena', img: laSirenaImg },
    { name: 'Agro Acopio', img: agroAcopioImg },
    { name: 'Agro Supertino', img: agroSupertinoImg },
  ];

  return (
    <section id="aliados" className="bg-[#0a3038] py-20 px-[5%] border-t border-[#e6ff2a]/10 text-center">
      <div className="max-w-6xl mx-auto">
        <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2">
          ECOSISTEMA Y ALIANZAS STRATEGICAS
        </div>
        <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-5xl uppercase tracking-tight mb-3">
          NOS <span className="text-[#e6ff2a]">ACOMPAÑAN</span>
        </h2>
        <p className="text-[#898a8e] max-w-xl mx-auto text-base mb-12">
          Empresas e instituciones líderes que confían y trabajan junto a Kairoo AgTech.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-10">
          {partners.map((p, idx) => (
            <div
              key={idx}
              className="bg-white p-4 sm:p-6 rounded-2xl border border-white/10 hover:border-[#e6ff2a]/40 shadow-lg transition-all duration-300 hover:-translate-y-1 w-44 sm:w-56 h-28 flex items-center justify-center group"
            >
              <img
                src={p.img}
                alt={p.name}
                className="max-h-16 w-auto max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
