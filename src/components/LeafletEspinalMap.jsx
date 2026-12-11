'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

const PRESETS = {
  cimarron: {
    center: [-30.9852, -58.8548],
    zoom: 14,
  },
  sanisidro: {
    center: [-30.9065, -58.6555],
    zoom: 14,
  },
  regional: {
    center: [-30.92, -59.15],
    zoom: 9,
  },
};

// Organic ranch lots (400 ha model in El Cimarrón + 290 ha in Aldea San Isidro)
const CIMARRON_LOTS = [
  {
    id: 'potrero-norte',
    name: 'Potrero Norte — Pastizal c/ avance temprano',
    otbn: 'verde',
    otbnLabel: 'Categoría III · Verde',
    areaHa: 145,
    applicableHa: 130,
    weedPct: 31,
    access: 'Acceso por camino rural (borde norte)',
    species: 'Vachellia caven (renoval joven 1,2–1,8 m)',
    status: 'Intervención habilitada',
    savings: 'Ahorro ~34% herbicida vs. cobertura total',
    action: 'Aplicación focalizada KING 100 sobre 130 ha con receta agronómica.',
    coords: [
      [-30.9752, -58.8658],
      [-30.975, -58.854],
      [-30.9756, -58.8442],
      [-30.9828, -58.844],
      [-30.9838, -58.8548],
      [-30.9844, -58.8656],
    ],
  },
  {
    id: 'potrero-este',
    name: 'Potrero Centro-Este — Foco crítico cerrado',
    otbn: 'amarilla',
    otbnLabel: 'Categoría II · Amarilla',
    areaHa: 135,
    applicableHa: 120,
    weedPct: 54,
    access: 'Sin acceso para mosquito terrestre (canopia cerrada)',
    species: 'Vachellia caven denso + chilcas (Baccharis spp.)',
    status: 'Manejo sustentable autorizable',
    savings: 'Única alternativa rentable sin compactar suelo',
    action: 'Plan de raleo químico selectivo aéreo ante autoridad provincial.',
    coords: [
      [-30.9838, -58.8548],
      [-30.9828, -58.844],
      [-30.9895, -58.8438],
      [-30.9948, -58.8446],
      [-30.9946, -58.8556],
      [-30.9888, -58.8552],
    ],
  },
  {
    id: 'potrero-suroeste',
    name: 'Potrero Fondo Sur — Sector alejado sin control',
    otbn: 'amarilla',
    otbnLabel: 'Categoría II · Amarilla',
    areaHa: 75,
    applicableHa: 70,
    weedPct: 41,
    access: 'Sector de fondo (nunca intervenido previamente)',
    species: 'Renovales de espinillo en expansión (1,7–2,3 m)',
    status: 'Manejo sustentable autorizable',
    savings: 'Recupera ~56 ha efectivas de pastizal natural',
    action: 'Prescripción aérea selectiva respetando borde del monte Cat I.',
    coords: [
      [-30.9888, -58.8656],
      [-30.9888, -58.8552],
      [-30.9946, -58.8556],
      [-30.9948, -58.8658],
    ],
  },
  {
    id: 'clausura-monte',
    name: 'Monte Nativo Clausura — Reserva Intocable',
    otbn: 'roja',
    otbnLabel: 'Categoría I · Roja',
    areaHa: 45,
    applicableHa: 0,
    weedPct: 82,
    access: 'Bosque nativo maduro · Buffer de seguridad 30 m',
    species: 'Ñandubay (Prosopis affinis), algarrobo y espinillo adulto',
    status: 'PROHIBIDO INTERVENIR (Ley 26.331 / 10.284)',
    savings: '0% riesgo de infracción o acta ambiental',
    action: 'Excluido automáticamente del vuelo de aplicación KING 100.',
    coords: [
      [-30.9844, -58.8656],
      [-30.9838, -58.856],
      [-30.9862, -58.8548],
      [-30.9888, -58.8552],
      [-30.9888, -58.8656],
    ],
  },
];

// Protective buffer & rural road / water stream context for realism
const BUFFER_ZONE_ROJA = [
  [-30.9838, -58.8662],
  [-30.9832, -58.8554],
  [-30.986, -58.8541],
  [-30.9894, -58.8546],
  [-30.9894, -58.8662],
];

