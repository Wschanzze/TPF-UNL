'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  TreePine,
  Scale,
  TrendingDown,
  ShieldAlert,
  MessageSquareQuote,
  CheckCircle2,
  XCircle,
} from 'lucide-react';

export default function ProblemSection() {
  const [activeInterview, setActiveInterview] = useState('E1');

  const problemPoints = [
    {
      icon: <TrendingDown className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Pérdida de Superficie Forrajera (>50%)',
      desc: 'En Villaguay, La Paz y Federal la cobertura arbustiva supera el 50% (Sabattini et al., 2014, 2019). El avance del espinillo (Vachellia caven) y chilcas desplaza pasturas y baja el valor capital del campo.',
    },
    {
      icon: <TreePine className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Medición "A Ojo" y Sectores Cerrados',
      desc: '3 de 3 productores entrevistados no miden hectáreas afectadas y solo limpian bordes accesibles. Los fondos del campo se cierran, impidiendo el ingreso de maquinaria y dificultando el manejo del rodeo.',
    },
    {
      icon: <Scale className="w-6 h-6 text-[#e6ff2a]" />,
      title: 'Riesgo Legal OTBN Desapercibido',
      desc: '3 de 3 entrevistados nunca consultan el OTBN (Ley 26.331 / 10.284) antes de intervenir ("nunca tuvimos problemas"). El control tradicional sin diagnóstico expone a multas, actas y compactación de suelo.',
    },
  ];

  const interviews = {
    E1: {
      title: 'E1 · Aldea San Isidro (Dpto. Federal)',
      exp: 'Sin experiencia con drones · Dispuesto a contratar mapeo y relevamiento.',
      quote:
        '“Hay sectores donde antes había pasto y hoy están ocupados por renovales... Los sectores más alejados no se limpian porque implican más tiempo y trabajo.”',
      otbn: 'No consulta el OTBN: desconoce qué se permite en cada categoría.',
    },
    E2: {
      title: 'E2 · El Cimarrón (Dpto. Federal)',
      exp: 'Conoce fumigación con drones · Condiciona contratación a rentabilidad en pasto.',
      quote:
        '“Me interesaría saber qué sectores se pueden trabajar y cuáles no, y si el costo del tratamiento se justifica por la superficie de pasto que se podría recuperar.”',
      otbn: '“No, nunca consultamos sobre el OTBN, nunca tuvimos problemas.”',
    },
    E3: {
      title: 'E3 · El Cimarrón (Dpto. Federal)',
      exp: 'Contrata drones para barbecho · Condiciona a rentabilidad e información precisa.',
      quote:
        '“Hay lugares del campo que se han cerrado y no se recorrieron más. Reconozco ‘a ojo’ la superficie... Me parecería muy útil siempre que sea rentable.”',
      otbn: 'No utilizó nunca información del OTBN antes de intervenir.',
    },
  };

  const alternatives = [
    {
      name: 'AeroMonte (Dron + IA + OTBN)',
      highlight: true,
      relev: true,
      ia: true,
      ctrl: true,
      cost: 'USD 26/ha aplicada (~$40.300) · USD 6/ha mapeo',
      note: 'Focalizado solo en focos; reduce herbicida y cruza OTBN.',
    },
    {
      name: 'Veterinaria San Martín (Comp. Directa)',
      highlight: false,
      relev: true,
      ia: false,
      ctrl: true,
      cost: 'USD 25/ha (sin fitosanitarios)',
      note: 'Mapeo NDVI/foto; sin IA de especies ni cruce OTBN.',
    },
    {
      name: 'Mosquito Terrestre',
      highlight: false,
      relev: false,
      ia: false,
      ctrl: true,
      cost: '~6 L gasoil/ha (~$14.400/ha)',
      note: 'Aplica todo el lote; no entra en montes cerrados.',
    },
    {
      name: 'Topadora / Rolado',
      highlight: false,
      relev: false,
      ia: false,
      ctrl: true,
      cost: '~600 L gasoil/ha (~$1.440.000/ha)',
      note: 'Opción más cara; compacta el suelo y alto riesgo OTBN.',
    },
    {
      name: 'Recorrida Tradicional',
      highlight: false,
      relev: true,
      ia: false,
      ctrl: false,
      cost: 'Mano de obra / tiempo',
      note: 'Estimación "a ojo"; sectores alejados quedan sin control.',
    },
  ];

  const curr = interviews[activeInterview];

  return (
    <section id="problema" className="bg-[#0d3a41] py-24 px-[5%] border-y border-[#e6ff2a]/10 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center justify-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#e6ff2a]" />
            SECCIONES 1 Y 2 · DIAGNÓSTICO Y VALIDACIÓN A CAMPO
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            EL PROBLEMA DEL <span className="text-[#e6ff2a]">REBROTE DE RENOVALES</span>
          </h2>
          <p className="text-[#9cb0b3] max-w-2xl mx-auto mt-2 text-base leading-relaxed">
            El avance del espinillo/aromito (<em>Vachellia caven</em>) en el norte de Entre Ríos plantea un doble
            dilema: pérdida progresiva de superficie forrajera y riesgo de infracciones bajo la Ley de Bosques.
          </p>
        </div>

        {/* 3 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {problemPoints.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#08282d] border border-white/10 p-8 rounded-xl flex flex-col justify-between hover:border-[#e6ff2a]/40 transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              <div>
                <div className="p-3 bg-[#0d3a41] w-fit rounded-xl border border-[#e6ff2a]/20 mb-6">
                  {item.icon}
                </div>
                <h3 className="font-['Barlow_Condensed'] font-extrabold text-2xl uppercase mb-3 text-[#f7f6f1]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#9cb0b3] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Real Figura 2 Photo + Interactive Federal Interviews (E1, E2, E3) */}
        <div className="bg-[#08282d]/95 border border-[#e6ff2a]/20 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl mb-12">
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden border border-[#e6ff2a]/25 aspect-[4/3]">
              <img
                src="/images/campo-ganado-renovales-fig2.jpg"
                alt="Ganado en lote con alta densidad de renovales en Dpto. Federal, Entre Ríos"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 bg-[#08282d]/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-[#e6ff2a]/20 text-xs">
                <strong className="text-[#e6ff2a] uppercase font-['Barlow_Condensed'] tracking-wider">
                  Figura 2 · Relevamiento propio (Dpto. Federal)
                </strong>
                <div className="text-[#c2d1d4]">Ganado en lote con alta densidad de renovales</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-['Barlow_Condensed'] font-bold text-xs tracking-[2px] uppercase text-[#2fd4ce] flex items-center gap-2">
                <MessageSquareQuote className="w-4 h-4" />
                ENTREVISTAS EN PROFUNDIDAD · DPTO. FEDERAL (SEP 2026 · CUADRO 2)
              </div>
              <div className="flex gap-2">
                {Object.keys(interviews).map((k) => (
                  <button
                    key={k}
                    onClick={() => setActiveInterview(k)}
                    className={`px-3 py-1 rounded-lg font-['Barlow_Condensed'] font-bold text-xs uppercase border transition-all ${
                      activeInterview === k
                        ? 'bg-[#e6ff2a] text-[#08282d] border-[#e6ff2a]'
                        : 'bg-[#0d3a41] text-[#9cb0b3] border-white/10 hover:border-[#e6ff2a]/40'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#0d3a41] border border-white/10 rounded-xl p-5 space-y-3">
              <div className="font-['Barlow_Condensed'] font-extrabold text-xl uppercase text-[#e6ff2a]">
                {curr.title}
              </div>
              <p className="text-sm italic text-[#f7f6f1] leading-relaxed border-l-2 border-[#e6ff2a] pl-3">
                {curr.quote}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-[#9cb0b3]">
                <div>
                  <strong className="text-[#f7f6f1] block">Perfil / Disposición:</strong>
                  {curr.exp}
                </div>
                <div>
                  <strong className="text-[#2fd4ce] block">Uso del OTBN:</strong>
                  {curr.otbn}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#0d3a41]/70 rounded-xl p-3 border border-white/5">
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a]">3 de 3</div>
                <div className="text-[11px] text-[#9cb0b3]">Estiman "a ojo" y no consultan OTBN</div>
              </div>
              <div className="bg-[#0d3a41]/70 rounded-xl p-3 border border-white/5">
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a]">3 de 3</div>
                <div className="text-[11px] text-[#9cb0b3]">Valoran útil el mapeo con dron</div>
              </div>
              <div className="bg-[#0d3a41]/70 rounded-xl p-3 border border-white/5">
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#2fd4ce]">66,7%</div>
                <div className="text-[11px] text-[#9cb0b3]">Exigen rentabilidad demostrable</div>
              </div>
            </div>
          </div>
        </div>

        {/* Cuadros 1 y 3: Compact Dark Comparison Table */}
        <div className="bg-[#08282d] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
          <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-['Barlow_Condensed'] font-extrabold text-xl uppercase text-[#f7f6f1]">
              <ShieldAlert className="w-5 h-5 text-[#e6ff2a]" />
              Comparación con Competencia y Métodos Tradicionales (Cuadros 1 y 3)
            </div>
            <span className="text-xs font-mono text-[#9cb0b3]">Valores relevados Oct. 2026 · TC BNA $1.550</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px] text-sm">
              <thead>
                <tr className="bg-[#0a3038] text-[#e6ff2a] font-['Barlow_Condensed'] uppercase tracking-wider text-xs">
                  <th className="p-3.5">Alternativa</th>
                  <th className="p-3.5 text-center">Mapeo</th>
                  <th className="p-3.5 text-center">IA + OTBN</th>
                  <th className="p-3.5 text-center">Control</th>
                  <th className="p-3.5">Costo Referencia</th>
                  <th className="p-3.5">Diferencial / Limitación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {alternatives.map((a, idx) => (
                  <tr key={idx} className={a.highlight ? 'bg-[#e6ff2a]/8' : 'hover:bg-white/[0.02]'}>
                    <td className="p-3.5 font-bold text-[#f7f6f1]">{a.name}</td>
                    <td className="p-3.5 text-center">
                      {a.relev ? (
                        <CheckCircle2 className="w-4 h-4 text-[#e6ff2a] mx-auto" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400/60 mx-auto" />
                      )}
                    </td>
                    <td className="p-3.5 text-center">
                      {a.ia ? (
                        <CheckCircle2 className="w-4 h-4 text-[#e6ff2a] mx-auto" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400/60 mx-auto" />
                      )}
                    </td>
                    <td className="p-3.5 text-center">
                      {a.ctrl ? (
                        <CheckCircle2 className="w-4 h-4 text-[#e6ff2a] mx-auto" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400/60 mx-auto" />
                      )}
                    </td>
                    <td className="p-3.5 font-mono text-xs text-[#e6ff2a]">{a.cost}</td>
                    <td className="p-3.5 text-xs text-[#9cb0b3]">{a.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
