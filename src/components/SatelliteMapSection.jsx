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
  Grid3X3,
  TreePine,
  Crosshair,
  Activity,
} from 'lucide-react';

const LeafletEspinalMap = dynamic(() => import('./LeafletEspinalMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[540px] sm:h-[620px] rounded-2xl bg-[#08282d] border border-[#e6ff2a]/25 flex flex-col items-center justify-center text-[#f7f6f1] gap-3">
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
  const [scenarioMode, setScenarioMode] = useState('actual'); // actual | sin_control | post_control
  const [selectedLot, setSelectedLot] = useState(null);
  const [layers, setLayers] = useState({
    otbn: true,
    density: true,
    yolo: true,
    flight: true,
    mappingGrid: false,
  });

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const presets = [
    {
      id: 'cimarron',
      name: 'El Cimarrón · 400 Ha Modelo',
      sub: 'Dpto. Federal · 4 potreros + Monte Cat I',
      coords: '30°59′S 58°51′O',
    },
    {
      id: 'sanisidro',
      name: 'Aldea San Isidro · Caso E1',
      sub: 'Dpto. Federal · Acceso vs. fondo cerrado',
      coords: '30°54′S 58°39′O',
    },
    {
      id: 'regional',
      name: 'Región Federal & La Paz',
      sub: 'Espinal Entrerriano · 15,3% stock bovino',
      coords: '30°55′S 59°09′O',
    },
  ];

  const scenarioMetrics = {
    actual: {
      badge: 'RELEVAMIENTO T0 · ESTADO ACTUAL',
      badgeColor: 'text-[#e6ff2a] border-[#e6ff2a]/40 bg-[#e6ff2a]/10',
      weedCover: '42%',
      forage: '2.429 kg MS/ha',
      load: '0,40 EV/ha',
      applicable: '320 Ha (80%)',
      summary:
        'La IA diferencia renovales de espinillo y chilcas (en amarillo/naranja) del monte nativo maduro Cat I (en rojo), generando una prescripción focalizada.',
    },
    sin_control: {
      badge: 'PROYECCIÓN +3 AÑOS SIN CONTROL',
      badgeColor: 'text-red-300 border-red-500/45 bg-red-500/15',
      weedCover: '63%',
      forage: '1.450 kg MS/ha',
      load: '0,25 EV/ha',
      applicable: 'Lote cerrándose',
      summary:
        'Sin intervención oportuna, el espinillo avanza desde los bordes del monte, cierra los potreros internos, impide el paso del ganado y desploma el forraje.',
    },
    post_control: {
      badge: 'POST-CONTROL AEROMONTE · AÑO 1 (+77%)',
      badgeColor: 'text-[#2fd4ce] border-[#2fd4ce]/45 bg-[#2fd4ce]/15',
      weedCover: '8% remanente',
      forage: '4.302 kg MS/ha',
      load: '0,70 EV/ha (+76,8 EV)',
      applicable: '256 Ha recuperadas',
      summary:
        'Tras la aplicación focalizada con KING 100 (82% eficacia, Sabattini et al., 2019), el pastizal se recupera durante al menos 3 años y el monte Cat I permanece intacto.',
    },
  };

  const activeMetric = scenarioMetrics[scenarioMode];

  return (
    <section
      id="mapa-satelital"
      className="bg-[#08282d] bg-agtech-grid py-24 px-[5%] border-t border-[#e6ff2a]/15 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2fd4ce]/10 border border-[#2fd4ce]/35 rounded-full font-['Barlow_Condensed'] font-semibold text-xs tracking-[2px] uppercase text-[#2fd4ce] mb-3">
              <Satellite className="w-3.5 h-3.5" />
              VISOR SATELITAL PROFESIONAL · DETECCIÓN DE MALEZAS + MONTE NATIVO OTBN
            </div>
            <h2 className="font-['Barlow_Condensed'] font-black text-4xl sm:text-6xl uppercase tracking-tight leading-none">
              MAPEO SATELITAL <span className="text-[#e6ff2a]">DEL ESPINAL</span>
            </h2>
            <p className="text-[#9cb0b3] max-w-3xl mt-3 text-base leading-relaxed">
              Visualizá cómo AeroMonte distingue <strong className="text-[#e6ff2a]">renovales de espinillo y chilcas</strong>{' '}
              (detectados copa por copa con IA YOLO y mapa de densidad) frente al{' '}
              <strong className="text-red-400">monte nativo protegido Cat I (OTBN)</strong>, trazando la aplicación aérea
              únicamente en los sectores habilitados.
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
              Caminos OSM
            </button>
          </div>
        </div>

        {/* Presets Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {presets.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setActivePreset(p.id);
                setSelectedLot(null);
              }}
              className={`text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${
                activePreset === p.id
                  ? 'bg-[#0d3a41] border-[#e6ff2a] shadow-lg shadow-[#e6ff2a]/10'
                  : 'bg-[#0a3038] border-white/10 hover:border-[#e6ff2a]/40'
              }`}
            >
              <div className="flex items-start gap-3">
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
              </div>
              <span className="text-[10px] font-['Martian_Mono'] text-[#2fd4ce] shrink-0 hidden sm:inline">
                {p.coords}
              </span>
            </button>
          ))}
        </div>

        {/* Main GIS Workstation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Map Viewport + Telemetry HUD + Live Metrics Strip */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="relative">
              <LeafletEspinalMap
                activePreset={activePreset}
                basemap={basemap}
                layers={layers}
                scenarioMode={scenarioMode}
                onSelectLot={setSelectedLot}
              />

              {/* Top-Right Telemetry HUD Overlay */}
              <div className="pointer-events-none absolute top-3 right-3 z-[400] hidden sm:flex flex-col items-end gap-1.5">
                <div className="bg-[#08282d]/90 backdrop-blur-md border border-[#e6ff2a]/35 rounded-lg px-3 py-1.5 text-[10px] font-['Martian_Mono'] text-[#e6ff2a] shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#e6ff2a] animate-ping" />
                  <span>GSD 2,8 cm/px · DJI MAVIC 3M + YOLO</span>
                </div>
                <div className="bg-[#08282d]/85 backdrop-blur-md border border-white/15 rounded-lg px-3 py-1 text-[10px] font-['Martian_Mono'] text-[#c2d1d4] shadow-lg">
                  38 copas clasificadas · 24 núcleos densidad · EPSG:4326
                </div>
              </div>

              {/* Bottom-Left Density Gradient Scale Overlay */}
              <div className="pointer-events-none absolute bottom-6 left-3 z-[400] hidden sm:block bg-[#08282d]/90 backdrop-blur-md border border-white/15 rounded-xl px-3.5 py-2.5 shadow-xl">
                <div className="text-[9.5px] font-['Martian_Mono'] uppercase text-[#9cb0b3] mb-1.5">
                  Densidad de Renovales / Malezas
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#c2d1d4]">Baja</span>
                  <div className="w-36 h-2.5 rounded-full bg-gradient-to-r from-[#84cc16] via-[#e6ff2a] via-55% to-[#ef4444]" />
                  <span className="text-[10px] text-red-400 font-bold">Crítica (&gt;55%)</span>
                </div>
                <div className="flex items-center gap-3 mt-2 text-[10px] text-[#c2d1d4]">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 border border-[#e6ff2a] bg-[#e6ff2a]/25 inline-block" /> Espinillo
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 border border-orange-400 bg-orange-400/25 inline-block" /> Chilca
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 border border-red-500 bg-red-500/35 inline-block" /> Monte Cat I
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic Scenario Telemetry Bar */}
            <div className="bg-[#0d3a41] border border-[#e6ff2a]/25 rounded-xl p-4 sm:p-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-white/10">
                <span
                  className={`text-[11px] font-['Martian_Mono'] uppercase px-2.5 py-1 rounded-full border ${activeMetric.badgeColor}`}
                >
                  {activeMetric.badge}
                </span>
                <span className="text-xs text-[#9cb0b3] font-mono">
                  Lote modelo: 400 ha relevadas · 45 ha Cat I protegidas
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-3">
                <div className="bg-[#08282d] rounded-lg p-3 border border-white/5">
                  <div className="text-[10px] uppercase text-[#9cb0b3] font-semibold">Cobertura Malezas</div>
                  <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a]">
                    {activeMetric.weedCover}
                  </div>
                </div>
                <div className="bg-[#08282d] rounded-lg p-3 border border-white/5">
                  <div className="text-[10px] uppercase text-[#9cb0b3] font-semibold">Producción Forrajera</div>
                  <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#2fd4ce]">
                    {activeMetric.forage}
                  </div>
                </div>
                <div className="bg-[#08282d] rounded-lg p-3 border border-white/5">
                  <div className="text-[10px] uppercase text-[#9cb0b3] font-semibold">Carga Ganadera</div>
                  <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#f7f6f1]">
                    {activeMetric.load}
                  </div>
                </div>
                <div className="bg-[#08282d] rounded-lg p-3 border border-white/5">
                  <div className="text-[10px] uppercase text-[#9cb0b3] font-semibold">Zona Prescrita</div>
                  <div className="font-['Barlow_Condensed'] font-black text-2xl text-[#e6ff2a]">
                    {activeMetric.applicable}
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#c2d1d4] leading-relaxed">{activeMetric.summary}</p>
            </div>
          </div>

          {/* Right: GIS Control Deck & Technical Inspector */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            {/* 3-State Temporal Evolution Simulator */}
            <div className="bg-[#0d3a41] border border-[#e6ff2a]/35 rounded-2xl p-5 shadow-xl">
              <div className="flex items-center gap-2 font-['Barlow_Condensed'] font-bold text-xs tracking-[2px] uppercase text-[#e6ff2a] mb-2">
                <Sparkles className="w-4 h-4" />
                SIMULADOR DE EVOLUCIÓN DEL MONTE
              </div>
              <p className="text-xs text-[#9cb0b3] leading-relaxed mb-3.5">
                Cambiá el escenario temporal para ver en el mapa cómo avanza la invasión sin control frente a la
                recuperación tras aplicar con AeroMonte.
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => setScenarioMode('actual')}
                  className={`py-2.5 px-2 rounded-xl font-['Barlow_Condensed'] font-extrabold text-xs uppercase tracking-wide transition-all border ${
                    scenarioMode === 'actual'
                      ? 'bg-[#e6ff2a] text-[#08282d] border-[#e6ff2a]'
                      : 'bg-[#08282d] text-[#9cb0b3] border-white/10 hover:border-[#e6ff2a]/40'
                  }`}
                >
                  Actual (T0)
                </button>
                <button
                  onClick={() => setScenarioMode('sin_control')}
                  className={`py-2.5 px-2 rounded-xl font-['Barlow_Condensed'] font-extrabold text-xs uppercase tracking-wide transition-all border ${
                    scenarioMode === 'sin_control'
                      ? 'bg-red-500 text-white border-red-400'
                      : 'bg-[#08282d] text-red-300 border-red-500/25 hover:border-red-400/60'
                  }`}
                >
                  Sin Control
                </button>
                <button
                  onClick={() => setScenarioMode('post_control')}
                  className={`py-2.5 px-2 rounded-xl font-['Barlow_Condensed'] font-extrabold text-xs uppercase tracking-wide transition-all border ${
                    scenarioMode === 'post_control'
                      ? 'bg-[#2fd4ce] text-[#08282d] border-[#2fd4ce]'
                      : 'bg-[#08282d] text-[#2fd4ce] border-[#2fd4ce]/25 hover:border-[#2fd4ce]/60'
                  }`}
                >
                  Post-Control
                </button>
              </div>
            </div>

            {/* 5 Toggleable GIS Layers */}
            <div className="bg-[#0d3a41] border border-white/10 rounded-2xl p-5 shadow-xl">
              <div className="font-['Barlow_Condensed'] font-bold text-xs tracking-[2px] uppercase text-[#e6ff2a] mb-3.5 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                CAPAS GIS & VISIÓN ARTIFICIAL
              </div>

              <div className="space-y-2">
                {[
                  {
                    key: 'otbn',
                    icon: <Layers className="w-4 h-4 text-[#e6ff2a]" />,
                    title: 'Zonificación OTBN + Buffer 30 m',
                    sub: 'Cat I Roja (exclusión), II Amarilla, III Verde',
                  },
                  {
                    key: 'density',
                    icon: <Flame className="w-4 h-4 text-orange-400" />,
                    title: 'Mapa de Densidad de Malezas (24)',
                    sub: 'Gradiente de invasión desde bordes del monte',
                  },
                  {
                    key: 'yolo',
                    icon: <ScanSearch className="w-4 h-4 text-[#2fd4ce]" />,
                    title: 'Detección IA YOLO por Copa (38)',
                    sub: 'Clasifica espinillo, chilca y monte adulto',
                  },
                  {
                    key: 'flight',
                    icon: <Navigation className="w-4 h-4 text-[#e6ff2a]" />,
                    title: 'Ruta Focalizada KING 100',
                    sub: 'Aplica solo en focos habilitados (320 ha)',
                  },
                  {
                    key: 'mappingGrid',
                    icon: <Grid3X3 className="w-4 h-4 text-[#2fd4ce]" />,
                    title: 'Grilla Ortomosaico DJI Mavic 3M',
                    sub: 'Barrido fotogramétrico inicial (400 ha)',
                  },
                ].map((l) => (
                  <button
                    key={l.key}
                    onClick={() => toggleLayer(l.key)}
                    className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2.5 ${
                      layers[l.key]
                        ? 'bg-[#08282d] border-[#e6ff2a]/40'
                        : 'bg-[#08282d]/40 border-white/5 opacity-55'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {l.icon}
                      <div>
                        <div className="text-xs font-bold text-[#f7f6f1]">{l.title}</div>
                        <div className="text-[10.5px] text-[#9cb0b3]">{l.sub}</div>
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
            </div>

            {/* Technical Lot Inspector */}
            {selectedLot ? (
              <div className="bg-[#0d3a41] border border-[#e6ff2a]/55 rounded-2xl p-5 shadow-xl space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-['Martian_Mono'] uppercase text-[#e6ff2a]">
                    FICHA GIS · {selectedLot.otbnLabel}
                  </span>
                  <button
                    onClick={() => setSelectedLot(null)}
                    className="text-[10px] font-mono text-[#9cb0b3] hover:text-white"
                  >
                    Cerrar ✕
                  </button>
                </div>
                <div className="font-['Barlow_Condensed'] font-extrabold text-xl uppercase text-[#f7f6f1] leading-tight">
                  {selectedLot.name}
                </div>

                {/* Coverage bar */}
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-[#9cb0b3]">Cobertura leñosa detectada</span>
                    <strong className="font-mono text-[#e6ff2a]">{selectedLot.weedPct}%</strong>
                  </div>
                  <div className="w-full h-2 bg-[#08282d] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        selectedLot.otbn === 'roja'
                          ? 'bg-red-500'
                          : selectedLot.weedPct > 45
                          ? 'bg-orange-400'
                          : 'bg-[#e6ff2a]'
                      }`}
                      style={{ width: `${selectedLot.weedPct}%` }}
                    />
                  </div>
                </div>

                <div className="text-xs space-y-1.5 text-[#c2d1d4]">
                  <div>
                    <strong className="text-[#f7f6f1]">Especie:</strong> <em>{selectedLot.species}</em>
                  </div>
                  <div>
                    <strong className="text-[#f7f6f1]">Acceso:</strong> {selectedLot.access}
                  </div>
                  <div>
                    <strong className="text-[#2fd4ce]">Impacto:</strong> {selectedLot.savings}
                  </div>
                </div>

                <div className="bg-[#08282d] p-3 rounded-lg border border-white/10 text-xs text-[#f7f6f1]">
                  <strong className="text-[#e6ff2a]">Prescripción:</strong> {selectedLot.action}
                </div>
              </div>
            ) : (
              <div className="bg-[#0d3a41]/75 border border-white/10 rounded-xl p-4 text-xs text-[#9cb0b3] flex items-start gap-2.5">
                <ShieldAlert className="w-4 h-4 text-[#e6ff2a] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#f7f6f1]">Hacé clic en cualquier potrero o foco YOLO</strong> para abrir su
                  ficha técnica GIS. Polígonos OTBN referenciales ilustrativos; no reemplazan dictamen oficial.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 3-Step Visual Conceptual Explainer (Why this map matters for the defense) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-[#0d3a41]/80 border border-white/10 rounded-xl p-4 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-[#e6ff2a]/10 text-[#e6ff2a] shrink-0">
              <Crosshair className="w-5 h-5" />
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-extrabold text-base uppercase text-[#f7f6f1]">
                1. Detección IA por Especie y Copa
              </div>
              <p className="text-xs text-[#9cb0b3] mt-1 leading-relaxed">
                A diferencia de un mapa de verdor genérico (NDVI), YOLO identifica si se trata de{' '}
                <em>Vachellia caven</em>, chilca o un árbol nativo maduro.
              </p>
            </div>
          </div>

          <div className="bg-[#0d3a41]/80 border border-white/10 rounded-xl p-4 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-red-500/15 text-red-400 shrink-0">
              <TreePine className="w-5 h-5" />
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-extrabold text-base uppercase text-[#f7f6f1]">
                2. Protección Automática del Monte Cat I
              </div>
              <p className="text-xs text-[#9cb0b3] mt-1 leading-relaxed">
                El cruce espacial con la Ley 10.284 crea un buffer de 30 m y bloquea el vuelo de aplicación sobre áreas
                rojas de conservación.
              </p>
            </div>
          </div>

          <div className="bg-[#0d3a41]/80 border border-white/10 rounded-xl p-4 flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-[#2fd4ce]/15 text-[#2fd4ce] shrink-0">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="font-['Barlow_Condensed'] font-extrabold text-base uppercase text-[#f7f6f1]">
                3. Aplicación Focalizada en Sectores Cerrados
              </div>
              <p className="text-xs text-[#9cb0b3] mt-1 leading-relaxed">
                El KING 100 llega a los fondos intransitables para el mosquito, reduciendo el consumo de herbicida al
                tratar únicamente los focos detectados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
