import React, { useState } from 'react';
import { Calculator, Droplets, Sprout, DollarSign, ArrowRight, Sparkles } from 'lucide-react';

export default function RoiCalculator() {
  const [hectares, setHectares] = useState(250);
  const [cropType, setCropType] = useState('soja');

  // Rates
  const cropData = {
    soja: { name: 'Soja', avgYield: 3.2, pricePerTon: 310, pisoteoPct: 0.035 },
    maiz: { name: 'Maíz', avgYield: 8.5, pricePerTon: 180, pisoteoPct: 0.04 },
    trigo: { name: 'Trigo / Cebada', avgYield: 3.8, pricePerTon: 210, pisoteoPct: 0.03 },
    mani: { name: 'Girasol / Maní', avgYield: 2.4, pricePerTon: 420, pisoteoPct: 0.045 },
  };

  const selectedCrop = cropData[cropType];

  // Calculations
  const waterSavedLiters = hectares * 135; // 135 L saved per hectare vs traditional 150 L/ha
  const yieldTonsSaved = (hectares * selectedCrop.avgYield * selectedCrop.pisoteoPct).toFixed(1);
  const moneySavedUSD = Math.round(yieldTonsSaved * selectedCrop.pricePerTon);

  const whatsappMessage = encodeURIComponent(
    `Hola Kairoo! Utilicé la calculadora web. Tengo un lote de ${hectares} ha de ${selectedCrop.name}. Quisiera solicitar presupuesto estimado.`
  );

  return (
    <section id="calculadora" className="bg-[#0d3a41] py-24 px-[5%] border-t border-[#e6ff2a]/15 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#e6ff2a]/10 border border-[#e6ff2a]/30 rounded-full font-['Barlow_Condensed'] font-semibold text-xs tracking-[2px] uppercase text-[#e6ff2a] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            HERRAMIENTA INTERACTIVA AGTECH
          </div>
          <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight">
            CALCULADORA DE <span className="text-[#e6ff2a]">AHORRO E IMPACTO</span>
          </h2>
          <p className="text-[#898a8e] max-w-xl mx-auto mt-2 text-base">
            Descubrí cuántos litros de agua y cuánto dinero podés recuperar en tu campo al eliminar el pisoteo y optimizar aplicaciones con Kairoo.
          </p>
        </div>

        <div className="bg-[#08282d] border border-[#e6ff2a]/20 rounded-2xl p-6 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Controls Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Hectares Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1]">
                  Superficie de tu lote (Hectáreas):
                </label>
                <span className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a] bg-[#0d3a41] px-4 py-1 rounded border border-[#e6ff2a]/30">
                  {hectares} Ha
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="2500"
                step="10"
                value={hectares}
                onChange={(e) => setHectares(Number(e.target.value))}
                className="w-full h-3 bg-[#0d3a41] rounded-lg appearance-none cursor-pointer accent-[#e6ff2a]"
              />
              <div className="flex justify-between text-xs text-[#898a8e] mt-1 font-mono">
                <span>20 Ha</span>
                <span>500 Ha</span>
                <span>1.000 Ha</span>
                <span>2.500 Ha</span>
              </div>
            </div>

            {/* Crop Selector Buttons */}
            <div>
              <label className="font-['Barlow_Condensed'] font-bold text-lg uppercase text-[#f7f6f1] block mb-3">
                Tipo de Cultivo:
              </label>
              <div className="grid grid-cols-2 gap-3">
                {Object.keys(cropData).map((key) => (
                  <button
                    key={key}
                    onClick={() => setCropType(key)}
                    className={`py-3 px-4 rounded-xl font-['Barlow_Condensed'] font-bold text-sm uppercase transition-all flex items-center justify-between border ${
                      cropType === key
                        ? 'bg-[#e6ff2a] text-[#08282d] border-[#e6ff2a] shadow-lg shadow-[#e6ff2a]/20'
                        : 'bg-[#0d3a41] text-[#f7f6f1] border-white/10 hover:border-[#e6ff2a]/40'
                    }`}
                  >
                    <span>{cropData[key].name}</span>
                    {cropType === key && <Sprout className="w-4 h-4 text-[#08282d]" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs text-[#898a8e] bg-[#0d3a41]/50 p-3 rounded-lg border border-white/5">
              💡 *Los cálculos contemplan el volumen hídrico ahorrado y la ganancia promedio por evitar la pérdida de rinde por pisoteo de maquinaria terrestre (~3.5%).
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-6 bg-[#0d3a41] border border-[#e6ff2a]/25 rounded-xl p-6 sm:p-8 flex flex-col gap-6 text-center lg:text-left">
            <div className="font-['Barlow_Condensed'] font-bold text-xs tracking-widest uppercase text-[#e6ff2a] border-b border-white/10 pb-3 flex items-center gap-2 justify-center lg:justify-start">
              <Calculator className="w-4 h-4 text-[#e6ff2a]" />
              ESTIMACIÓN EN TIEMPO REAL PARA {hectares} HA
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-[#e6ff2a] text-xs uppercase font-semibold mb-1 justify-center lg:justify-start">
                  <Droplets className="w-4 h-4" />
                  Agua Ahorrada
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#f7f6f1]">
                  {waterSavedLiters.toLocaleString('es-AR')} <span className="text-base font-normal text-[#898a8e]">Lts</span>
                </div>
              </div>

              <div className="bg-[#08282d] p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-[#e6ff2a] text-xs uppercase font-semibold mb-1 justify-center lg:justify-start">
                  <Sprout className="w-4 h-4" />
                  Rinde Recuperado
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-3xl sm:text-4xl text-[#f7f6f1]">
                  +{yieldTonsSaved} <span className="text-base font-normal text-[#898a8e]">Tn</span>
                </div>
              </div>
            </div>

            <div className="bg-[#e6ff2a]/10 border border-[#e6ff2a]/30 p-5 rounded-xl text-center">
              <div className="text-xs uppercase font-semibold text-[#898a8e] mb-1">
                Ahorro / Ganancia Estimada en {selectedCrop.name}
              </div>
              <div className="font-['Barlow_Condensed'] font-black text-4xl sm:text-5xl text-[#e6ff2a]">
                ~ USD ${moneySavedUSD.toLocaleString('es-AR')}
              </div>
              <div className="text-xs text-[#f7f6f1]/70 mt-1">
                Recupero financiero total por 0% compactación + optimización de insumos
              </div>
            </div>

            <a
              href={`https://wa.me/5493536563684?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#e6ff2a] text-[#08282d] font-['Barlow_Condensed'] font-extrabold text-base uppercase py-3.5 rounded-lg text-center hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#e6ff2a]/15"
            >
              <span>Pedir Presupuesto Para {hectares} Ha</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
