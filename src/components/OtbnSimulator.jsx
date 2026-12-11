'use client';

import React, { useState } from 'react';
import { Calculator, Sparkles, RotateCcw } from 'lucide-react';

export default function OtbnSimulator() {
  // Real TFC Trabajo Tipo defaults (Cuadro 4, pages 16-17)
  const [hectares, setHectares] = useState(400);
  const [applicablePct, setApplicablePct] = useState(80); // 320 ha applied
  const [scenario, setScenario] = useState('conservador'); // conservador ($320k/EV) | referencia ($640k/EV)
  const [otbnZone, setOtbnZone] = useState('amarilla'); // roja, amarilla, verde
  const [herbicidePerHa, setHerbicidePerHa] = useState(25000);

  const SERVICE_PRICE_ARS = 40300; // USD 26 * $1.550 BNA Oct 2026
  const RECOVERY_PCT = 0.8; // 80% recovered (82% trial mean, Sabattini et al. 2019)
  const EV_GAIN_PER_HA = 0.3; // +77% forage (2.429 -> 4.302 kg MS/ha/year)
  const FORAGE_GAIN_KG = 1873;

  const otbnData = {
    roja: {
      name: 'Categoría I (Roja)',
      legalStatus: 'Prohibido Desmonte / Intervención',
      allow: false,
      badgeBg: 'bg-red-500/20 text-red-300 border-red-500/40',
      description:
        'Sector de muy alto valor de conservación (Ley 26.331 / 10.284). Excluido de aplicación; solo se entrega relevamiento y diagnóstico (USD 6/ha).',
    },
    amarilla: {
      name: 'Categoría II (Amarilla)',
      legalStatus: 'Manejo Sustentable Permitido',
      allow: true,
      badgeBg: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
      description:
        'Mediano valor de conservación. Se permite raleo selectivo de renovales y manejo silvopastoril con plan autorizado y receta agronómica.',
    },
    verde: {
      name: 'Categoría III (Verde)',
      legalStatus: 'Transformación Autorizable',
      allow: true,
      badgeBg: 'bg-green-500/20 text-green-300 border-green-500/40',
      description:
        'Bajo valor de conservación. Habilitada para aplicación focalizada aérea sobre parches de espinillo cumpliendo Ley 11.178.',
    },
  };

  const selectedOtbn = otbnData[otbnZone];
  const marginPerEv = scenario === 'conservador' ? 320000 : 640000;

  const appliedHa = selectedOtbn.allow ? Math.round((hectares * applicablePct) / 100) : 0;
  const recoveredHa = Math.round(appliedHa * RECOVERY_PCT);
  const additionalEv = +(recoveredHa * EV_GAIN_PER_HA).toFixed(1);
  const annualBenefitArs = Math.round(additionalEv * marginPerEv);
  const serviceCostArs = appliedHa * SERVICE_PRICE_ARS;
  const ratioAB = serviceCostArs > 0 ? (annualBenefitArs / serviceCostArs).toFixed(1) : '0.0';
  const benefitPerHa = appliedHa > 0 ? Math.round(annualBenefitArs / appliedHa) : 0;
  const maxHerbicideHa = appliedHa > 0 ? Math.max(0, benefitPerHa - SERVICE_PRICE_ARS) : 0;
  const netYear1 = annualBenefitArs - (serviceCostArs + appliedHa * herbicidePerHa);
  const totalForageKg = recoveredHa * FORAGE_GAIN_KG;

  const resetDefaults = () => {
    setHectares(400);
    setApplicablePct(80);
    setScenario('conservador');
    setOtbnZone('amarilla');
    setHerbicidePerHa(25000);
  };

  return (
    <section id="simulador" className="bg-[#0d3a41] py-24 px-[5%] border-t border-[#e6ff2a]/15 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#e6ff2a]/10 border border-[#e6ff2a]/30 rounded-full font-['Barlow_Condensed'] font-semibold text-xs tracking-[2px] uppercase text-[#e6ff2a] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            SIMULADOR INTERACTIVO OTBN & RETORNO (CUADRO 4)
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            ESTIMADOR DE <span className="text-[#e6ff2a]">VIABILIDAD LEGAL & FORRAJERA</span>
          </h2>
          <p className="text-[#9cb0b3] max-w-2xl mx-auto mt-2 text-base">
            Calculá en tiempo real la superficie aplicable según el OTBN, el pasto recuperable y el retorno económico
            estimado frente al costo del servicio AeroMonte (USD 26/ha).
          </p>
        </div>

        <div className="bg-[#08282d] border border-[#e6ff2a]/20 rounded-2xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Controls */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Hectares Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1]">
                  Superficie Relevada del Lote:
                </label>
                <span className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a] bg-[#0d3a41] px-4 py-1 rounded border border-[#e6ff2a]/30">
                  {hectares} Ha
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="1500"
                step="25"
                value={hectares}
                onChange={(e) => setHectares(Number(e.target.value))}
                className="w-full h-3 bg-[#0d3a41] rounded-lg appearance-none cursor-pointer accent-[#e6ff2a]"
              />
              <div className="flex justify-between text-xs text-[#9cb0b3] mt-1 font-mono">
                <span>100 Ha</span>
                <span>400 Ha (Tipo)</span>
                <span>1.000 Ha</span>
                <span>1.500 Ha</span>
              </div>
            </div>

            {/* Infestation / Applicable % */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1]">
                  Área con <em>Vachellia caven</em> a Aplicar:
                </label>
                <span className="font-mono text-sm font-bold text-[#2fd4ce]">
                  {applicablePct}% ({Math.round((hectares * applicablePct) / 100)} Ha)
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="95"
                step="5"
                value={applicablePct}
                onChange={(e) => setApplicablePct(Number(e.target.value))}
                className="w-full h-2.5 bg-[#0d3a41] rounded-lg appearance-none cursor-pointer accent-[#2fd4ce]"
              />
            </div>

            {/* Margin Scenario */}
            <div>
              <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1] block mb-2">
                Escenario de Margen Bruto por EV:
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={() => setScenario('conservador')}
                  className={`py-2.5 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-sm uppercase transition-all border ${
                    scenario === 'conservador'
                      ? 'bg-[#e6ff2a] text-[#08282d] border-[#e6ff2a]'
                      : 'bg-[#0d3a41] text-[#f7f6f1] border-white/10 hover:border-[#e6ff2a]/40'
                  }`}
                >
                  Conservador · $320k/EV
                </button>
                <button
                  onClick={() => setScenario('referencia')}
                  className={`py-2.5 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-sm uppercase transition-all border ${
                    scenario === 'referencia'
                      ? 'bg-[#e6ff2a] text-[#08282d] border-[#e6ff2a]'
                      : 'bg-[#0d3a41] text-[#f7f6f1] border-white/10 hover:border-[#e6ff2a]/40'
                  }`}
                >
                  Ref. SAGyP · $640k/EV
                </button>
              </div>
            </div>

            {/* OTBN Zonification */}
            <div>
              <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1] block mb-2">
                Categoría OTBN (Ley 10.284):
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setOtbnZone('roja')}
                  className={`py-3 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-xs uppercase border transition-all ${
                    otbnZone === 'roja'
                      ? 'bg-red-500 text-white border-red-400 shadow-lg'
                      : 'bg-[#0d3a41] text-red-400 border-red-500/30'
                  }`}
                >
                  ROJA (Cat I)
                </button>
                <button
                  onClick={() => setOtbnZone('amarilla')}
                  className={`py-3 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-xs uppercase border transition-all ${
                    otbnZone === 'amarilla'
                      ? 'bg-yellow-500 text-black border-yellow-400 shadow-lg'
                      : 'bg-[#0d3a41] text-yellow-400 border-yellow-500/30'
                  }`}
                >
                  AMARILLA (Cat II)
                </button>
                <button
                  onClick={() => setOtbnZone('verde')}
                  className={`py-3 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-xs uppercase border transition-all ${
                    otbnZone === 'verde'
                      ? 'bg-green-500 text-white border-green-400 shadow-lg'
                      : 'bg-[#0d3a41] text-green-400 border-green-500/30'
                  }`}
                >
                  VERDE (Cat III)
                </button>
              </div>
            </div>

            {/* Herbicide Estimator */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="font-['Barlow_Condensed'] font-bold text-sm uppercase text-[#9cb0b3]">
                  Herbicida estimado (aparte según receta):
                </label>
                <span className="font-mono text-xs text-[#e6ff2a]">
                  ${herbicidePerHa.toLocaleString('es-AR')}/ha
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="120000"
                step="2500"
                value={herbicidePerHa}
                onChange={(e) => setHerbicidePerHa(Number(e.target.value))}
                className="w-full h-2 bg-[#0d3a41] rounded-lg appearance-none cursor-pointer accent-[#e6ff2a]"
              />
            </div>

            <button
              onClick={resetDefaults}
              className="text-xs font-mono text-[#9cb0b3] hover:text-[#e6ff2a] flex items-center gap-1.5 w-fit transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar Trabajo Tipo del TFC (400 ha)
            </button>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-6 bg-[#0d3a41] border border-[#e6ff2a]/25 rounded-xl p-6 sm:p-8 flex flex-col gap-4 text-center lg:text-left">
            <div className="font-['Barlow_Condensed'] font-bold text-xs tracking-widest uppercase text-[#e6ff2a] border-b border-white/10 pb-3 flex items-center gap-2 justify-center lg:justify-start">
              <Calculator className="w-4 h-4 text-[#e6ff2a]" />
              DIAGNÓSTICO PARA {hectares} HA RELEVADAS
            </div>

            {/* Status Badge */}
            <div className={`p-4 rounded-xl border ${selectedOtbn.badgeBg} text-left`}>
              <div className="font-['Barlow_Condensed'] font-extrabold text-xl uppercase mb-1">
                {selectedOtbn.name} — {selectedOtbn.legalStatus}
              </div>
              <p className="text-xs leading-relaxed opacity-90">{selectedOtbn.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold mb-1">
                  Aplicadas / Recuperadas
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl sm:text-3xl text-[#e6ff2a]">
                  {appliedHa} <span className="text-sm font-normal text-[#9cb0b3]">/ {recoveredHa} Ha</span>
                </div>
              </div>

              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold mb-1">
                  Forraje Recuperable
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl sm:text-3xl text-[#f7f6f1]">
                  +{totalForageKg.toLocaleString('es-AR')}{' '}
                  <span className="text-xs font-normal text-[#9cb0b3]">kg MS/año</span>
                </div>
              </div>

              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold mb-1">
                  (A) Beneficio Pasto / Año
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#2fd4ce]">
                  ${annualBenefitArs.toLocaleString('es-AR')}
                </div>
              </div>

              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold mb-1">
                  (B) Costo AeroMonte
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#f7f6f1]">
                  ${serviceCostArs.toLocaleString('es-AR')}
                </div>
              </div>
            </div>

            <div className="bg-[#e6ff2a]/10 border border-[#e6ff2a]/30 p-4 rounded-xl text-center">
              <div className="text-xs uppercase font-semibold text-[#c2d1d4] mb-1">
                Carga Adicional (+0,3 EV/ha) · Relación A/B:{' '}
                <strong className="text-[#e6ff2a]">{ratioAB}×</strong>
              </div>
              <div className="font-['Barlow_Condensed'] font-black text-4xl text-[#e6ff2a]">
                +{additionalEv.toLocaleString('es-AR')}{' '}
                <span className="text-lg font-bold text-[#f7f6f1]">Equivalentes Vaca (EV)</span>
              </div>
              {selectedOtbn.allow && (
                <div className="text-xs text-[#c2d1d4] mt-1.5">
                  Tope herbicida Año 1: <strong className="text-[#e6ff2a]">${maxHerbicideHa.toLocaleString('es-AR')}/ha</strong> · Neto
                  Año 1 c/ herbicida:{' '}
                  <strong className={netYear1 >= 0 ? 'text-[#2fd4ce]' : 'text-red-400'}>
                    {netYear1 >= 0 ? '+' : ''}${netYear1.toLocaleString('es-AR')}
                  </strong>
                </div>
              )}
            </div>

            <p className="text-[11px] text-[#9cb0b3] leading-relaxed text-left">
              * Fuentes TFC (Sección 5, Cuadro 4): control efectivo 80% y +77% forraje sostenido 3 años (Sabattini et
              al., 2019); margen de cría referencia SAGyP (Razzetti, 2026) y escenario conservador al 50%.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
