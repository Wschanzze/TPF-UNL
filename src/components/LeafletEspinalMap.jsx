'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';

const PRESETS = {
  cimarron: {
    center: [-30.985, -58.855],
    zoom: 14,
  },
  sanisidro: {
    center: [-30.905, -58.655],
    zoom: 14,
  },
  regional: {
    center: [-30.92, -59.15],
    zoom: 9,
  },
};

const CIMARRON_LOTS = [
  {
    id: 'potrero-norte',
    name: 'Potrero Norte — Pastizal con rebrote',
    otbn: 'verde',
    otbnLabel: 'Categoría III (Verde)',
    areaHa: 145,
    applicableHa: 130,
    density: 'Media (28%)',
    species: 'Vachellia caven (espinillo joven)',
    status: 'Intervención habilitada',
    action: 'Aplicación focalizada KING 100 con receta agronómica.',
    coords: [
      [-30.9755, -58.8655],
      [-30.9755, -58.8445],
      [-30.9835, -58.8445],
      [-30.9845, -58.8655],
    ],
  },
  {
    id: 'potrero-este',
    name: 'Potrero Centro-Este — Foco denso',
    otbn: 'amarilla',
    otbnLabel: 'Categoría II (Amarilla)',
    areaHa: 135,
    applicableHa: 120,
    density: 'Alta (48%)',
    species: 'Vachellia caven + chilcas',
    status: 'Manejo sustentable autorizable',
    action: 'Raleo químico selectivo aéreo previo aval provincial.',
    coords: [
      [-30.9835, -58.8555],
      [-30.9835, -58.8445],
      [-30.9945, -58.8445],
      [-30.9945, -58.856],
    ],
  },
  {
    id: 'potrero-suroeste',
    name: 'Potrero Fondo Sur — Sin acceso terrestre',
    otbn: 'amarilla',
    otbnLabel: 'Categoría II (Amarilla)',
    areaHa: 75,
    applicableHa: 70,
    density: 'Media-Alta (36%)',
    species: 'Renovales de espinillo (1,8 m)',
    status: 'Manejo sustentable autorizable',
    action: 'Sector alejado intransitable para mosquito: prioridad dron.',
    coords: [
      [-30.9885, -58.8655],
      [-30.9885, -58.8555],
      [-30.9945, -58.856],
      [-30.9945, -58.8655],
    ],
  },
  {
    id: 'clausura-monte',
    name: 'Reserva Monte Nativo — Exclusión Legal',
    otbn: 'roja',
    otbnLabel: 'Categoría I (Roja)',
    areaHa: 45,
    applicableHa: 0,
    density: 'Bosque nativo maduro (>75%)',
    species: 'Ñandubay, algarrobo y espinillo adulto',
    status: 'PROHIBIDO INTERVENIR (Ley 10.284)',
    action: 'Excluido automáticamente del vuelo de aplicación KING 100.',
    coords: [
      [-30.9845, -58.8655],
      [-30.9835, -58.8555],
      [-30.9885, -58.8555],
      [-30.9885, -58.8655],
    ],
  },
];

const SAN_ISIDRO_LOTS = [
  {
    id: 'si-borde',
    name: 'Lote Acceso Camino — Control manual previo',
    otbn: 'verde',
    otbnLabel: 'Categoría III (Verde)',
    areaHa: 110,
    applicableHa: 85,
    density: 'Baja-Media (22%)',
    species: 'Rebrotes post-corte de espinillo',
    status: 'Intervención habilitada',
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
    otbnLabel: 'Categoría II (Amarilla)',
    areaHa: 140,
    applicableHa: 115,
    density: 'Alta (52%)',
    species: 'Vachellia caven denso',
    status: 'Manejo sustentable autorizable',
    action: 'Mapeo IA reemplaza la estimación "a ojo" en zonas cerradas.',
    coords: [
      [-30.905, -58.664],
      [-30.905, -58.647],
      [-30.913, -58.647],
      [-30.913, -58.664],
    ],
  },
  {
    id: 'si-galeria',
    name: 'Bosque en Galería — Protección Hídrica',
    otbn: 'roja',
    otbnLabel: 'Categoría I (Roja)',
    areaHa: 40,
    applicableHa: 0,
    density: 'Monte ribereño protegido',
    species: 'Bosque nativo de galería',
    status: 'PROHIBIDO INTERVENIR',
    action: 'Resguardo legal y distancia a cursos de agua (Ley 11.178).',
    coords: [
      [-30.913, -58.664],
      [-30.913, -58.647],
      [-30.9165, -58.647],
      [-30.9165, -58.664],
    ],
  },
];

