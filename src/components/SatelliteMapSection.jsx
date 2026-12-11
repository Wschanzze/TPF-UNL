'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import {
  Satellite,
  Layers,
  ScanSearch,
  Flame,
  Navigation,
  MapPin,
  Sparkles,
  ShieldAlert,
  Map as MapIcon,
} from 'lucide-react';

const LeafletEspinalMap = dynamic(() => import('./LeafletEspinalMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] sm:h-[580px] rounded-2xl bg-[#08282d] border border-[#e6ff2a]/25 flex flex-col items-center justify-center text-[#f7f6f1] gap-3">
      <Satellite className="w-8 h-8 text-[#e6ff2a] animate-pulse" />
      <span className="text-xs font-['Martian_Mono'] uppercase tracking-wider text-[#9cb0b3]">
        Cargando visor satelital de Entre Ríos...
      </span>
    </div>
  ),
});

export default function SatelliteMapSection() {
  const [activePreset, setActivePreset] = useState('cimarron');
  const [basemap, setBasemap] = useState('satellite');
  const [postControl, setPostControl] = useState(false);
  const [selectedLot, setSelectedLot] = useState(null);
  const [layers, setLayers] = useState({
    otbn: true,
    density: true,
    yolo: true,
    flight: true,
  });

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const presets = [
    {
      id: 'cimarron',
      name: 'El Cimarrón (400 ha modelo)',
      sub: 'Dpto. Federal · Trabajo tipo TFC',
    },
    {
      id: 'sanisidro',
      name: 'Aldea San Isidro (Caso E1)',
      sub: 'Dpto. Federal · Acceso vs fondo cerrado',
    },
    {
      id: 'regional',
      name: 'Región Federal y La Paz',
      sub: 'Vista Espinal · 15,3% stock bovino ER',
    },
  ];

  return (
    <section
      id="mapa-satelital"
      className="bg-[#08282d] bg-agtech-grid py-24 px-[5%] border-t border-[#e6ff2a]/15 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2fd4ce]/10 border border-[#2fd4ce]/35 rounded-full font-['Barlow_Condensed'] font-semibold text-xs tracking-[2px] uppercase text-[#2fd4ce] mb-3">
              <Satellite className="w-3.5 h-3.5" />
              VISOR SATELITAL REAL · GIS + YOLO + OTBN
            </div>
            <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight leading-none">
              MAPEO SATELITAL <span className="text-[#e6ff2a]">DEL ESPINAL</span>
            </h2>
            <p className="text-[#9cb0b3] max-w-2xl mt-3 text-base leading-relaxed">
              Explorá sobre imágenes satelitales reales de <strong className="text-[#f7f6f1]">Federal y La Paz</strong>{' '}
              la detección de <em>Vachellia caven</em> (espinillo), el mapa de densidad de renovales, la exclusión
              automática de Zona Roja OTBN y la ruta focalizada del dron <strong className="text-[#e6ff2a]">KING 100</strong>.
            </p>
          </div>

          {/* Basemap toggle */}
          <div className="flex items-center gap-2 bg-[#0d3a41] p-1.5 rounded-xl border border-white/10 w-fit shrink-0">
            <button
              onClick={() => setBasemap('satellite')}
              className={`px-3.5 py-2 rounded-lg text-xs font-['Barlow_Condensed'] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                basemap === 'satellite'
                  ? 'bg-[#e6ff2a] text-[#08282d]'
                  : 'text-[#9cb0b3] hover:text-[#f7f6f1]'
              }`}
            >
              <Satellite className="w-3.5 h-3.5" />
              Satelital Esri
            </button>
            <button
              onClick={() => setBasemap('streets')}
              className={`px-3.5 py-2 rounded-lg text-xs font-['Barlow_Condensed'] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all ${
                basemap === 'streets'
                  ? 'bg-[#e6ff2a] text-[#08282d]'
                  : 'text-[#9cb0b3] hover:text-[#f7f6f1]'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              Mapa Caminos
            </button>
          </div>
        </div>

        {/* Presets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {presets.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setActivePreset(p.id);
                setSelectedLot(null);
              }}
              className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                activePreset === p.id
                  ? 'bg-[#0d3a41] border-[#e6ff2a] shadow-lg shadow-[#e6ff2a]/10'
                  : 'bg-[#0a3038] border-white/10 hover:border-[#e6ff2a]/40'
              }`}
            >
              <div
                className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                  activePreset === p.id
                    ? 'bg-[#e6ff2a] text-[#08282d]'
                    : 'bg-[#08282d] text-[#e6ff2a] border border-white/10'
                }`}
              >
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="font-['Barlow_Condensed'] font-extrabold text-lg uppercase text-[#f7f6f1] leading-tight">
                  {p.name}
                </div>
                <div className="text-xs text-[#9cb0b3] mt-0.5">{p.sub}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Map + Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <LeafletEspinalMap
              activePreset={activePreset}
              basemap={basemap}
              layers={layers}
              postControl={postControl}
              onSelectLot={setSelectedLot}
            />

            {/* Metrics Bar */}
            <div className="mt-4 bg-[#0d3a41] border border-[#e6ff2a]/20 rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold">Superficie Relevada</div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#f7f6f1]">400 Ha</div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold">Aplicable Legal (80%)</div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a]">320 Ha</div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold">Excluido Cat I Roja</div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-red-400">45 Ha</div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-[#9cb0b3] font-semibold">
                  {postControl ? 'Forraje Post-Control' : 'Potencial Recuperable'}
                </div>
                <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#2fd4ce]">
                  {postControl ? '4.302 kg MS/ha' : '+76,8 EV/año'}
                </div>
              </div>
            </div>
          </div>

          {/* Right Controls */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* Before / After Toggle */}
            <div className="bg-[#0d3a41] border border-[#e6ff2a]/30 rounded-2xl p-5 shadow-xl">
              <div className="flex items-center gap-2 font-['Barlow_Condensed'] font-bold text-xs tracking-[2px] uppercase text-[#e6ff2a] mb-2">
                <Sparkles className="w-4 h-4" />
                SIMULACIÓN MULTITEMPORAL
              </div>
              <p className="text-xs text-[#9cb0b3] leading-relaxed mb-3.5">
                Compará el lote con invasión de espinillo frente al escenario post-control (82% de control, +77% de
                forraje según <strong className="text-[#f7f6f1]">Sabattini et al., 2019</strong>).
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setPostControl(false)}
                  className={`py-2.5 px-3 rounded-xl font-['Barlow_Condensed'] font-extrabold text-xs uppercase tracking-wider transition-all border ${
                    !postControl
                      ? 'bg-[#e6ff2a] text-[#08282d] border-[#e6ff2a]'
                      : 'bg-[#08282d] text-[#9cb0b3] border-white/10 hover:border-[#e6ff2a]/40'
                  }`}
                >
                  Antes (Renoval)
                </button>
                <button
                  onClick={() => setPostControl(true)}
                  className={`py-2.5 px-3 rounded-xl font-['Barlow_Condensed'] font-extrabold text-xs uppercase tracking-wider transition-all border ${
                    postControl
                      ? 'bg-[#2fd4ce] text-[#08282d] border-[#2fd4ce]'
                      : 'bg-[#08282d] text-[#9cb0b3] border-white/10 hover:border-[#2fd4ce]/40'
                  }`}
                >
                  Post-Control (+77%)
                </button>
              </div>
            </div>

            {/* Layer Toggles */}
            <div className="bg-[#0d3a41] border border-white/10 rounded-2xl p-5 shadow-xl">
              <div className="font-['Barlow_Condensed'] font-bold text-xs tracking-[2px] uppercase text-[#e6ff2a] mb-3.5 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                CAPAS GIS ACTIVAS
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    key: 'otbn',
                    icon: <Layers className="w-4 h-4 text-[#e6ff2a]" />,
                    title: 'Zonificación OTBN (Ley 10.284)',
                    sub: 'Categorías Roja, Amarilla y Verde',
                  },
                  {
                    key: 'density',
                    icon: <Flame className="w-4 h-4 text-orange-400" />,
                    title: 'Mapa de Densidad Espinillo',
                    sub: 'Concentración de cobertura arbustiva',
                  },
                  {
                    key: 'yolo',
                    icon: <ScanSearch className="w-4 h-4 text-[#2fd4ce]" />,
                    title: 'Detecciones IA (YOLO)',
                    sub: 'Cajas de detección Vachellia caven',
                  },
                  {
                    key: 'flight',
                    icon: <Navigation className="w-4 h-4 text-[#e6ff2a]" />,
                    title: 'Ruta Focalizada KING 100',
                    sub: 'Excluye automáticamente Zona Roja',
                  },
                ].map((l) => (
                  <button
                    key={l.key}
                    onClick={() => toggleLayer(l.key)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      layers[l.key]
                        ? 'bg-[#08282d] border-[#e6ff2a]/40'
                        : 'bg-[#08282d]/40 border-white/5 opacity-55'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {l.icon}
                      <div>
                        <div className="text-xs font-bold text-[#f7f6f1]">{l.title}</div>
                        <div className="text-[11px] text-[#9cb0b3]">{l.sub}</div>
                      </div>
                    </div>
                    <span
                      className={`w-3 h-3 rounded-full shrink-0 ${
                        layers[l.key] ? 'bg-[#e6ff2a] shadow-[0_0_8px_#e6ff2a]' : 'bg-white/20'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-[11px] font-semibold">
                <div className="flex items-center gap-1.5 text-red-400">
                  <span className="w-2.5 h-2.5 rounded bg-red-500" /> Cat I Roja
                </div>
                <div className="flex items-center gap-1.5 text-yellow-400">
                  <span className="w-2.5 h-2.5 rounded bg-yellow-400" /> Cat II Amar.
                </div>
                <div className="flex items-center gap-1.5 text-green-400">
                  <span className="w-2.5 h-2.5 rounded bg-green-500" /> Cat III Verde
                </div>
              </div>
            </div>

            {/* Selected Lot or Legal Note */}
            {selectedLot ? (
              <div className="bg-[#0d3a41] border border-[#e6ff2a]/50 rounded-xl p-4">
                <div className="text-[10px] font-['Martian_Mono'] uppercase text-[#e6ff2a]">
                  {selectedLot.otbnLabel}
                </div>
                <div className="font-['Barlow_Condensed'] font-extrabold text-lg uppercase text-[#f7f6f1] mt-0.5">
                  {selectedLot.name}
                </div>
                <p className="text-xs text-[#9cb0b3] mt-1 leading-relaxed">
                  <strong className="text-[#f7f6f1]">{selectedLot.areaHa} ha</strong> ({selectedLot.applicableHa} ha
                  aplicables). {selectedLot.action}
                </p>
              </div>
            ) : (
              <div className="bg-[#0d3a41]/70 border border-white/10 rounded-xl p-3.5 text-xs text-[#9cb0b3] flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#e6ff2a] shrink-0 mt-0.5" />
                <span>
                  Hacé clic en cualquier potrero o foco YOLO. Capa OTBN referencial ilustrativa; no reemplaza el
                  dictamen de la autoridad ambiental provincial.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
