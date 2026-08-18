import React from 'react';
import { Github, GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#08282d] border-t border-white/10 py-10 px-[5%]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img src="/assets/logo.png" alt="Kairoo AgTech / TFC UNL" className="h-8 w-auto mb-2" />
          <div className="text-xs uppercase tracking-[2px] text-[#898a8e] font-['Barlow_Condensed'] font-semibold">
            TFC Licenciatura en Administración Agraria · UNL
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Wschanzze/TPF-UNL"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#898a8e] hover:text-[#e6ff2a] transition-colors p-2 bg-[#0d3a41] rounded-lg border border-white/5"
              aria-label="GitHub Repository"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          <div className="text-xs text-[#898a8e]">
            © {new Date().getFullYear()} TFC UNL. Detección de leñosas e Inteligencia Artificial en el Espinal.
          </div>
        </div>
      </div>
    </footer>
  );
}