const SAN_ISIDRO_LOTS = [
  {
    id: 'si-borde',
    name: 'Lote Acceso Camino — Control manual previo',
    otbn: 'verde',
    otbnLabel: 'Categoría III · Verde',
    areaHa: 110,
    applicableHa: 85,
    weedPct: 24,
    access: 'Fácil acceso por camino vecinal (controlado c/ Togar)',
    species: 'Rebrotes post-corte de Vachellia caven',
    status: 'Intervención habilitada',
    savings: 'Evita aplicaciones innecesarias en el 23% limpio',
    action: 'Seguimiento multitemporal con DJI Mavic 3M.',
    coords: [
      [-30.898, -58.664],
      [-30.898, -58.647],
      [-30.905, -58.647],
      [-30.905, -58.664],
    ],
  },
  {
    id: 'si-fondo',
    name: 'Lote Fondo Arroyo — Renoval cerrado',
    otbn: 'amarilla',
    otbnLabel: 'Categoría II · Amarilla',
    areaHa: 140,
    applicableHa: 115,
    weedPct: 56,
    access: 'Difícil acceso (sectores internos cerrados)',
    species: 'Vachellia caven denso + renovales mixtos',
    status: 'Manejo sustentable autorizable',
    savings: 'Cuantificación exacta vs. estimación "a ojo"',
    action: 'Aplicación aérea selectiva previo plan aprobado.',
    coords: [
      [-30.905, -58.664],
      [-30.905, -58.647],
      [-30.913, -58.647],
      [-30.913, -58.664],
    ],
  },
  {
    id: 'si-galeria',
    name: 'Bosque en Galería — Resguardo Hídrico',
    otbn: 'roja',
    otbnLabel: 'Categoría I · Roja',
    areaHa: 40,
    applicableHa: 0,
    weedPct: 85,
    access: 'Curso de agua · Resguardo obligatorio Ley 11.178',
    species: 'Bosque nativo de galería protegido',
    status: 'PROHIBIDO INTERVENIR',
    savings: 'Cumplimiento estricto distancias de resguardo',
    action: 'Bloqueo total de boquillas en área de amortiguamiento.',
    coords: [
      [-30.913, -58.664],
      [-30.913, -58.647],
      [-30.9168, -58.647],
      [-30.9168, -58.664],
    ],
  },
];

// Dense multi-tier weed invasion heatmap clusters (organic spread from forest edges into pastures)
const DENSITY_CLUSTERS = [
  // El Cimarrón — Potrero Norte (invasion advancing from east & south monte border)
  { lat: -30.9772, lng: -58.862, radius: 130, level: 'baja', pct: 18, treated: true, label: 'Rebrote incipiente · 18%' },
  { lat: -30.9786, lng: -58.8585, radius: 175, level: 'media', pct: 32, treated: true, label: 'Foco N1 · 32% cobertura' },
  { lat: -30.9818, lng: -58.8615, radius: 165, level: 'media', pct: 36, treated: true, label: 'Borde de avance desde Cat I · 36%' },
  { lat: -30.9776, lng: -58.8515, radius: 190, level: 'alta', pct: 44, treated: true, label: 'Foco N2 · 44% espinillo' },
  { lat: -30.9812, lng: -58.8482, radius: 215, level: 'alta', pct: 47, treated: true, label: 'Foco N3 · 47% cobertura' },
  { lat: -30.9794, lng: -58.8458, radius: 140, level: 'media', pct: 34, treated: true, label: 'Corredor este · 34%' },

  // El Cimarrón — Potrero Centro-Este (critical dense espinillo + chilca zone)
  { lat: -30.9854, lng: -58.8518, radius: 210, level: 'critica', pct: 58, treated: true, label: 'Foco crítico E1 · 58% cobertura' },
  { lat: -30.9866, lng: -58.8468, radius: 235, level: 'critica', pct: 61, treated: true, label: 'Foco crítico E2 · 61% cobertura' },
  { lat: -30.9895, lng: -58.851, radius: 225, level: 'critica', pct: 55, treated: true, label: 'Renoval cerrado E3 · 55%' },
  { lat: -30.9918, lng: -58.8468, radius: 195, level: 'alta', pct: 49, treated: true, label: 'Foco E4 · 49% espinillo + chilca' },
  { lat: -30.9932, lng: -58.8525, radius: 180, level: 'alta', pct: 45, treated: true, label: 'Foco E5 · 45% cobertura' },
  { lat: -30.9882, lng: -58.8456, radius: 145, level: 'alta', pct: 48, treated: true, label: 'Manchón leñoso · 48%' },

  // El Cimarrón — Potrero Fondo Sur (uncontrolled interior spread)
  { lat: -30.9906, lng: -58.8622, radius: 175, level: 'alta', pct: 44, treated: true, label: 'Fondo Sur S1 · 44% cobertura' },
  { lat: -30.9926, lng: -58.8588, radius: 190, level: 'media', pct: 38, treated: true, label: 'Fondo Sur S2 · 38% cobertura' },
  { lat: -30.9934, lng: -58.8634, radius: 145, level: 'media', pct: 35, treated: true, label: 'Rincón sur · 35% renoval' },

  // El Cimarrón — Monte Nativo Cat I (Protected dense forest canopy — never treated)
  { lat: -30.9858, lng: -58.8625, radius: 165, level: 'protegida', pct: 84, treated: false, label: 'Monte Nativo Cat I · Protegido (84%)' },
  { lat: -30.9872, lng: -58.8584, radius: 170, level: 'protegida', pct: 80, treated: false, label: 'Monte Nativo Cat I · Intocable (80%)' },
  { lat: -30.9866, lng: -58.8606, radius: 120, level: 'protegida', pct: 88, treated: false, label: 'Núcleo bosque maduro Cat I' },

  // Aldea San Isidro clusters
  { lat: -30.9008, lng: -58.659, radius: 155, level: 'baja', pct: 21, treated: true, label: 'Rebrote post-corte · 21%' },
  { lat: -30.9022, lng: -58.6515, radius: 170, level: 'media', pct: 29, treated: true, label: 'Borde camino · 29%' },
  { lat: -30.9078, lng: -58.6602, radius: 220, level: 'critica', pct: 58, treated: true, label: 'Fondo cerrado · 58%' },
  { lat: -30.9096, lng: -58.6535, radius: 235, level: 'critica', pct: 55, treated: true, label: 'Espinillo denso · 55%' },
  { lat: -30.9114, lng: -58.6585, radius: 185, level: 'alta', pct: 49, treated: true, label: 'Renoval cercano al arroyo · 49%' },
  { lat: -30.9148, lng: -58.6555, radius: 175, level: 'protegida', pct: 86, treated: false, label: 'Bosque en galería Cat I · Protegido' },
];

