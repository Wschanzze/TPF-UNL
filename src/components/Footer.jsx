import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#08282d] border-t border-white/10 py-10 px-[5%]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="font-['Barlow_Condensed'] font-black text-xl uppercase tracking-wider text-[#f7f6f1]">
            AERO<span className="text-[#e6ff2a]">MONTE</span>
          </div>
          <div className="text-xs uppercase tracking-[2px] text-[#9cb0b3] font-['Barlow_Condensed'] font-semibold mt-1">
            TFC · Tecnicatura en Administración de Empresas Agropecuarias · FCA UNL · 2026
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-xs text-[#9cb0b3] text-center md:text-right">
            Santiago Taha · Valentín Gottig · Joshua González
          </div>
          <a
            href="#hero"
            className="text-[#08282d] bg-[#e6ff2a] hover:bg-white transition-colors p-2 rounded-lg"
            aria-label="Volver arriba"
          >
            <ArrowUp className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
