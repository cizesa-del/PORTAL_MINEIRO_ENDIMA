'use client';
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Gem, Users, ExternalLink, ZoomIn, ZoomOut, RotateCcw, Layers } from 'lucide-react';
import Link from 'next/link';
import { MINES_DATA } from '@/data/mines';
import { Mine } from '@/types';
import { formatNumber, getStatusColor, getStatusLabel } from '@/lib/utils';

// Leaflet pulse-ring keyframes injected once into document head
const LEAFLET_STYLES = `
  @keyframes pulse-ring {
    0%   { box-shadow: 0 0 0 0 rgba(34,197,94,0.55); }
    70%  { box-shadow: 0 0 0 10px rgba(34,197,94,0); }
    100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); }
  }
  @keyframes pulse-ring-warn {
    0%   { box-shadow: 0 0 0 0 rgba(245,158,11,0.5); }
    70%  { box-shadow: 0 0 0 8px rgba(245,158,11,0); }
    100% { box-shadow: 0 0 0 0 rgba(245,158,11,0); }
  }
  .leaflet-mine-tooltip {
    background: rgba(15,61,28,0.95) !important;
    border: 1px solid rgba(45,122,64,0.6) !important;
    border-radius: 8px !important;
    color: #a5d6a7 !important;
    font-size: 11px !important;
    font-family: inherit !important;
    padding: 5px 9px !important;
    white-space: nowrap !important;
    box-shadow: 0 4px 16px rgba(0,0,0,0.35) !important;
  }
  .leaflet-mine-tooltip::before { display: none !important; }
`;

const STATUS_COLORS: Record<string, { fill: string; pulse: string; border: string }> = {
  ativo:       { fill: '#22c55e', pulse: 'pulse-ring 2s infinite',      border: '#16a34a' },
  manutencao:  { fill: '#f59e0b', pulse: 'pulse-ring-warn 2.5s infinite', border: '#d97706' },
  suspenso:    { fill: '#ef4444', pulse: 'none',                         border: '#dc2626' },
  inativo:     { fill: '#9ca3af', pulse: 'none',                         border: '#6b7280' },
  critico:     { fill: '#dc2626', pulse: 'none',                         border: '#b91c1c' },
};

const FILTERS = [
  { val: 'all',        label: 'Todas as Minas' },
  { val: 'ativo',      label: 'Activas' },
  { val: 'manutencao', label: 'Manutenção' },
  { val: 'suspenso',   label: 'Suspensas' },
  { val: 'kimberlito', label: 'Kimberlito' },
  { val: 'aluvionar',  label: 'Aluvionar' },
];

const LEGEND_ITEMS = [
  { color: '#22c55e', label: 'Activa',     pulse: true },
  { color: '#f59e0b', label: 'Manutenção', pulse: false },
  { color: '#ef4444', label: 'Suspensa',   pulse: false },
  { color: '#9ca3af', label: 'Inactiva',   pulse: false },
];

// ─── Mine Detail Card ─────────────────────────────────────────────────────────

