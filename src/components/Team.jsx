import React from 'react';
import { GraduationCap, BookOpen, Award, Users, Github, Calendar } from 'lucide-react';
import augustoImg from '../assets/augusto.png';
import martinImg from '../assets/martin.png';
import jeremiasImg from '../assets/jeremias.png';

export default function Team() {
  const academicInfo = {
    university: 'Universidad Nacional del Litoral (UNL)',
    degree: 'Licenciatura en Administración Agraria',
    projectType: 'Trabajo Final de Carrera (TFC)',
    date: '2026',
    repo: 'https://github.com/Wschanzze/TPF-UNL',
  };

  const members = [
    {
      name: 'Grupo de Investigación & Desarrollo TFC',
      role: 'Licenciatura en Administración Agraria',
      bio: 'Desarrollo de la metodología de teledetección multitemporal, procesamiento IA con YOLO y análisis espacial GIS con Geopandas.',
      img: augustoImg,
    },
    {
      name: 'Cátedra & Dirección Académica',
      role: 'Supervisión de TFC - UNL',
      bio: 'Evaluación y seguimiento metodológico en administración agraria, normativa ambiental y manejo ganadero del Espinal.',
      img: martinImg,
    },
  ];

  return (
    <section id="equipo" className="bg-[#0d3a41] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center justify-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#e6ff2a]" />
            MARCO ACADÉMICO UNL
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            EQUIPO & <span className="text-[#e6ff2a]">CÁTEDRA UNL</span>
          </h2>
          <p className="text-[#898a8e] max-w-xl mx-auto mt-2 text-base">
            Trabajo Final de Carrera (TFC) — Licenciatura en Administración Agraria.
          </p>
        </div>

        {/* Academic Details Header Card */}
        <div className="bg-[#08282d] border border-[#e6ff2a]/20 p-8 rounded-2xl mb-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="p-3 bg-[#0d3a41] rounded-xl text-[#e6ff2a] border border-[#e6ff2a]/20">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase text-[#898a8e] font-semibold">Universidad</div>
                <div className="font-['Barlow_Condensed'] font-bold text-lg text-[#f7f6f1]">
                  {academicInfo.university}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="p-3 bg-[#0d3a41] rounded-xl text-[#e6ff2a] border border-[#e6ff2a]/20">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase text-[#898a8e] font-semibold">Carrera</div>
                <div className="font-['Barlow_Condensed'] font-bold text-lg text-[#f7f6f1]">
                  {academicInfo.degree}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="p-3 bg-[#0d3a41] rounded-xl text-[#e6ff2a] border border-[#e6ff2a]/20">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase text-[#898a8e] font-semibold">Modalidad</div>
                <div className="font-['Barlow_Condensed'] font-bold text-lg text-[#f7f6f1]">
                  {academicInfo.projectType}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-center md:justify-start">
              <div className="p-3 bg-[#0d3a41] rounded-xl text-[#e6ff2a] border border-[#e6ff2a]/20">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs uppercase text-[#898a8e] font-semibold">Repositorio GitHub</div>
                <a
                  href={academicInfo.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-['Barlow_Condensed'] font-bold text-base text-[#e6ff2a] hover:underline"
                >
                  Wschanzze/TPF-UNL
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Team cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {members.map((m, idx) => (
            <div
              key={idx}
              className="bg-[#08282d] border border-white/10 p-8 rounded-xl flex flex-col justify-between hover:border-[#e6ff2a]/40 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#e6ff2a]/30 bg-black">
                    <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase text-[#f7f6f1]">
                      {m.name}
                    </h3>
                    <div className="font-['Barlow_Condensed'] font-bold text-xs uppercase tracking-widest text-[#e6ff2a]">
                      {m.role}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-[#898a8e] leading-relaxed">
                  {m.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
