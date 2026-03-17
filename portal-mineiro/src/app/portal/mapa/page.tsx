'use client';
import React from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { Map, Gem, MapPin, Users, Activity } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatsCard } from '@/components/ui/Card';
import { MINES_DATA } from '@/data/mines';
import { formatNumber } from '@/lib/utils';

const AngolaMap = dynamic(() => import('@/components/maps/AngolaMap'), {
  ssr: false,
  loading: () => (
    <div className="rounded-2xl bg-[#0d2918] flex items-center justify-center border border-[#2d7a40]/30"
      style={{ height: '78vh', minHeight: '520px' }}>
      <div className="text-center">
        <div className="w-12 h-12 rounded-full border-4 border-[#1a5c2a] border-t-[#4caf50] animate-spin mx-auto mb-3" />
        <p className="text-[#a5d6a7] text-sm font-medium">A carregar mapa interactivo...</p>
        <p className="text-[#4a6b4e] text-xs mt-1">Angola — Zonas Mineiras ENDIAMA</p>
      </div>
    </div>
  ),
});

export default function MapaPage() {
  const activeMines   = MINES_DATA.filter(m => m.status === 'ativo');
  const provinces     = [...new Set(MINES_DATA.map(m => m.province))];
  const totalProd     = activeMines.reduce((a, m) => a + m.productionAvg, 0);
  const totalWorkers  = MINES_DATA.reduce((a, m) => a + m.workers, 0);

  const stats = [
    {
      label: 'Minas Activas',
      value: activeMines.length,
      unit: `/ ${MINES_DATA.length}`,
      icon: <Activity className="h-5 w-5 text-emerald-600" />,
      iconBg: 'bg-emerald-50',
      trendValue: `${MINES_DATA.filter(m => m.status === 'manutencao').length} em manutenção`,
      trend: 'stable' as const,
    },
    {
      label: 'Províncias Cobertas',
      value: provinces.length,
      icon: <MapPin className="h-5 w-5 text-[#1a5c2a]" />,
      iconBg: 'bg-[#f0f7f1]',
    },
    {
      label: 'Produção Total / Dia',
      value: formatNumber(totalProd),
      unit: 'ct',
      icon: <Gem className="h-5 w-5 text-blue-600" />,
      iconBg: 'bg-blue-50',
      trendValue: 'média das minas activas',
      trend: 'stable' as const,
    },
    {
      label: 'Trabalhadores',
      value: formatNumber(totalWorkers),
      icon: <Users className="h-5 w-5 text-purple-600" />,
      iconBg: 'bg-purple-50',
      trendValue: 'em todas as minas',
      trend: 'stable' as const,
    },
  ];

  return (
    <div className="space-y-5 pb-4">
      <PageHeader
        title="Mapa das Zonas Mineiras"
        subtitle="Angola — Distribuição geográfica das operações ENDIAMA E.P."
        icon={<Map className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Mapa' }]}
      />

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((s, i) => (
          <StatsCard
            key={s.label}
            label={s.label}
            value={s.value}
            unit={s.unit}
            icon={s.icon}
            iconBg={s.iconBg}
            trendValue={s.trendValue}
            trend={s.trend}
            index={i}
          />
        ))}
      </div>

      {/* Map */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <AngolaMap />
      </motion.div>

      {/* Province Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-[#e8f0e9]">
          <h3 className="text-sm font-semibold text-[#1a2e1c] leading-snug">Minas por Província</h3>
          <p className="text-xs text-[#7a9b7e] mt-0.5 leading-relaxed">Distribuição das concessões mineiras por região</p>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {provinces.map(province => {
            const mines  = MINES_DATA.filter(m => m.province === province);
            const active = mines.filter(m => m.status === 'ativo').length;
            const prodSum = mines.filter(m => m.status === 'ativo').reduce((a, m) => a + m.productionAvg, 0);
            return (
              <div key={province} className="bg-[#f9fcf9] rounded-xl p-3.5 border border-[#e8f0e9]">
                <div className="flex items-center gap-1.5 mb-2">
                  <MapPin className="h-3.5 w-3.5 text-[#1a5c2a]" />
                  <p className="text-xs font-semibold text-[#1a2e1c]">{province}</p>
                </div>
                <p className="text-[11px] text-[#7a9b7e] mb-2">
                  {mines.length} concessão(ões) · {active} activa(s)
                </p>
                {prodSum > 0 && (
                  <p className="text-[11px] text-[#1a5c2a] font-semibold mb-2 tabular-nums">
                    {formatNumber(prodSum)} ct/dia
                  </p>
                )}
                <div className="space-y-1">
                  {mines.map(mine => (
                    <div key={mine.id} className="flex items-center gap-1.5 text-[11px] text-[#4a6b4e]">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        mine.status === 'ativo'      ? 'bg-emerald-500' :
                        mine.status === 'manutencao' ? 'bg-amber-500'   : 'bg-red-500'
                      }`} />
                      <span className="truncate">{mine.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
