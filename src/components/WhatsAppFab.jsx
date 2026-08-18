import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/5493536563684?text=Hola%20buen%20dia%2C%20quisiera%20pedir%20presupuesto%20y%20mas%20informaci%C3%B3n.%20Gracias"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-2xl animate-wa-pulse hover:scale-110 transition-transform duration-300 group"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-7 h-7 fill-white stroke-none" />

      {/* Tooltip Hover */}
      <span className="absolute right-16 bg-[#08282d] text-[#f7f6f1] border border-[#e6ff2a]/30 font-['Barlow_Condensed'] font-bold text-xs uppercase px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none shadow-xl">
        ¡Cotizá tu lote por WhatsApp!
      </span>
    </a>
  );
}
