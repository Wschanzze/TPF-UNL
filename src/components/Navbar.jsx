import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck, Github, ArrowRight, TreePine } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'El Problema', href: '#problema' },
    { name: 'Metodología & IA', href: '#metodologia' },
    { name: 'Simulador OTBN', href: '#simulador' },
    { name: 'Tecnologías', href: '#tecnologias' },
    { name: 'Marco Legal', href: '#marco-legal' },
    { name: 'Región', href: '#region' },
    { name: 'Equipo UNL', href: '#equipo' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-[5%] py-3.5 flex items-center justify-between border-b ${
          scrolled
            ? 'bg-[#08282d]/95 backdrop-blur-md border-[#e6ff2a]/15 shadow-xl shadow-black/40'
            : 'bg-[#08282d]/80 backdrop-blur-sm border-[#e6ff2a]/10'
        }`}
      >
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="p-2 bg-[#e6ff2a]/10 rounded-xl border border-[#e6ff2a]/30 group-hover:bg-[#e6ff2a] transition-colors">
            <TreePine className="w-5 h-5 text-[#e6ff2a] group-hover:text-[#08282d] transition-colors" />
          </div>
          <div>
            <div className="font-['Barlow_Condensed'] font-black text-xl uppercase tracking-wider text-[#f7f6f1] group-hover:text-[#e6ff2a] transition-colors leading-none">
              TFC UNL <span className="text-[#e6ff2a]">AGTECH</span>
            </div>
            <div className="text-[10px] text-[#898a8e] uppercase font-mono tracking-widest mt-0.5">
              Teledetección & IA · Espinal Entrerriano
            </div>
          </div>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-5 list-none">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="font-['Barlow_Condensed'] font-semibold text-sm xl:text-base tracking-[1.5px] uppercase text-[#898a8e] hover:text-[#e6ff2a] transition-colors duration-200"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* GitHub Repository CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/Wschanzze/TPF-UNL"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-sm xl:text-base tracking-[1.5px] uppercase px-4 py-2 rounded transition-all duration-200 hover:bg-[#f7f6f1] hover:-translate-y-0.5 shadow-md shadow-[#e6ff2a]/10 flex items-center gap-2"
          >
            <Github className="w-4 h-4" />
            <span>Ver Repositorio</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#f7f6f1] hover:text-[#e6ff2a] focus:outline-none"
          aria-label="Menú de navegación"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-[60px] z-40 bg-[#0d3a41] border-b border-[#e6ff2a]/20 p-6 flex flex-col gap-4 shadow-2xl lg:hidden animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-['Barlow_Condensed'] font-bold text-lg tracking-[1.5px] uppercase text-[#f7f6f1] hover:text-[#e6ff2a] py-1 border-b border-white/5 flex items-center justify-between"
            >
              <span>{link.name}</span>
              <ArrowRight className="w-4 h-4 text-[#e6ff2a]" />
            </a>
          ))}
          <a
            href="https://github.com/Wschanzze/TPF-UNL"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-center text-base tracking-[1.5px] uppercase py-3 rounded flex items-center justify-center gap-2"
          >
            <Github className="w-5 h-5" />
            GitHub Repositorio TPF UNL
          </a>
        </div>
      )}
    </>
  );
}