const DENSITY_CLUSTERS = [
  { lat: -30.979, lng: -58.859, radius: 220, level: 'media', label: 'Foco N1 · 31% cobertura', treated: true },
  { lat: -30.9795, lng: -58.849, radius: 250, level: 'alta', label: 'Foco N2 · 44% cobertura', treated: true },
  { lat: -30.9865, lng: -58.8495, radius: 310, level: 'alta', label: 'Foco E1 · 54% cobertura (crítico)', treated: true },
  { lat: -30.9915, lng: -58.8505, radius: 270, level: 'alta', label: 'Foco E2 · 49% cobertura', treated: true },
  { lat: -30.9915, lng: -58.8605, radius: 240, level: 'media', label: 'Foco S1 · 37% cobertura', treated: true },
  { lat: -30.9863, lng: -58.8605, radius: 210, level: 'protegida', label: 'Monte Nativo Cat I (Intocable)', treated: false },
  { lat: -30.9015, lng: -58.655, radius: 230, level: 'baja', label: 'Rebrote acceso · 22%', treated: true },
  { lat: -30.909, lng: -58.658, radius: 290, level: 'alta', label: 'Renoval fondo · 55%', treated: true },
  { lat: -30.9095, lng: -58.651, radius: 260, level: 'alta', label: 'Espinillo denso · 50%', treated: true },
];

const YOLO_DETECTIONS = [
  { lat: -30.9788, lng: -58.8502, conf: '96%', species: 'Vachellia caven', height: '1,6 m', zone: 'Cat III · Aplicable', legal: true },
  { lat: -30.9858, lng: -58.8482, conf: '94%', species: 'Vachellia caven', height: '2,1 m', zone: 'Cat II · Plan autorizable', legal: true },
  { lat: -30.9926, lng: -58.8478, conf: '91%', species: 'Renoval + chilca', height: '1,9 m', zone: 'Cat II · Plan autorizable', legal: true },
  { lat: -30.9924, lng: -58.8626, conf: '93%', species: 'Vachellia caven', height: '1,7 m', zone: 'Cat II · Sin acceso terrestre', legal: true },
  { lat: -30.9862, lng: -58.8608, conf: '97%', species: 'Monte nativo maduro', height: '4,8 m', zone: 'Cat I · EXCLUIDO', legal: false },
  { lat: -30.9088, lng: -58.6555, conf: '95%', species: 'Vachellia caven', height: '2,0 m', zone: 'Cat II · Aldea San Isidro', legal: true },
];

const FLIGHT_PATHS = [
  [
    [-30.9768, -58.8635],
    [-30.9768, -58.8465],
    [-30.9792, -58.8465],
    [-30.9792, -58.8635],
    [-30.9818, -58.8635],
    [-30.9818, -58.8465],
  ],
  [
    [-30.9852, -58.8542],
    [-30.9852, -58.8462],
    [-30.9882, -58.8462],
    [-30.9882, -58.8542],
    [-30.9912, -58.8542],
    [-30.9912, -58.8462],
    [-30.9932, -58.8462],
    [-30.9932, -58.8542],
  ],
  [
    [-30.9902, -58.864],
    [-30.9902, -58.857],
    [-30.9928, -58.857],
    [-30.9928, -58.864],
  ],
  [
    [-30.9065, -58.6625],
    [-30.9065, -58.6485],
    [-30.9095, -58.6485],
    [-30.9095, -58.6625],
    [-30.9118, -58.6625],
    [-30.9118, -58.6485],
  ],
];

