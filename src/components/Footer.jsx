import React from 'react';
import { Instagram, Linkedin, MessageSquare } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-[#08282d] border-t border-white/10 py-10 px-[5%]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <img src={logoImg} alt="Kairoo AgTech" className="h-8 w-auto mb-2" />
          <div className="text-xs uppercase tracking-[2px] text-[#898a8e] font-['Barlow_Condensed'] font-semibold">
            Agrointeligencia con drones
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/kairoo.agtech/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#898a8e] hover:text-[#e6ff2a] transition-colors p-2 bg-[#0d3a41] rounded-lg border border-white/5"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>

            <a
              href="https://www.linkedin.com/company/108782939/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#898a8e] hover:text-[#e6ff2a] transition-colors p-2 bg-[#0d3a41] rounded-lg border border-white/5"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>

            <a
              href="https://wa.me/5493536563684"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#898a8e] hover:text-[#e6ff2a] transition-colors p-2 bg-[#0d3a41] rounded-lg border border-white/5"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
            </a>
          </div>

          <div className="text-xs text-[#898a8e]">
            © {new Date().getFullYear()} Kairoo AgTech. Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  );
}