// High-density micro YOLO detections (individual canopies detected by computer vision)
const MICRO_YOLO_DETECTIONS = [
  // Potrero Norte (Vachellia caven joven + chilcas)
  { lat: -30.9768, lng: -58.8628, cls: 'espinillo', conf: '92%', size: 14, legal: true },
  { lat: -30.9781, lng: -58.8594, cls: 'espinillo', conf: '95%', size: 18, legal: true },
  { lat: -30.9794, lng: -58.8572, cls: 'chilca', conf: '88%', size: 15, legal: true },
  { lat: -30.9814, lng: -58.8622, cls: 'espinillo', conf: '93%', size: 17, legal: true },
  { lat: -30.9822, lng: -58.8596, cls: 'espinillo', conf: '91%', size: 16, legal: true },
  { lat: -30.9772, lng: -58.8528, cls: 'espinillo', conf: '96%', size: 20, legal: true },
  { lat: -30.9786, lng: -58.8495, cls: 'espinillo', conf: '94%', size: 19, legal: true },
  { lat: -30.9806, lng: -58.8508, cls: 'chilca', conf: '89%', size: 15, legal: true },
  { lat: -30.9818, lng: -58.8472, cls: 'espinillo', conf: '95%', size: 20, legal: true },
  { lat: -30.9798, lng: -58.8454, cls: 'espinillo', conf: '91%', size: 16, legal: true },

  // Potrero Centro-Este (dense woody encroachment)
  { lat: -30.9846, lng: -58.853, cls: 'espinillo', conf: '96%', size: 22, legal: true },
  { lat: -30.9854, lng: -58.8504, cls: 'espinillo', conf: '95%', size: 22, legal: true },
  { lat: -30.9862, lng: -58.8476, cls: 'espinillo', conf: '97%', size: 24, legal: true },
  { lat: -30.9875, lng: -58.8522, cls: 'chilca', conf: '90%', size: 18, legal: true },
  { lat: -30.9882, lng: -58.8488, cls: 'espinillo', conf: '94%', size: 22, legal: true },
  { lat: -30.9896, lng: -58.8458, cls: 'espinillo', conf: '93%', size: 20, legal: true },
  { lat: -30.9902, lng: -58.8526, cls: 'espinillo', conf: '95%', size: 21, legal: true },
  { lat: -30.9912, lng: -58.8498, cls: 'chilca', conf: '91%', size: 18, legal: true },
  { lat: -30.9922, lng: -58.8464, cls: 'espinillo', conf: '94%', size: 20, legal: true },
  { lat: -30.9935, lng: -58.8534, cls: 'espinillo', conf: '92%', size: 19, legal: true },
  { lat: -30.9936, lng: -58.8486, cls: 'espinillo', conf: '93%', size: 18, legal: true },

  // Potrero Fondo Sur
  { lat: -30.9901, lng: -58.8634, cls: 'espinillo', conf: '94%', size: 19, legal: true },
  { lat: -30.9912, lng: -58.8608, cls: 'espinillo', conf: '93%', size: 20, legal: true },
  { lat: -30.9924, lng: -58.8576, cls: 'chilca', conf: '89%', size: 16, legal: true },
  { lat: -30.9936, lng: -58.8618, cls: 'espinillo', conf: '92%', size: 18, legal: true },
  { lat: -30.9932, lng: -58.8644, cls: 'espinillo', conf: '90%', size: 16, legal: true },

  // Monte Nativo Cat I (detected as native mature trees — EXCLUDED)
  { lat: -30.9852, lng: -58.8636, cls: 'monte', conf: '98%', size: 24, legal: false },
  { lat: -30.9858, lng: -58.8602, cls: 'monte', conf: '97%', size: 26, legal: false },
  { lat: -30.9874, lng: -58.863, cls: 'monte', conf: '98%', size: 24, legal: false },
  { lat: -30.9876, lng: -58.8578, cls: 'monte', conf: '96%', size: 22, legal: false },

  // San Isidro micro detections
  { lat: -30.9006, lng: -58.6602, cls: 'espinillo', conf: '91%', size: 16, legal: true },
  { lat: -30.9022, lng: -58.6524, cls: 'chilca', conf: '88%', size: 16, legal: true },
  { lat: -30.9072, lng: -58.6608, cls: 'espinillo', conf: '96%', size: 22, legal: true },
  { lat: -30.9086, lng: -58.6565, cls: 'espinillo', conf: '95%', size: 22, legal: true },
  { lat: -30.9102, lng: -58.6518, cls: 'espinillo', conf: '94%', size: 21, legal: true },
  { lat: -30.9116, lng: -58.6584, cls: 'espinillo', conf: '93%', size: 20, legal: true },
  { lat: -30.9146, lng: -58.658, cls: 'monte', conf: '98%', size: 24, legal: false },
  { lat: -30.915, lng: -58.652, cls: 'monte', conf: '97%', size: 24, legal: false },
];

