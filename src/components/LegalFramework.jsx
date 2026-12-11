'use client';

import React, { useState } from 'react';
import { Scale, Gavel, AlertTriangle } from 'lucide-react';

export default function LegalFramework() {
  const [riskFilter, setRiskFilter] = useState('all');

  const categories = [
    {
      color: 'Roja',
      cat: 'Categoría I',
      badge: 'bg-red-500/20 text-red-400 border-red-500/40',
      border: 'border-red-500/30',
      title: 'Muy Alto Valor de Conservación',
      status: 'PROHIBIDA LA INTERVENCIÓN',
      desc: 'Sectores que por sus valores biológicos deben mantenerse como bosque nativo a perpetuidad. No se permite desmonte ni intervención sin permiso especial.',
      impact: 'Cualquier foco detectado en zona roja queda excluido automáticamente de los vuelos de aplicación KING 100.',
    },
    {
      color: 'Amarilla',
      cat: 'Categoría II',
      badge: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
      border: 'border-yellow-500/30',
      title: 'Mediano Valor de Conservación',
      status: 'MANEJO SUSTENTABLE AUTORIZABLE',
      desc: 'Sectores aptos para aprovechamiento sostenible, raleo selectivo de arbustivas invasoras y planes silvopastoriles autorizados.',
      impact: 'El informe entrega hectáreas exactas y ubicación para gestionar la autorización provincial y la receta agronómica.',
    },
    {
      color: 'Verde',
      cat: 'Categoría III',
      badge: 'bg-green-500/20 text-green-400 border-green-500/40',
      border: 'border-green-500/30',
      title: 'Bajo Valor de Conservación',
      status: 'TRANSFORMACIÓN HABILITADA',
      desc: 'Sectores habilitados para uso productivo ganadero o agrícola previo cumplimiento de buenas prácticas fitosanitarias.',
      impact: 'Áreas aptas para control focalizado aéreo, reduciendo herbicida y evitando compactación del suelo.',
    },
  ];

  // Exact Cuadro 14 risks
  const risks = [
    {
      name: 'Regulatorio (drones)',
      prob: 'Alta',
      impact: 'Alto',
      mit: 'Iniciar por relevamiento; aplicar solo con inscripción provincial (Ley 11.178) y producto autorizado (Res. SENASA 869/2026).',
    },
    {
      name: 'Económico',
      prob: 'Media',
      impact: 'Alto',
      mit: 'Comenzar con el equipamiento imprescindible y planificación estricta de costos.',
    },
    {
      name: 'Daños del equipo',
      prob: 'Media',
      impact: 'Alto',
      mit: 'Revisión periódica, capacitación certificada del piloto (ANAC) y seguro específico.',
    },
    {
      name: 'Legal-ambiental (OTBN)',
      prob: 'Baja',
      impact: 'Alto',
      mit: 'Aclarar por escrito que el mapa es referencial, recomendar consulta oficial y no aplicar en zonas restringidas.',
    },
    {
      name: 'Climático',
      prob: 'Alta',
      impact: 'Medio',
      mit: 'Programar vuelos según pronóstico meteorológico y dejar días de reserva.',
    },
    {
      name: 'Demanda estacional',
      prob: 'Alta',
      impact: 'Medio',
      mit: 'Ofrecer relevamiento y monitoreo recurrente fuera de la época óptima de aplicación.',
    },
    {
      name: 'Comercial (baja percepción OTBN)',
      prob: 'Alta',
      impact: 'Medio',
      mit: 'Comunicar el retorno productivo en pasto recuperado (Cuadro 4) como argumento principal.',
    },
    {
      name: 'Competencia',
      prob: 'Media',
      impact: 'Medio',
      mit: 'Diferenciarse por identificación IA (YOLO), mapa OTBN y estimación económica.',
    },
    {
      name: 'Técnico (precisión IA)',
      prob: 'Media',
      impact: 'Medio',
      mit: 'Verificación a campo a pie, revisión del ingeniero agrónomo y prueba piloto previa.',
    },
  ];

  const filteredRisks = risks.filter((r) => {
    if (riskFilter === 'alto') return r.impact === 'Alto';
    if (riskFilter === 'prob') return r.prob === 'Alta';
    return true;
  });

  return (
    <section id="marco-legal" className="bg-[#0a3038] py-24 px-[5%] border-t border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center justify-center gap-2">
            <Scale className="w-4 h-4 text-[#e6ff2a]" />
            SECCIONES 1 Y 8 · CUMPLIMIENTO NORMATIVO & RIESGOS
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            MARCO LEGAL <span className="text-[#e6ff2a]">Y MATRIZ DE RIESGOS</span>
          </h2>
          <p className="text-[#9cb0b3] max-w-2xl mx-auto mt-2 text-base leading-relaxed">
            Ley Nacional N.º 26.331, Ley Provincial de Entre Ríos N.º 10.284 (OTBN), Ley Provincial N.º 11.178 de
            fitosanitarios y Resolución SENASA 869/2026.
          </p>
        </div>

        {/* 3 OTBN Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {categories.map((c, idx) => (
            <div
              key={idx}
              className={`bg-[#08282d] border ${c.border} p-8 rounded-xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 shadow-xl`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-['Barlow_Condensed'] font-bold uppercase border ${c.badge}`}>
                    {c.cat} — ZONA {c.color.toUpperCase()}
                  </span>
                </div>

                <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase mb-2 text-[#f7f6f1]">
                  {c.title}
                </h3>
                <div className="font-['Barlow_Condensed'] font-bold text-xs uppercase tracking-wider text-[#e6ff2a] mb-4">
                  {c.status}
                </div>

                <p className="text-sm text-[#9cb0b3] leading-relaxed mb-6">{c.desc}</p>

                <div className="bg-[#0d3a41] p-4 rounded-lg border border-white/5">
                  <div className="text-xs font-['Barlow_Condensed'] font-bold text-[#e6ff2a] uppercase tracking-wider mb-1">
                    Capa de Decisión AeroMonte:
                  </div>
                  <p className="text-xs text-[#f7f6f1]/85 leading-relaxed">{c.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ley 11.178 / SENASA 869/2026 Regulatory Banner */}
        <div className="bg-[#08282d] border border-[#2fd4ce]/30 rounded-2xl p-6 mb-12 flex flex-col md:flex-row items-start md:items-center gap-5 shadow-xl">
          <div className="p-3.5 bg-[#2fd4ce]/10 rounded-xl border border-[#2fd4ce]/30 shrink-0">
            <Gavel className="w-7 h-7 text-[#2fd4ce]" />
          </div>
          <div>
            <h4 className="font-['Barlow_Condensed'] font-extrabold text-xl uppercase text-[#2fd4ce]">
              Regulación de Drones Aplicadores: Ley 11.178 · ANAC · Res. SENASA 869/2026
            </h4>
            <p className="text-sm text-[#9cb0b3] mt-1 leading-relaxed">
              La Ley 11.178 de Entre Ríos (vigente enero 2025) exige registro provincial, normas ANAC, dirección técnica
              de ingeniero agrónomo, operarios habilitados y gestión de envases. El mapa OTBN de AeroMonte es{' '}
              <strong className="text-[#f7f6f1]">referencial</strong> y no reemplaza el dictamen de la autoridad
              provincial.
            </p>
          </div>
        </div>

        {/* Cuadro 14 Interactive Risk Matrix */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 font-['Barlow_Condensed'] font-black text-2xl uppercase text-[#f7f6f1]">
              <AlertTriangle className="w-5 h-5 text-[#e6ff2a]" />
              Matriz de Riesgos del Proyecto (Cuadro 14)
            </div>
            <div className="flex gap-2 bg-[#08282d] p-1 rounded-xl border border-white/10 w-fit">
              {[
                { id: 'all', label: 'Todos (9)' },
                { id: 'alto', label: 'Impacto Alto (4)' },
                { id: 'prob', label: 'Prob. Alta (4)' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setRiskFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-['Barlow_Condensed'] font-bold uppercase transition-all ${
                    riskFilter === f.id ? 'bg-[#e6ff2a] text-[#08282d]' : 'text-[#9cb0b3] hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredRisks.map((r, i) => (
              <div key={i} className="bg-[#08282d] border border-white/10 rounded-xl p-5 hover:border-[#e6ff2a]/35 transition-colors">
                <div className="font-['Barlow_Condensed'] font-extrabold text-lg uppercase text-[#f7f6f1] mb-2">
                  {r.name}
                </div>
                <div className="flex gap-2 mb-3 text-[11px] font-mono">
                  <span
                    className={`px-2 py-0.5 rounded border ${
                      r.prob === 'Alta'
                        ? 'bg-red-500/15 text-red-300 border-red-500/30'
                        : r.prob === 'Media'
                        ? 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30'
                        : 'bg-green-500/15 text-green-300 border-green-500/30'
                    }`}
                  >
                    Prob: {r.prob}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded border ${
                      r.impact === 'Alto'
                        ? 'bg-red-500/15 text-red-300 border-red-500/30'
                        : 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30'
                    }`}
                  >
                    Imp: {r.impact}
                  </span>
                </div>
                <p className="text-xs text-[#9cb0b3] leading-relaxed">{r.mit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