function MineDetailCard({ mine, onClose }: { mine: Mine; onClose: () => void }) {
  const colors = getStatusColor(mine.status);
  return (
    <motion.div
      initial={{ opacity: 0, x: 24, scale: 0.96 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 24, scale: 0.96 }}
      transition={{ type: 'spring', damping: 28, stiffness: 320 }}
      className="w-72 bg-white rounded-2xl shadow-2xl border border-[#e8f0e9] overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 pt-4 pb-3 flex items-start justify-between"
        style={{ background: 'linear-gradient(135deg, #0a2912 0%, #1a5c2a 100%)' }}>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-1.5">
            <MapPin className="h-3 w-3 text-[#81c784]" />
            <span className="text-[11px] text-[#a5d6a7] font-medium">{mine.province}</span>
          </div>
          <h3 className="text-white font-bold text-[15px] leading-snug">{mine.name}</h3>
          <div className="flex items-center gap-1.5 mt-2">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${colors.bg} ${colors.text}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
              {getStatusLabel(mine.status)}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[#c8e6c9] text-[10px] font-medium">
              {mine.type === 'kimberlito' ? 'Kimberlito' : 'Aluvionar'}
            </span>
          </div>
        </div>
        <button onClick={onClose}
          className="p-1.5 rounded-lg hover:bg-white/15 text-[#a5d6a7] hover:text-white transition-colors mt-0.5 shrink-0">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Stats grid */}
      <div className="p-4 space-y-3">
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[#f0f7f1] rounded-xl p-3">
            <div className="flex items-center gap-1 mb-1.5">
              <Gem className="h-3 w-3 text-[#1a5c2a]" />
              <span className="text-[10px] text-[#7a9b7e] font-medium">Produção Média</span>
            </div>
            <p className="text-sm font-bold text-[#1a5c2a] tabular-nums">
              {mine.status === 'ativo' ? formatNumber(mine.productionAvg) : '—'}
            </p>
            <p className="text-[10px] text-[#7a9b7e] mt-0.5">ct / dia</p>
          </div>
          <div className="bg-[#f0f7f1] rounded-xl p-3">
            <div className="flex items-center gap-1 mb-1.5">
              <Users className="h-3 w-3 text-[#1a5c2a]" />
              <span className="text-[10px] text-[#7a9b7e] font-medium">Trabalhadores</span>
            </div>
            <p className="text-sm font-bold text-[#1a2e1c] tabular-nums">{formatNumber(mine.workers)}</p>
            <p className="text-[10px] text-[#7a9b7e] mt-0.5">activos</p>
          </div>
        </div>

        {/* Details list */}
        <div className="space-y-0 border border-[#e8f0e9] rounded-xl overflow-hidden text-xs">
          {[
            { label: 'Área da concessão', value: `${formatNumber(mine.area)} km²` },
            ...(mine.depth ? [{ label: 'Profundidade', value: `${mine.depth} m` }] : []),
            { label: 'Operador', value: mine.operator.split('/')[0].trim() },
            { label: 'Nível de risco', value: mine.riskLevel,
              valueClass: mine.riskLevel === 'baixo' ? 'text-emerald-600 font-semibold capitalize' :
                          mine.riskLevel === 'medio' ? 'text-amber-600 font-semibold capitalize' :
                                                       'text-red-600 font-semibold capitalize' },
          ].map((row, i, arr) => (
            <div key={row.label} className={`flex justify-between px-3 py-2 ${i < arr.length - 1 ? 'border-b border-[#f0f4f1]' : ''} bg-white`}>
              <span className="text-[#7a9b7e]">{row.label}</span>
              <span className={`font-medium text-[#1a2e1c] text-right max-w-[140px] truncate ${row.valueClass ?? ''}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>

        <Link href={`/portal/minas/${mine.id}`} className="block">
          <button className="w-full h-9 rounded-xl text-xs font-semibold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
            style={{ background: 'linear-gradient(135deg, #1a5c2a, #2d7a40)' }}>
            <ExternalLink className="h-3.5 w-3.5" />
            Ver Perfil Completo
          </button>
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Angola Map ───────────────────────────────────────────────────────────────

export default function AngolaMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.Marker[]>([]);
  const [selectedMine, setSelectedMine] = useState<Mine | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [mapReady, setMapReady] = useState(false);
  const [L, setL] = useState<typeof import('leaflet') | null>(null);
  const [showFilters, setShowFilters] = useState(true);

  // Inject Leaflet CSS utilities once
  useEffect(() => {
    const id = 'leaflet-mine-styles';
    if (!document.getElementById(id)) {
      const style = document.createElement('style');
      style.id = id;
      style.textContent = LEAFLET_STYLES;
      document.head.appendChild(style);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    import('leaflet').then(leaflet => {
      if (!isMounted) return;
      setL(leaflet.default);
      setMapReady(true);
    });
    return () => { isMounted = false; };
  }, []);

  useEffect(() => {
    if (!mapReady || !L || !mapRef.current || leafletMapRef.current) return;

    const map = L.map(mapRef.current, {
      center: [-11.2, 17.87],
      zoom: 6,
      zoomControl: false,
      attributionControl: false,
    });

    // Dark premium tile layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map);

    // Marker icon factory with pulse animation via inline style
    const createIcon = (mine: Mine) => {
      const s = STATUS_COLORS[mine.status] || STATUS_COLORS.inativo;
      const animStyle = s.pulse !== 'none' ? `animation:${s.pulse};` : '';
      return L.divIcon({
        html: `
          <div style="position:relative;width:36px;height:36px;display:flex;align-items:center;justify-content:center">
            <div style="
              width:28px;height:28px;border-radius:50%;
              background:${s.fill};
              border:3px solid ${s.border};
              box-shadow:0 2px 14px rgba(0,0,0,0.45);
              ${animStyle}
            "></div>
            <div style="position:absolute;width:9px;height:9px;background:rgba(255,255,255,0.9);border-radius:50%;box-shadow:0 1px 3px rgba(0,0,0,0.3)"></div>
          </div>
        `,
        className: '',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });
    };

    MINES_DATA.forEach(mine => {
      const marker = L.marker(mine.coordinates, { icon: createIcon(mine) })
        .addTo(map)
        .on('click', () => {
          setSelectedMine(mine);
          map.flyTo(mine.coordinates, 9, { animate: true, duration: 1.2 });
        });

      marker.bindTooltip(
        `<strong style="color:#e8f5e9">${mine.name}</strong><br/><span style="color:#81c784">${mine.province}</span>`,
        { direction: 'top', offset: [0, -18], className: 'leaflet-mine-tooltip' }
      );

      markersRef.current.push(marker);
    });

    leafletMapRef.current = map;

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
        markersRef.current = [];
      }
    };
  }, [mapReady, L]);

  // Filter markers
  useEffect(() => {
    if (!leafletMapRef.current || !L) return;
    markersRef.current.forEach((marker, i) => {
      const mine = MINES_DATA[i];
      if (!mine) return;
      const show = filter === 'all'
        || mine.status === filter
        || mine.type === filter
        || mine.province.toLowerCase().includes(filter);
      marker.setOpacity(show ? 1 : 0.15);
    });
  }, [filter, L]);

  const resetZoom = () => {
    leafletMapRef.current?.flyTo([-11.2, 17.87], 6, { animate: true, duration: 1 });
    setSelectedMine(null);
  };

  const activeMines = MINES_DATA.filter(m => m.status === 'ativo').length;

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#2d7a40]/30 shadow-xl" style={{ height: '78vh', minHeight: '520px' }}>
      {/* Map Container */}
      <div ref={mapRef} className="absolute inset-0" />

      {/* Loading overlay */}
      {!mapReady && (
        <div className="absolute inset-0 bg-[#0d2918] flex items-center justify-center z-10">
          <div className="text-center">
            <div className="w-12 h-12 rounded-full border-4 border-[#1a5c2a] border-t-[#4caf50] animate-spin mx-auto mb-3" />
            <p className="text-[#a5d6a7] text-sm font-medium">A carregar mapa de Angola...</p>
            <p className="text-[#4a6b4e] text-xs mt-1">Zonas Mineiras ENDIAMA</p>
          </div>
        </div>
      )}

      {/* Top-left: title badge + filter panel */}
      <div className="absolute top-3 left-3 z-[999] flex flex-col gap-2 max-w-[200px]">
        {/* Title badge */}
        <div className="flex items-center gap-2 bg-[#0a2912]/90 backdrop-blur-sm rounded-xl px-3 py-2 border border-[#2d7a40]/50">
          <div className="w-5 h-5 rounded-lg bg-[#1a5c2a] flex items-center justify-center shrink-0">
            <MapPin className="h-3 w-3 text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-white text-[11px] font-semibold leading-none">Angola — ENDIAMA</p>
            <p className="text-[#81c784] text-[10px] mt-0.5 leading-none">{activeMines} minas activas</p>
          </div>
          <button
            onClick={() => setShowFilters(v => !v)}
            className="ml-auto p-1 rounded-lg hover:bg-white/10 text-[#81c784] hover:text-white transition-colors"
            title="Filtros"
          >
            <Layers className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="bg-white/97 backdrop-blur-sm rounded-xl p-2 border border-[#e8f0e9] shadow-lg"
            >
              <p className="text-[9px] font-bold text-[#7a9b7e] uppercase tracking-wider px-1 mb-1.5">Filtrar por</p>
              {FILTERS.map(f => (
                <button key={f.val} onClick={() => setFilter(f.val)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                    filter === f.val
                      ? 'bg-[#1a5c2a] text-white font-semibold'
                      : 'text-[#4a6b4e] hover:bg-[#f0f7f1]'
                  }`}>
                  {f.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Zoom controls */}
      <div className="absolute bottom-6 left-3 z-[999] flex flex-col gap-1">
        {[
          { label: 'zoom-in',  icon: <ZoomIn  className="h-4 w-4" />, action: () => leafletMapRef.current?.zoomIn()  },
          { label: 'zoom-out', icon: <ZoomOut className="h-4 w-4" />, action: () => leafletMapRef.current?.zoomOut() },
          { label: 'reset',    icon: <RotateCcw className="h-4 w-4" />, action: resetZoom },
        ].map(btn => (
          <button key={btn.label} onClick={btn.action}
            className="w-9 h-9 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-[#e8f0e9] flex items-center justify-center text-[#1a5c2a] hover:bg-[#f0f7f1] hover:scale-105 active:scale-95 transition-all">
            {btn.icon}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="absolute bottom-3 right-3 z-[999] bg-white/97 backdrop-blur-sm rounded-xl p-3 border border-[#e8f0e9] shadow-lg min-w-[120px]">
        <p className="text-[9px] font-bold text-[#7a9b7e] uppercase tracking-wider mb-2">Legenda</p>
        <div className="space-y-2">
          {LEGEND_ITEMS.map(item => (
            <div key={item.label} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-white shadow-sm shrink-0" style={{ background: item.color }} />
              <span className="text-xs text-[#4a6b4e]">{item.label}</span>
            </div>
          ))}
          <div className="border-t border-[#f0f4f1] pt-2 mt-1 space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-[#1a5c2a] shrink-0" />
              <span className="text-[10px] text-[#7a9b7e]">Kimberlito</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm bg-[#81c784] shrink-0" />
              <span className="text-[10px] text-[#7a9b7e]">Aluvionar</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mine list panel (when no mine selected) */}
      <AnimatePresence>
        {!selectedMine && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            className="absolute right-3 top-3 w-60 bg-white/97 backdrop-blur-sm rounded-2xl shadow-xl border border-[#e8f0e9] overflow-hidden z-[999]"
          >
            <div className="px-3.5 py-3 border-b border-[#f0f4f1]"
              style={{ background: 'linear-gradient(135deg, #0a2912, #1a5c2a)' }}>
              <p className="text-xs font-semibold text-white leading-snug">Minas Registadas</p>
              <p className="text-[10px] text-[#a5d6a7] mt-0.5">Clique num marcador para detalhes</p>
            </div>
            <div className="max-h-[calc(78vh-120px)] overflow-y-auto divide-y divide-[#f0f4f1]">
              {MINES_DATA.map(mine => {
                const s = STATUS_COLORS[mine.status] || STATUS_COLORS.inativo;
                return (
                  <button key={mine.id} onClick={() => {
                    setSelectedMine(mine);
                    leafletMapRef.current?.flyTo(mine.coordinates, 9, { animate: true, duration: 1.2 });
                  }} className="w-full text-left px-3.5 py-2.5 hover:bg-[#f4faf5] transition-colors flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/50"
                      style={{ background: s.fill, boxShadow: `0 0 0 1px ${s.border}` }} />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#1a2e1c] truncate leading-snug">{mine.name}</p>
                      <p className="text-[10px] text-[#7a9b7e] mt-0.5 leading-none">{mine.province}</p>
                    </div>
                    {mine.status === 'ativo' && (
                      <span className="text-[10px] text-[#1a5c2a] font-semibold tabular-nums shrink-0">
                        {formatNumber(mine.productionAvg)} ct
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mine detail card */}
      <AnimatePresence>
        {selectedMine && (
          <div className="absolute right-3 top-3 z-[1000]">
            <MineDetailCard mine={selectedMine} onClose={resetZoom} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
