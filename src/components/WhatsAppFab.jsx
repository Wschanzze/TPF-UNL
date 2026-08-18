'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/5493536563684?text=Hola%20quisiera%20consultar%20sobre%20el%20proyecto%20TFC%20UNL%20de%20drones%20e%20IA"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-2xl animate-wa-pulse hover:scale-110 transition-transform duration-300 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7 fill-white stroke-none" />

      {/* Tooltip Hover */}
      <span className="absolute right-16 bg-[#08282d] text-[#f7f6f1] border border-[#e6ff2a]/30 font-['Barlow_Condensed'] font-bold text-xs uppercase px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl">
        Consultas sobre el TFC por WhatsApp
      </span>
    </a>
  );
}
