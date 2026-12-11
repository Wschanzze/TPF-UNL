'use client';

import React, { useState } from 'react';
import { TrendingUp, Target, DollarSign, LayoutGrid } from 'lucide-react';

export default function FinancialPlan() {
  const [tab, setTab] = useState('breakeven');
  const [monthlyHa, setMonthlyHa] = useState(700);

  const PRICE_HA = 40300; // USD 26 * $1.550 BNA Oct 2026
  const VAR_HA = 13615;
  const FIXED_TOTAL = 14747000; // $12.000.000 fijos + $2.747.000 amortizaciones
  const BREAKEVEN_HA = 553;
  const MAX_HA = 1100;

  const rev = monthlyHa * PRICE_HA;
  const cost = FIXED_TOTAL + monthlyHa * VAR_HA;
  const profit = rev - cost;
  const marginPct = rev > 0 ? ((profit / rev) * 100).toFixed(1) : '0.0';
  const safetyPct = monthlyHa > BREAKEVEN_HA ? (((monthlyHa - BREAKEVEN_HA) / monthlyHa) * 100).toFixed(0) : 0;

  // SVG chart coords
  const W = 520, H = 240, pL = 56, pR = 16, pT = 18, pB = 34;
  const iW = W - pL - pR;
  const iH = H - pT - pB;
  const xOf = (ha) => pL + (ha / MAX_HA) * iW;
  const yOf = (m) => pT + iH - (m / 46000000) * iH;

  const investments = [
    ['Dron de aplicación KING 100 (generador, motobomba, tanques)', '$59.000.000'],
    ['Pick up para caminos rurales', '$50.000.000'],
    ['Capital de trabajo (3 meses de costos fijos)', '$36.000.000'],
    ['Carro de carga para traslado', '$10.000.000'],
    ['Dron de mapeo DJI Mavic 3M multiespectral', '$9.000.000'],
    ['Baterías de repuesto + Notebooks/tablets', '$11.000.000'],
    ['Mobiliario, constitución sociedad, ANAC/Ley 11.178 y EPP', '$7.500.000'],
  ];

  const fixedItems = [
    ['Sueldos c/ cargas sociales y aguinaldo (piloto + ayudante)', '$8.600.000'],
    ['Alquiler de depósito cerrado y oficina', '$2.000.000'],
    ['Seguros (vehículo, dron y resp. civil)', '$500.000'],
    ['Honorarios contador + Servicios + Licencias Pix4D/GIS', '$900.000'],
    ['Amortizaciones mensuales bienes de uso (Cuadro 11)', '$2.747.000'],
  ];

  const canvasItems = [
    {
      title: 'Socios Clave',
      body: 'Fabricantes drones/software (Gteex, DJI, Pix4D) · Organismos OTBN · Asociaciones rurales y agrónomos.',
    },
    {
      title: 'Actividades Clave',
      body: 'Vuelo multiespectral · Procesamiento Pix4D + IA (YOLO) · Cruce OTBN · Informe y receta de prescripción.',
    },
    {
      title: 'Propuesta de Valor',
      highlight: true,
      body: 'Relevamiento con drones + IA que cuantifica renovales, cruza con OTBN (Ley 10.284), estima retorno en pasto recuperado y permite aplicación focalizada.',
    },
    {
      title: 'Relación con Clientes',
      body: 'Asesoramiento personalizado · Acompañamiento técnico-legal · Visita de control y seguimiento.',
    },
    {
      title: 'Segmentos de Clientes',
      body: 'Pequeños y medianos productores ganaderos (101–1.000 cabezas) de Federal y La Paz (~1.300 establ.).',
    },
    {
      title: 'Recursos & Canales',
      body: 'KING 100 + Mavic 3M + Piloto ANAC + IA YOLO · Demostraciones a campo, radios locales, WhatsApp y eventos.',
    },
    {
      title: 'Estructura de Costos',
      body: 'Inversión inicial $182,5M · Fijos + amort.: $14,75M/mes · Variable: $13.615/ha aplicada.',
    },
    {
      title: 'Fuentes de Ingresos',
      body: 'Servicio completo: USD 26/ha aplicada ($40.300) · Solo relevamiento: USD 6/ha ($9.300) · Herbicida aparte.',
    },
  ];

  const fmtM = (n) => '$' + (n / 1000000).toFixed(2).replace('.', ',') + ' M';

  return (
    <section id="finanzas" className="bg-[#0a3038] py-24 px-[5%] border-t border-[#e6ff2a]/15 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-['Barlow_Condensed'] font-semibold text-sm tracking-[3px] uppercase text-[#e6ff2a] mb-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#e6ff2a]" />
              SECCIONES 5 Y 7 · PLAN ECONÓMICO-FINANCIERO & CANVAS
            </div>
            <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
              VIABILIDAD Y <span className="text-[#e6ff2a]">PUNTO DE EQUILIBRIO</span>
            </h2>
            <p className="text-[#9cb0b3] max-w-2xl mt-2 text-base">
              Cifras reales estimadas a octubre 2026 (TC BNA $1.550/USD). Trabajo tipo: 400 ha relevadas / 320 ha
              aplicadas.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-[#08282d] p-1.5 rounded-xl border border-white/10 w-fit shrink-0">
            {[
              { id: 'breakeven', label: 'Punto de Equilibrio', icon: <Target className="w-3.5 h-3.5" /> },
              { id: 'costs', label: 'Inversión ($182,5M)', icon: <DollarSign className="w-3.5 h-3.5" /> },
              { id: 'canvas', label: 'CANVAS (Fig. 3)', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 rounded-lg text-xs font-['Barlow_Condensed'] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                  tab === t.id ? 'bg-[#e6ff2a] text-[#08282d]' : 'text-[#9cb0b3] hover:text-[#f7f6f1]'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: Break-Even */}
        {tab === 'breakeven' && (
          <div className="bg-[#08282d] border border-[#e6ff2a]/20 rounded-2xl p-6 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex justify-between items-center mb-3">
                <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1]">
                  Volumen Mensual Aplicado (Capacidad: 1.100 ha):
                </label>
                <span className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a] bg-[#0d3a41] px-4 py-1 rounded border border-[#e6ff2a]/30">
                  {monthlyHa} Ha/mes
                </span>
              </div>

              <input
                type="range"
                min="200"
                max={MAX_HA}
                step="10"
                value={monthlyHa}
                onChange={(e) => setMonthlyHa(Number(e.target.value))}
                className="w-full h-3 bg-[#0d3a41] rounded-lg appearance-none cursor-pointer accent-[#e6ff2a]"
              />
              <div className="flex justify-between text-xs font-mono text-[#9cb0b3] mt-1.5 mb-5">
                <span>200 ha</span>
                <button onClick={() => setMonthlyHa(553)} className="text-red-400 underline cursor-pointer">
                  PE: 553 ha
                </button>
                <button onClick={() => setMonthlyHa(700)} className="text-[#e6ff2a] underline cursor-pointer">
                  Objetivo TFC: 700 ha
                </button>
                <span>1.100 ha</span>
              </div>

              {/* Dark Neon Break-Even Chart */}
              <div className="bg-[#0d3a41]/70 rounded-xl border border-white/10 p-3 overflow-x-auto">
                <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto min-w-[420px]">
                  {[0, 15000000, 30000000, 45000000].map((v) => (
                    <g key={v}>
                      <line x1={pL} y1={yOf(v)} x2={W - pR} y2={yOf(v)} stroke="rgba(255,255,255,0.08)" />
                      <text x={pL - 8} y={yOf(v) + 4} textAnchor="end" fontSize="10" fill="#9cb0b3" fontFamily="monospace">
                        ${v / 1000000}M
                      </text>
                    </g>
                  ))}

                  {/* Profit area */}
                  <polygon
                    points={`${xOf(BREAKEVEN_HA)},${yOf(BREAKEVEN_HA * PRICE_HA)} ${xOf(MAX_HA)},${yOf(
                      MAX_HA * PRICE_HA
                    )} ${xOf(MAX_HA)},${yOf(FIXED_TOTAL + MAX_HA * VAR_HA)}`}
                    fill="#e6ff2a"
                    opacity="0.12"
                  />

                  {/* Fixed line */}
                  <line
                    x1={pL}
                    y1={yOf(FIXED_TOTAL)}
                    x2={W - pR}
                    y2={yOf(FIXED_TOTAL)}
                    stroke="#2fd4ce"
                    strokeWidth="1.4"
                    strokeDasharray="5 4"
                  />

                  {/* Cost line */}
                  <line
                    x1={xOf(0)}
                    y1={yOf(FIXED_TOTAL)}
                    x2={xOf(MAX_HA)}
                    y2={yOf(FIXED_TOTAL + MAX_HA * VAR_HA)}
                    stroke="#f87171"
                    strokeWidth="2.5"
                  />

                  {/* Revenue line */}
                  <line
                    x1={xOf(0)}
                    y1={yOf(0)}
                    x2={xOf(MAX_HA)}
                    y2={yOf(MAX_HA * PRICE_HA)}
                    stroke="#e6ff2a"
                    strokeWidth="3"
                  />

                  {/* PE Marker */}
                  <line
                    x1={xOf(BREAKEVEN_HA)}
                    y1={yOf(BREAKEVEN_HA * PRICE_HA)}
                    x2={xOf(BREAKEVEN_HA)}
                    y2={H - pB}
                    stroke="#e6ff2a"
                    strokeDasharray="3 3"
                    opacity="0.6"
                  />
                  <circle cx={xOf(BREAKEVEN_HA)} cy={yOf(BREAKEVEN_HA * PRICE_HA)} r="5" fill="#e6ff2a" />
                  <text
                    x={xOf(BREAKEVEN_HA) + 6}
                    y={yOf(BREAKEVEN_HA * PRICE_HA) + 15}
                    fontSize="10"
                    fill="#e6ff2a"
                    fontFamily="monospace"
                  >
                    PE: 553 ha
                  </text>

                  {/* Current Ha Marker */}
                  <circle cx={xOf(monthlyHa)} cy={yOf(rev)} r="5" fill="#e6ff2a" stroke="#08282d" strokeWidth="2" />
                  <circle cx={xOf(monthlyHa)} cy={yOf(cost)} r="5" fill="#f87171" stroke="#08282d" strokeWidth="2" />

                  {[0, 300, 553, 700, 900, 1100].map((ha) => (
                    <text
                      key={ha}
                      x={xOf(ha)}
                      y={H - 10}
                      textAnchor="middle"
                      fontSize="10"
                      fill={ha === 553 || ha === 700 ? '#e6ff2a' : '#9cb0b3'}
                      fontFamily="monospace"
                    >
                      {ha}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            {/* Right Metrics */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div
                className={`p-5 rounded-xl border ${
                  profit >= 0
                    ? 'bg-[#e6ff2a]/10 border-[#e6ff2a]/40'
                    : 'bg-red-500/15 border-red-500/40'
                }`}
              >
                <div className="text-xs font-['Barlow_Condensed'] font-bold uppercase tracking-widest text-[#c2d1d4]">
                  Resultado Mensual Proyectado
                </div>
                <div
                  className={`font-['Barlow_Condensed'] font-black text-4xl mt-1 ${
                    profit >= 0 ? 'text-[#e6ff2a]' : 'text-red-400'
                  }`}
                >
                  {profit >= 0 ? '+' : ''}
                  {fmtM(profit)} <span className="text-base font-normal text-[#c2d1d4]">/ mes</span>
                </div>
                <div className="text-xs text-[#c2d1d4] mt-1">
                  Margen: <strong className="text-[#f7f6f1]">{marginPct}%</strong> · Anual:{' '}
                  <strong className="text-[#f7f6f1]">{fmtM(profit * 12)}</strong>
                </div>
              </div>

              <div className="bg-[#0d3a41] rounded-xl p-5 border border-white/10 space-y-2.5 text-sm">
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#9cb0b3]">Ingresos mensuales</span>
                  <strong className="font-mono text-[#e6ff2a]">{fmtM(rev)}</strong>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#9cb0b3]">Fijos + amortizaciones</span>
                  <strong className="font-mono text-[#f7f6f1]">$14,75 M</strong>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span className="text-[#9cb0b3]">Contribución marginal / ha</span>
                  <strong className="font-mono text-[#2fd4ce]">$26.685</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9cb0b3]">Margen de seguridad</span>
                  <strong className="font-mono text-[#e6ff2a]">
                    {monthlyHa >= BREAKEVEN_HA ? `${safetyPct}%` : 'Bajo PE'}
                  </strong>
                </div>
              </div>

              <div className="text-xs text-[#9cb0b3] bg-[#0d3a41]/60 p-3.5 rounded-xl border border-white/5 leading-relaxed">
                553 ha/mes (690 ha mapeadas) equivalen a <strong className="text-[#f7f6f1]">21 trabajos/año</strong> —
                menos del <strong className="text-[#e6ff2a]">2%</strong> de los ~1.300 establecimientos prioritarios de
                Federal y La Paz.
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Investments & Costs */}
        {tab === 'costs' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[#08282d] border border-[#e6ff2a]/20 rounded-2xl p-6 shadow-xl">
              <div className="text-xs font-['Martian_Mono'] uppercase text-[#e6ff2a] mb-1">
                CUADRO 9 · INVERSIÓN INICIAL TOTAL
              </div>
              <div className="font-['Barlow_Condensed'] font-black text-4xl text-[#f7f6f1] mb-5">
                $182.500.000 <span className="text-base font-normal text-[#9cb0b3]">(Activos $146,5M + Cap. Trab. $36M)</span>
              </div>
              <div className="space-y-2.5">
                {investments.map(([k, v], i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center bg-[#0d3a41] px-4 py-2.5 rounded-lg border border-white/5 text-sm"
                  >
                    <span className="text-[#c2d1d4] pr-3">{k}</span>
                    <strong className="font-mono text-[#e6ff2a] shrink-0">{v}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#08282d] border border-[#2fd4ce]/25 rounded-2xl p-6 shadow-xl flex flex-col justify-between gap-5">
              <div>
                <div className="text-xs font-['Martian_Mono'] uppercase text-[#2fd4ce] mb-1">
                  CUADROS 10 Y 11 · COSTOS FIJOS + AMORTIZACIONES
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-4xl text-[#f7f6f1] mb-5">
                  $14.747.000 <span className="text-base font-normal text-[#9cb0b3]">/ mes</span>
                </div>
                <div className="space-y-2.5">
                  {fixedItems.map(([k, v], i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center bg-[#0d3a41] px-4 py-2.5 rounded-lg border border-white/5 text-sm"
                    >
                      <span className="text-[#c2d1d4] pr-3">{k}</span>
                      <strong className="font-mono text-[#2fd4ce] shrink-0">{v}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#e6ff2a]/10 border border-[#e6ff2a]/30 rounded-xl p-4 text-xs text-[#c2d1d4] leading-relaxed">
                <strong className="text-[#e6ff2a] uppercase font-['Barlow_Condensed'] text-sm block mb-1">
                  Tarifas AeroMonte (sin IVA ni herbicida · TC BNA $1.550)
                </strong>
                Servicio completo: <strong className="text-[#f7f6f1]">USD 26/ha aplicada ($40.300)</strong> · Solo
                relevamiento y diagnóstico: <strong className="text-[#f7f6f1]">USD 6/ha ($9.300)</strong>. Costo
                variable por ha aplicada: $13.615 (Cuadro 12).
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CANVAS */}
        {tab === 'canvas' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {canvasItems.map((c, idx) => (
              <div
                key={idx}
                className={`p-5 rounded-xl border ${
                  c.highlight
                    ? 'bg-[#e6ff2a]/12 border-[#e6ff2a]/50 lg:col-span-2'
                    : 'bg-[#08282d] border-white/10'
                }`}
              >
                <div className="font-['Barlow_Condensed'] font-extrabold text-lg uppercase text-[#e6ff2a] mb-2">
                  {c.title}
                </div>
                <p className="text-sm text-[#c2d1d4] leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