const REGIONAL_POINTS = [
  {
    lat: -30.954,
    lng: -58.784,
    title: 'Departamento Federal (8% stock bovino ER)',
    detail: 'Zona de relevamiento y entrevistas (Aldea San Isidro y El Cimarrón).',
  },
  {
    lat: -30.745,
    lng: -59.645,
    title: 'Departamento La Paz (7,3% stock bovino ER)',
    detail: 'Junto con Federal concentra el 15,3% bovino provincial (~1.300 establ. prioritarios).',
  },
  {
    lat: -31.865,
    lng: -59.027,
    title: 'Departamento Villaguay (Ref. Sabattini et al.)',
    detail: 'Ensayos de control aéreo en el Espinal: 82% control y +77% producción forrajera.',
  },
];

const OTBN_STYLES = {
  roja: { color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.34, weight: 2.5 },
  amarilla: { color: '#facc15', fillColor: '#eab308', fillOpacity: 0.24, weight: 2.2 },
  verde: { color: '#22c55e', fillColor: '#22c55e', fillOpacity: 0.22, weight: 2.2 },
};

export default function LeafletEspinalMap({
  activePreset,
  basemap,
  layers,
  postControl,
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
    layerGroupsRef.current.yolo = L.layerGroup().addTo(map);
    layerGroupsRef.current.flight = L.layerGroup().addTo(map);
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
        ? 'Satelital © Esri, Maxar, Earthstar Geographics · Capas GIS AeroMonte'
        : '© OpenStreetMap · Capas GIS AeroMonte';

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
    map.flyTo(preset.center, preset.zoom, { duration: 1.2 });
  }, [activePreset]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const { otbn, density, yolo, flight, regional } = layerGroupsRef.current;
    otbn.clearLayers();
    density.clearLayers();
    yolo.clearLayers();
    flight.clearLayers();
    regional.clearLayers();

    if (layers.otbn) {
      [...CIMARRON_LOTS, ...SAN_ISIDRO_LOTS].forEach((lot) => {
        const style = OTBN_STYLES[lot.otbn];
        const poly = L.polygon(lot.coords, {
          ...style,
          dashArray: lot.otbn === 'roja' ? '6 4' : undefined,
        });

        const badgeColor =
          lot.otbn === 'roja' ? '#f87171' : lot.otbn === 'amarilla' ? '#facc15' : '#4ade80';

        poly.bindPopup(`
          <div style="min-width:225px;padding:2px;">
            <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:${badgeColor};margin-bottom:3px;">
              ${lot.otbnLabel} · Ley 10.284
            </div>
            <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:17px;text-transform:uppercase;color:#f7f6f1;margin-bottom:6px;line-height:1.1;">
              ${lot.name}
            </div>
            <div style="font-size:12px;color:#cbd5e1;line-height:1.45;">
              <div><strong style="color:#f7f6f1;">Superficie:</strong> ${lot.areaHa} ha (${lot.applicableHa} ha aplicables)</div>
              <div><strong style="color:#f7f6f1;">Densidad:</strong> ${postControl && lot.otbn !== 'roja' ? 'Controlado (-80% · +77% forraje)' : lot.density}</div>
              <div><strong style="color:#f7f6f1;">Especie:</strong> <em>${lot.species}</em></div>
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

    if (layers.density) {
      DENSITY_CLUSTERS.forEach((c) => {
        const isReduced = postControl && c.treated;
        const fill =
          c.level === 'protegida'
            ? '#ef4444'
            : isReduced
            ? '#2fd4ce'
            : c.level === 'alta'
            ? '#f97316'
            : c.level === 'media'
            ? '#e6ff2a'
            : '#4ade80';

        L.circle([c.lat, c.lng], {
          radius: isReduced ? c.radius * 0.7 : c.radius,
          color: 'transparent',
          fillColor: fill,
          fillOpacity: isReduced ? 0.22 : 0.3,
        }).addTo(density);

        L.circle([c.lat, c.lng], {
          radius: isReduced ? c.radius * 0.34 : c.radius * 0.5,
          color: fill,
          weight: 1.5,
          fillColor: fill,
          fillOpacity: isReduced ? 0.34 : 0.45,
        })
          .bindTooltip(isReduced ? `Recuperado (+77% pasto) · ${c.label}` : c.label, {
            direction: 'top',
            opacity: 0.94,
          })
          .addTo(density);
      });
    }

    if (layers.yolo) {
      YOLO_DETECTIONS.forEach((det) => {
        const isTreated = postControl && det.legal;
        const borderCol = !det.legal ? '#ef4444' : isTreated ? '#2fd4ce' : '#e6ff2a';
        const tagBg = !det.legal ? '#7f1d1d' : isTreated ? '#0d3a41' : '#08282d';
        const tagText = !det.legal
          ? 'EXCLUIDO · CAT I'
          : isTreated
          ? 'CONTROLADO 82%'
          : `${det.species} ${det.conf}`;

        const icon = L.divIcon({
          className: 'custom-yolo-icon',
          html: `
            <div class="yolo-marker-box" style="position:relative;width:44px;height:44px;border:2px dashed ${borderCol};border-radius:6px;background:${borderCol}20;display:flex;align-items:center;justify-content:center;">
              <span style="width:6px;height:6px;border-radius:999px;background:${borderCol};display:block;"></span>
              <div style="position:absolute;bottom:48px;left:50%;transform:translateX(-50%);white-space:nowrap;background:${tagBg};color:#f7f6f1;font-family:'Martian Mono',monospace;font-size:9.5px;font-weight:600;padding:2px 7px;border-radius:5px;border:1px solid ${borderCol};box-shadow:0 4px 12px rgba(0,0,0,0.6);">
                ${tagText}
              </div>
            </div>
          `,
          iconSize: [44, 44],
          iconAnchor: [22, 22],
        });

        L.marker([det.lat, det.lng], { icon })
          .bindPopup(`
            <div style="min-width:205px;font-size:12px;color:#cbd5e1;">
              <div style="font-family:'Martian Mono',monospace;font-size:10px;color:#e6ff2a;text-transform:uppercase;">
                Detección IA · YOLO
              </div>
              <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:17px;color:#f7f6f1;margin:2px 0 5px;">
                <em>${det.species}</em> (${det.conf})
              </div>
              <div><strong style="color:#f7f6f1;">Altura estimada:</strong> ${det.height}</div>
              <div><strong style="color:#f7f6f1;">Cruce OTBN:</strong> ${det.zone}</div>
            </div>
          `)
          .addTo(yolo);
      });
    }

    if (layers.flight) {
      FLIGHT_PATHS.forEach((path) => {
        L.polyline(path, {
          color: '#08282d',
          weight: 4.5,
          opacity: 0.75,
        }).addTo(flight);

        L.polyline(path, {
          color: '#e6ff2a',
          weight: 2.2,
          opacity: 0.95,
          dashArray: '8 7',
        })
          .bindTooltip('Ruta focalizada · Dron KING 100 (10 L/ha)', { sticky: true })
          .addTo(flight);
      });
    }

    REGIONAL_POINTS.forEach((pt) => {
      const icon = L.divIcon({
        className: 'regional-pin',
        html: `
          <div style="background:#08282d;color:#e6ff2a;border:1.5px solid #e6ff2a;border-radius:999px;padding:3px 10px;font-family:'Barlow Condensed',sans-serif;font-size:12px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,0.6);">
            ● ${pt.title.split('(')[0].trim()}
          </div>
        `,
        iconSize: [145, 26],
        iconAnchor: [72, 13],
      });

      L.marker([pt.lat, pt.lng], { icon })
        .bindPopup(`
          <div style="min-width:210px;font-size:12px;color:#cbd5e1;">
            <div style="font-family:'Barlow Condensed',sans-serif;font-weight:800;font-size:16px;color:#e6ff2a;margin-bottom:4px;text-transform:uppercase;">${pt.title}</div>
            <div style="line-height:1.45;">${pt.detail}</div>
          </div>
        `)
        .addTo(regional);
    });
  }, [layers, postControl, onSelectLot]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[500px] sm:h-[580px] rounded-2xl overflow-hidden border border-[#e6ff2a]/30 shadow-2xl shadow-black/60"
    />
  );
}