// Key well-spaced callout badges for presentation clarity
const FEATURED_YOLO_CALLOUTS = [
  {
    lat: -30.9776,
    lng: -58.8512,
    conf: '96%',
    species: 'Vachellia caven',
    shortTag: 'V. caven 96%',
    expandTag: 'AVANCE · V. CAVEN',
    height: '1,6 m',
    canopy: '4,2 m²',
    zone: 'Cat III · Aplicable',
    legal: true,
  },
  {
    lat: -30.9844,
    lng: -58.8462,
    conf: '97%',
    species: 'Foco crítico espinillo',
    shortTag: 'Foco crítico 97%',
    expandTag: 'CRÍTICO >60%',
    height: '2,2 m',
    canopy: '8,6 m²',
    zone: 'Cat II · Plan autorizable',
    legal: true,
  },
  {
    lat: -30.9926,
    lng: -58.8466,
    conf: '91%',
    species: 'Renoval + chilca',
    shortTag: 'Chilca + renoval 91%',
    expandTag: 'CIERRE +45%',
    height: '1,9 m',
    canopy: '6,1 m²',
    zone: 'Cat II · Aplicación selectiva',
    legal: true,
  },
  {
    lat: -30.9928,
    lng: -58.8628,
    conf: '94%',
    species: 'Espinillo fondo cerrado',
    shortTag: 'Fondo cerrado 94%',
    expandTag: 'FONDO CERRADO',
    height: '2,0 m',
    canopy: '5,8 m²',
    zone: 'Cat II · Sin acceso terrestre',
    legal: true,
  },
  {
    lat: -30.9866,
    lng: -58.8622,
    conf: '98%',
    species: 'Monte nativo maduro',
    shortTag: 'MONTE CAT I · EXCLUIDO',
    expandTag: 'MONTE CAT I · EXCLUIDO',
    height: '5,1 m',
    canopy: '19,4 m²',
    zone: 'Cat I · EXCLUIDO',
    legal: false,
  },
  {
    lat: -30.9088,
    lng: -58.6558,
    conf: '95%',
    species: 'Vachellia caven denso',
    shortTag: 'V. caven 95%',
    expandTag: 'AVANCE DENSO',
    height: '2,1 m',
    canopy: '7,4 m²',
    zone: 'Cat II · Aldea San Isidro',
    legal: true,
  },
];

