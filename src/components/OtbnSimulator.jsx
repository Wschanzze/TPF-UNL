import React, { useState } from 'react';
import { Calculator, ShieldCheck, AlertTriangle, TreePine, Sparkles, Scale, CheckCircle } from 'lucide-react';

export default function OtbnSimulator() {
  const [hectares, setHectares] = useState(300);
  const [infestation, setInfestation] = useState('medio'); // bajo, medio, alto
  const [otbnZone, setOtbnZone] = useState('amarilla'); // roja, amarilla, verde

  const infestationRates = {
    bajo: { label: 'Baja (10% cobertura)', pct: 0.10, kgLoss: 300 },
    medio: { label: 'Media (25% cobertura)', pct: 0.25, kgLoss: 750 },
    alto: { label: 'Alta (45% cobertura)', pct: 0.45, kgLoss: 1350 },
  };

  const otbnData = {
    roja: {
      name: 'Categoría I (Roja)',
      legalStatus: 'Prohibido Desmonte',
      allowPct: 0.0,
      badgeBg: 'bg-red-500/20 text-red-400 border-red-500/40',
      description: 'Sector de muy alto valor de conservación. No se permiten intervenciones ni cambios de uso de suelo.',
    },
    amarilla: {
      name: 'Categoría II (Amarilla)',
      legalStatus: 'Manejo Sustentable Permitido',
      allowPct: 0.70,
      badgeBg: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
      description: 'Sector de mediano valor. Se permite raleo selectivo de arbustivas y manejo silvopastoril con plan autorizado.',
    },
    verde: {
      name: 'Categoría III (Verde)',
      legalStatus: 'Transformación Autorizable',
      allowPct: 1.0,
      badgeBg: 'bg-green-500/20 text-green-400 border-green-500/40',
      description: 'Sector de bajo valor de conservación. Permitida la intervención total para optimización productiva.',
    },
  };

  const selectedInfest = infestationRates[infestation];
  const selectedOtbn = otbnData[otbnZone];

  // Calculations
  const legalInterventionHa = Math.round(hectares * selectedOtbn.allowPct);
  const totalForageRecoverableKg = Math.round(legalInterventionHa * selectedInfest.kgLoss);
  const additionalCowsEquiv = (totalForageRecoverableKg / 3000).toFixed(1); // ~3000 kg MS/year per EV

  return (
    <section id="simulador" className="bg-[#0d3a41] py-24 px-[5%] border-t border-[#e6ff2a]/15 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#e6ff2a]/10 border border-[#e6ff2a]/30 rounded-full font-['Barlow_Condensed'] font-semibold text-xs tracking-[2px] uppercase text-[#e6ff2a] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            SIMULADOR INTERACTIVO OTBN & FORRAJE
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            ESTIMADOR DE <span className="text-[#e6ff2a]">VIABILIDAD LEGAL & FORRAJERA</span>
          </h2>
          <p className="text-[#898a8e] max-w-xl mx-auto mt-2 text-base">
            Simulá el área legalmente intervenible en tu potrero según el mapa OTBN de Entre Ríos y la recuperación forrajera proyectada.
          </p>
        </div>

        <div className="bg-[#08282d] border border-[#e6ff2a]/20 rounded-2xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Controls */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Hectares Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1]">
                  Superficie del Potrero:
                </label>
                <span className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a] bg-[#0d3a41] px-4 py-1 rounded border border-[#e6ff2a]/30">
                  {hectares} Ha
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="25"
                value={hectares}
                onChange={(e) => setHectares(Number(e.target.value))}
                className="w-full h-3 bg-[#0d3a41] rounded-lg appearance-none cursor-pointer accent-[#e6ff2a]"
              />
              <div className="flex justify-between text-xs text-[#898a8e] mt-1 font-mono">
                <span>50 Ha</span>
                <span>500 Ha</span>
                <span>1.000 Ha</span>
                <span>2.000 Ha</span>
              </div>
            </div>

            {/* Infestation Level */}
            <div>
              <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1] block mb-2">
                Densidad de Aromito (*Vachellia caven*):
              </label>
              <div className="grid grid-cols-3 gap-2">
                {Object.keys(infestationRates).map((key) => (
                  <button
                    key={key}
                    onClick={() => setInfestation(key)}
                    className={`py-2.5 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-xs uppercase transition-all border ${
                      infestation === key
                        ? 'bg-[#e6ff2a] text-[#08282d] border-[#e6ff2a]'
                        : 'bg-[#0d3a41] text-[#f7f6f1] border-white/10 hover:border-[#e6ff2a]/40'
                    }`}
                  >
                    {key.toUpperCase()}
                  </button>
                ))}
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
                  🔴 ROJA (Cat I)
                </button>
                <button
                  onClick={() => setOtbnZone('amarilla')}
                  className={`py-3 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-xs uppercase border transition-all ${
                    otbnZone === 'amarilla'
                      ? 'bg-yellow-500 text-black border-yellow-400 shadow-lg'
                      : 'bg-[#0d3a41] text-yellow-400 border-yellow-500/30'
                  }`}
                >
                  🟡 AMARILLA (Cat II)
                </button>
                <button
                  onClick={() => setOtbnZone('verde')}
                  className={`py-3 px-3 rounded-xl font-['Barlow_Condensed'] font-bold text-xs uppercase border transition-all ${
                    otbnZone === 'verde'
                      ? 'bg-green-500 text-white border-green-400 shadow-lg'
                      : 'bg-[#0d3a41] text-green-400 border-green-500/30'
                  }`}
                >
                  🟢 VERDE (Cat III)
                </button>
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-6 bg-[#0d3a41] border border-[#e6ff2a]/25 rounded-xl p-6 sm:p-8 flex flex-col gap-5 text-center lg:text-left">
            <div className="font-['Barlow_Condensed'] font-bold text-xs tracking-widest uppercase text-[#e6ff2a] border-b border-white/10 pb-3 flex items-center gap-2 justify-center lg:justify-start">
              <Calculator className="w-4 h-4 text-[#e6ff2a]" />
              DIAGNÓSTICO PREVENTIVO PARA {hectares} HA
            </div>

            {/* Status Badge */}
            <div className={`p-4 rounded-xl border ${selectedOtbn.badgeBg} text-left`}>
              <div className="font-['Barlow_Condensed'] font-extrabold text-xl uppercase mb-1">
                {selectedOtbn.name} — {selectedOtbn.legalStatus}
              </div>
              <p className="text-xs leading-relaxed opacity-90">
                {selectedOtbn.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="text-xs uppercase text-[#898a8e] font-semibold mb-1">
                  Área Legal Habilitable
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-3xl text-[#e6ff2a]">
                  {legalInterventionHa} <span className="text-sm font-normal text-[#898a8e]">Ha</span>
                </div>
              </div>

              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="text-xs uppercase text-[#898a8e] font-semibold mb-1">
                  Forraje Recuperable
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-3xl text-[#f7f6f1]">
                  +{totalForageRecoverableKg.toLocaleString('es-AR')} <span className="text-sm font-normal text-[#898a8e]">kg MS/año</span>
                </div>
              </div>
            </div>

            <div className="bg-[#e6ff2a]/10 border border-[#e6ff2a]/30 p-4 rounded-xl text-center">
              <div className="text-xs uppercase font-semibold text-[#898a8e] mb-1">
                Capacidad de Carga Adicional Proyectada
              </div>
              <div className="font-['Barlow_Condensed'] font-black text-4xl text-[#e6ff2a]">
                +{additionalCowsEquiv} <span className="text-lg font-bold text-[#f7f6f1]">Equivalentes Vaca (EV)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