// KING 100 focalized spray swaths (strictly bypassing Red Cat I conservation block)
const SPRAY_PATHS = [
  [
    [-30.9765, -58.8635],
    [-30.9765, -58.8458],
    [-30.9788, -58.8458],
    [-30.9788, -58.8635],
    [-30.9812, -58.8635],
    [-30.9812, -58.8458],
  ],
  [
    [-30.9848, -58.8538],
    [-30.9848, -58.8454],
    [-30.9874, -58.8454],
    [-30.9874, -58.8538],
    [-30.99, -58.8538],
    [-30.99, -58.8454],
    [-30.9926, -58.8454],
    [-30.9926, -58.8538],
  ],
  [
    [-30.9902, -58.8644],
    [-30.9902, -58.8568],
    [-30.9928, -58.8568],
    [-30.9928, -58.8644],
  ],
  [
    [-30.9062, -58.6625],
    [-30.9062, -58.6485],
    [-30.9092, -58.6485],
    [-30.9092, -58.6625],
    [-30.9116, -58.6625],
    [-30.9116, -58.6485],
  ],
];

// DJI Mavic 3M full orthomosaic survey grid (covers 100% of ranch including Red zone for mapping)
const MAPPING_GRID_PATHS = [
  [
    [-30.9756, -58.865],
    [-30.9942, -58.865],
    [-30.9942, -58.8602],
    [-30.9756, -58.8602],
    [-30.9756, -58.8554],
    [-30.9942, -58.8554],
    [-30.9942, -58.8506],
    [-30.9756, -58.8506],
    [-30.9756, -58.8454],
    [-30.9942, -58.8454],
  ],
];

const REGIONAL_POINTS = [
  {
    lat: -30.954,
    lng: -58.784,
    title: 'Departamento Federal (8% stock bovino ER)',
    detail: 'Zona de entrevistas presenciales (Aldea San Isidro y El Cimarrón). Alta presencia de espinillo.',
  },
  {
    lat: -30.745,
    lng: -59.645,
    title: 'Departamento La Paz (7,3% stock bovino ER)',
    detail: 'Junto con Federal concentra 15,3% del stock provincial (~1.300 establecimientos prioritarios).',
  },
  {
    lat: -31.865,
    lng: -59.027,
    title: 'Departamento Villaguay (Ref. Sabattini et al.)',
    detail: 'Ensayos de control aéreo en el Espinal: >50% cobertura arbustiva, 82% control y +77% forraje.',
  },
];

const OTBN_STYLES = {
  roja: { color: '#ef4444', fillColor: '#dc2626', fillOpacity: 0.38, weight: 2.8 },
  amarilla: { color: '#facc15', fillColor: '#eab308', fillOpacity: 0.2, weight: 2.2 },
  verde: { color: '#4ade80', fillColor: '#22c55e', fillOpacity: 0.18, weight: 2.2 },
};

export default function LeafletEspinalMap({
  activePreset,
  basemap,
  layers,
  scenarioMode, // 'actual' | 'sin_control' | 'post_control'
  onSelectLot,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const baseLayerRef = useRef(null);
  const layerGroupsRef = useRef({
    otbn: null,
    density: null,
    yolo: null,
    flight: null,
    mappingGrid: null,
    regional: null,
  });

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: PRESETS.cimarron.center,
      zoom: PRESETS.cimarron.zoom,
      zoomControl: true,
      scrollWheelZoom: false,
    });

    mapRef.current = map;
    layerGroupsRef.current.otbn = L.layerGroup().addTo(map);
    layerGroupsRef.current.density = L.layerGroup().addTo(map);
    layerGroupsRef.current.mappingGrid = L.layerGroup().addTo(map);
    layerGroupsRef.current.flight = L.layerGroup().addTo(map);
    layerGroupsRef.current.yolo = L.layerGroup().addTo(map);
    layerGroupsRef.current.regional = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (baseLayerRef.current) {
      map.removeLayer(baseLayerRef.current);
    }

    const tileUrl =
      basemap === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

    const attribution =
      basemap === 'satellite'
        ? 'Satelital © Esri, Maxar, Earthstar Geographics · Visor GIS AeroMonte'
        : '© OpenStreetMap · Visor GIS AeroMonte';

    baseLayerRef.current = L.tileLayer(tileUrl, {
      attribution,
      maxZoom: 18,
    }).addTo(map);
    baseLayerRef.current.bringToBack();
  }, [basemap]);

  useEffect(() => {
    const map = mapRef.current;
    const preset = PRESETS[activePreset];
    if (!map || !preset) return;
    map.flyTo(preset.center, preset.zoom, { duration: 1.15 });
  }, [activePreset]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const { otbn, density, yolo, flight, mappingGrid, regional } = layerGroupsRef.current;
    otbn.clearLayers();
    density.clearLayers();
    yolo.clearLayers();
    flight.clearLayers();
    mappingGrid.clearLayers();
    regional.clearLayers();

    const isPost = scenarioMode === 'post_control';
    const isUncontrolled = scenarioMode === 'sin_control';

    // 1. OTBN Polygons + Buffer Zone around Cat I Roja + Rural Road reference
    if (layers.otbn) {
      // Safety buffer 30m around Cat I Red forest
      L.polygon(BUFFER_ZONE_ROJA, {
        color: '#f87171',
        weight: 1.5,
        dashArray: '4 5',
        fillColor: '#ef4444',
        fillOpacity: 0.08,
      })
        .bindTooltip('Buffer de resguardo legal (30 m) · Exclusión de deriva sobre Monte Nativo', {
          sticky: true,
        })
        .addTo(otbn);

      // Rural road indicator along north edge
      L.polyline(
        [
          [-30.9746, -58.8672],
          [-30.9744, -58.8428],
        ],
        {
          color: '#cbd5e1',
          weight: 2.5,
          dashArray: '10 6',
          opacity: 0.75,
        }
      )
        .bindTooltip('Camino rural de acceso (sector donde se realizaba control tradicional "a ojo")', {
          sticky: true,
        })
        .addTo(otbn);

      [...CIMARRON_LOTS, ...SAN_ISIDRO_LOTS].forEach((lot) => {
        const style = OTBN_STYLES[lot.otbn];
        const poly = L.polygon(lot.coords, {
          ...style,
          dashArray: lot.otbn === 'roja' ? '6 4' : undefined,
        });

        const badgeColor =
          lot.otbn === 'roja' ? '#f87171' : lot.otbn === 'amarilla' ? '#facc15' : '#4ade80';

        const dynWeedPct =
          lot.otbn === 'roja'
            ? lot.weedPct
            : isPost
            ? Math.max(6, Math.round(lot.weedPct * 0.18))
            : isUncontrolled
            ? Math.min(82, Math.round(lot.weedPct * 1.42))
            : lot.weedPct;

        poly.bindPopup(`
          <div style="min-width:240px;padding:2px;">
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${badgeColor};margin-bottom:3px;">
              ${lot.otbnLabel} · Ley 10.284
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:18px;text-transform:uppercase;color:#f7f6f1;margin-bottom:6px;line-height:1.1;">
              ${lot.name}
            </div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.45;">
              <div><strong style="color:#f7f6f1;">Superficie:</strong> ${lot.areaHa} ha (${lot.applicableHa} ha aplicables)</div>
              <div><strong style="color:#f7f6f1;">Cobertura leñosa:</strong> <span style="color:${badgeColor};font-weight:700;">${dynWeedPct}%</span></div>
              <div><strong style="color:#f7f6f1;">Especie:</strong> <em>${lot.species}</em></div>
              <div><strong style="color:#f7f6f1;">Acceso:</strong> ${lot.access}</div>
              <div style="margin-top:7px;padding:6px 8px;border-radius:8px;background:#0d3a41;border-left:3px solid ${badgeColor};font-size:11px;color:#f7f6f1;">
                <strong style="color:#e6ff2a;">Decisión AeroMonte:</strong> ${lot.action}
              </div>
            </div>
          </div>
        `);

        poly.on('click', () => {
          if (onSelectLot) onSelectLot(lot);
        });

        poly.addTo(otbn);
      });
    }

    // 2. Dense Multi-Ring Weed Density Heatmap (reacts to Actual / Sin Control +3 años / Post-Control)
    if (layers.density) {
      DENSITY_CLUSTERS.forEach((c) => {
        const isProtected = c.level === 'protegida';
        const isReduced = isPost && c.treated;
        const isExpanded = isUncontrolled && c.treated;

        const radiusMult = isProtected ? 1 : isReduced ? 0.62 : isExpanded ? 1.38 : 1;

        const fill = isProtected
          ? '#ef4444'
          : isReduced
          ? '#2fd4ce'
          : isExpanded
          ? '#dc2626'
          : c.level === 'critica'
          ? '#ef4444'
          : c.level === 'alta'
          ? '#f97316'
          : c.level === 'media'
          ? '#e6ff2a'
          : '#84cc16';

        const dynPct = isProtected
          ? c.pct
          : isReduced
          ? Math.max(5, Math.round(c.pct * 0.18))
          : isExpanded
          ? Math.min(86, Math.round(c.pct * 1.45))
          : c.pct;

        // Outer heat dispersion halo
        L.circle([c.lat, c.lng], {
          radius: c.radius * radiusMult * 1.22,
          color: 'transparent',
          fillColor: fill,
          fillOpacity: isReduced ? 0.13 : isExpanded ? 0.28 : 0.2,
        }).addTo(density);

        // Middle concentration ring
        L.circle([c.lat, c.lng], {
          radius: c.radius * radiusMult * 0.78,
          color: fill,
          weight: 1,
          opacity: 0.5,
          fillColor: fill,
          fillOpacity: isReduced ? 0.22 : isExpanded ? 0.42 : 0.33,
        }).addTo(density);

        // Dense inner core
        L.circle([c.lat, c.lng], {
          radius: c.radius * radiusMult * 0.36,
          color: fill,
          weight: 1.5,
          fillColor: fill,
          fillOpacity: isReduced ? 0.32 : isExpanded ? 0.62 : 0.52,
        })
          .bindTooltip(
            isProtected
              ? `${c.label} · Sin intervención`
              : isReduced
              ? `Controlado (-82%) · Remanente ${dynPct}% · Pastizal recuperado`
              : isExpanded
              ? `Sin control (+3 años) · Avance al ${dynPct}% (lote cerrándose)`
              : `${c.label} · Detectado por IA`,
            { direction: 'top', opacity: 0.95 }
          )
          .addTo(density);
      });
    }

    // 3. DJI Mavic 3M Full Mapping Orthomosaic Grid (optional layer)
    if (layers.mappingGrid) {
      MAPPING_GRID_PATHS.forEach((path) => {
        L.polyline(path, {
          color: '#2fd4ce',
          weight: 1.8,
          opacity: 0.72,
          dashArray: '4 6',
        })
          .bindTooltip('Grilla de relevamiento fotogramétrico · DJI Mavic 3M (GSD 2,8 cm/px)', {
            sticky: true,
          })
          .addTo(mappingGrid);
      });
    }

    // 4. KING 100 Focalized Spray Flight Paths (strictly legal zones)
    if (layers.flight) {
      SPRAY_PATHS.forEach((path) => {
        L.polyline(path, {
          color: '#08282d',
          weight: 4.5,
          opacity: 0.75,
        }).addTo(flight);

        L.polyline(path, {
          color: '#e6ff2a',
          weight: 2.3,
          opacity: 0.95,
          dashArray: '9 6',
        })
          .bindTooltip('Prescripción focalizada · Dron KING 100 (70 L · 10 L/ha · Esquiva Cat I Roja)', {
            sticky: true,
          })
          .addTo(flight);
      });
    }

    // 5. Dense Micro YOLO Computer-Vision Detections + Featured Inspection Callouts
    if (layers.yolo) {
      // Micro canopy bounding boxes (shows individual weed/shrub detection density!)
      MICRO_YOLO_DETECTIONS.forEach((d) => {
        const isControlled = isPost && d.legal;
        const color = !d.legal
          ? '#ef4444'
          : isControlled
          ? '#2fd4ce'
          : d.cls === 'chilca'
          ? '#fb923c'
          : '#e6ff2a';

        const boxSize = isUncontrolled && d.legal ? d.size + 5 : isControlled ? Math.max(10, d.size - 5) : d.size;

        const microIcon = L.divIcon({
          className: 'micro-yolo-box',
          html: `
            <div style="width:${boxSize}px;height:${boxSize}px;border:1.5px solid ${color};background:${color}22;border-radius:3px;position:relative;box-shadow:0 0 6px ${color}55;">
              <span style="position:absolute;top:-2px;left:-2px;width:4px;height:4px;background:${color};"></span>
              <span style="position:absolute;bottom:-2px;right:-2px;width:4px;height:4px;background:${color};"></span>
            </div>
          `,
          iconSize: [boxSize, boxSize],
          iconAnchor: [boxSize / 2, boxSize / 2],
        });

        const speciesLabel =
          d.cls === 'monte'
            ? 'Árbol nativo maduro (Cat I · Excluido)'
            : d.cls === 'chilca'
            ? 'Chilca (Baccharis spp.)'
            : 'Espinillo / Aromito (Vachellia caven)';

        L.marker([d.lat, d.lng], { icon: microIcon })
          .bindTooltip(`${speciesLabel} · Confianza YOLO ${d.conf}`, { direction: 'top', opacity: 0.94 })
          .addTo(yolo);
      });

      // Featured labeled YOLO inspection targets
      FEATURED_YOLO_CALLOUTS.forEach((det) => {
        const isTreated = isPost && det.legal;
        const borderCol = !det.legal ? '#ef4444' : isTreated ? '#2fd4ce' : isUncontrolled ? '#f97316' : '#e6ff2a';
        const tagBg = !det.legal ? '#7f1d1d' : isTreated ? '#0d3a41' : '#08282d';
        const tagText = !det.legal
          ? det.shortTag
          : isTreated
          ? 'CONTROLADO -82%'
          : isUncontrolled
          ? det.expandTag
          : det.shortTag;

        const icon = L.divIcon({
          className: 'custom-yolo-icon',
          html: `
            <div class="yolo-marker-box" style="position:relative;width:40px;height:40px;border:2px dashed ${borderCol};border-radius:6px;background:${borderCol}24;display:flex;align-items:center;justify-content:center;">
              <span style="width:6px;height:6px;border-radius:999px;background:${borderCol};display:block;"></span>
              <div style="position:absolute;bottom:44px;left:50%;transform:translateX(-50%);white-space:nowrap;background:${tagBg};color:#f7f6f1;font-family:'Martian Mono',monospace;font-size:9.5px;font-weight:600;padding:2.5px 7px;border-radius:5px;border:1px solid ${borderCol};box-shadow:0 4px 12px rgba(0,0,0,0.65);">
                ${tagText}
              </div>
            </div>
          `,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        });

        L.marker([det.lat, det.lng], { icon })
          .bindPopup(`
            <div style="min-width:220px;font-size:12px;color:#cbd5e1;">
              <div style="font-family:'Martian Mono',monospace;font-size:10px;color:#e6ff2a;text-transform:uppercase;">
                Clasificación IA · YOLO v8
              </div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:18px;color:#f7f6f1;margin:2px 0 5px;text-transform:uppercase;">
                ${det.species} (${det.conf})
              </div>
              <div><strong style="color:#f7f6f1;">Altura media dosel:</strong> ${det.height}</div>
              <div><strong style="color:#f7f6f1;">Copa detectada:</strong> ${det.canopy}</div>
              <div><strong style="color:#f7f6f1;">Cruce OTBN:</strong> ${det.zone}</div>
            </div>
          `)
          .addTo(yolo);
      });
    }

    // 6. Regional Context Pins
    REGIONAL_POINTS.forEach((pt) => {
      const icon = L.divIcon({
        className: 'regional-pin',
        html: `
          <div style="background:#08282d;color:#e6ff2a;border:1.5px solid #e6ff2a;border-radius:999px;padding:3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,0.65);">
            ● ${pt.title.split('(')[0].trim()}
          </div>
        `,
        iconSize: [145, 26],
        iconAnchor: [72, 13],
      });

      L.marker([pt.lat, pt.lng], { icon })
        .bindPopup(`
          <div style="min-width:215px;font-size:12px;color:#cbd5e1;">
            <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:16px;color:#e6ff2a;margin-bottom:4px;text-transform:uppercase;">${pt.title}</div>
            <div style="line-height:1.45;">${pt.detail}</div>
          </div>
        `)
        .addTo(regional);
    });
  }, [layers, scenarioMode, onSelectLot]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[540px] sm:h-[620px] rounded-2xl overflow-hidden border border-[#e6ff2a]/35 shadow-2xl shadow-black/70"
    />
  );
}
