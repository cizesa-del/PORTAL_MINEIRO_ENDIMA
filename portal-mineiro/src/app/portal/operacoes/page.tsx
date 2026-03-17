'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Search, Filter, Wrench, Package, TrendingUp, Users, Zap } from 'lucide-react';
import { PageHeader, FilterBar } from '@/components/ui/PageHeader';
import { StatusPill } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { OPERATIONS_DATA } from '@/data/mock';
import { formatNumber } from '@/lib/utils';
import { OperationCard } from '@/types';

function ProgressBar({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="h-2 bg-[#e8f0e9] rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: `${pct}%`, background: color }}
      />
    </div>
  );
}

function MetricCell({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-1">
        {icon}
        <span className="text-[10px] font-semibold text-[#7a9b7e] uppercase tracking-wide leading-none">
          {label}
        </span>
      </div>
      <div className="text-sm font-bold text-[#1a2e1c] leading-none">{value}</div>
    </div>
  );
}

function OpCard({ op, index }: { op: OperationCard; index: number }) {
  const perfColor =
    op.performanceIndex >= 90 ? '#1a5c2a' : op.performanceIndex >= 70 ? '#d97706' : '#dc2626';
  const perfBg =
    op.performanceIndex >= 90 ? '#f0f7f1' : op.performanceIndex >= 70 ? '#fffbeb' : '#fef2f2';

  const prodPct = Math.round((op.todayProduction / op.targetProduction) * 100);

  const accentGradient =
    op.status === 'ativo'
      ? 'linear-gradient(90deg,#1a5c2a,#4caf50)'
      : op.status === 'manutencao'
      ? 'linear-gradient(90deg,#f59e0b,#fbbf24)'
      : 'linear-gradient(90deg,#ef4444,#f87171)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      whileHover={{ y: -3, boxShadow: '0 14px 36px rgba(26,92,42,0.13)' }}
      className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card overflow-hidden flex flex-col"
    >
      {/* ── Accent bar ── */}
      <div className="h-[3px] w-full shrink-0" style={{ background: accentGradient }} />

      {/* ── Single content wrapper — all padding defined here ── */}
      <div className="px-6 py-5 flex flex-col gap-5 flex-1">

        {/* ── Block 1: Identity ── */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 mb-0.5">
            <StatusPill status={op.status} />
            <span className="text-[11px] text-[#7a9b7e] font-medium">{op.shift}</span>
          </div>
          <h3 className="text-[15px] font-bold text-[#1a2e1c] leading-snug">{op.mineName}</h3>
          <p className="text-xs text-[#7a9b7e] leading-relaxed">{op.province} · Angola</p>
        </div>

        {/* ── Block 2: Production panel — self-contained ── */}
        <div className="rounded-xl bg-[#f9fcf9] border border-[#eef3ef] px-4 py-4 flex flex-col gap-3">
          <p className="text-[10px] font-semibold text-[#7a9b7e] uppercase tracking-widest leading-none">
            Produção do Dia
          </p>

          {/* Value row */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-[1.6rem] font-extrabold text-[#1a2e1c] leading-none tabular-nums tracking-tight">
              {formatNumber(op.todayProduction)}
            </span>
            <span className="text-sm text-[#7a9b7e] leading-none font-medium">ct</span>
          </div>

          {/* Progress */}
          <div className="flex flex-col gap-2">
            <ProgressBar value={op.todayProduction} max={op.targetProduction} color={perfColor} />
            <div className="flex items-center justify-between gap-4 text-[11px] text-[#7a9b7e] tabular-nums px-0.5">
              <span>{prodPct}% do target</span>
              <span>Target: {formatNumber(op.targetProduction)} ct</span>
            </div>
          </div>
        </div>

        {/* ── Block 3: Metrics — contained panel, 3 columns ── */}
        <div className="rounded-xl bg-[#f9fcf9] border border-[#eef3ef] px-4 py-3.5">
          <div className="grid grid-cols-3 divide-x divide-[#e8f0e9]">
            <div className="pr-4">
              <MetricCell
                icon={<Wrench className="h-3 w-3 text-[#7a9b7e]" />}
                label="Equip."
                value={
                  <span className="tabular-nums">
                    {op.equipmentActive}
                    <span className="text-xs font-normal text-[#7a9b7e]">/{op.equipmentTotal}</span>
                  </span>
                }
              />
            </div>
            <div className="px-4">
              <MetricCell
                icon={<Package className="h-3 w-3 text-[#7a9b7e]" />}
                label="Stock"
                value={
                  <span className="tabular-nums">
                    {op.stockLevel}
                    <span className="text-xs font-normal text-[#7a9b7e]">%</span>
                  </span>
                }
              />
            </div>
            <div className="px-4">
              <MetricCell
                icon={<Users className="h-3 w-3 text-[#7a9b7e]" />}
                label="Sup."
                value={
                  <span className="truncate block max-w-full text-xs">
                    {op.supervisor.split(' ').slice(-1)[0]}
                  </span>
                }
              />
            </div>
          </div>
        </div>

        {/* ── Block 4: Performance footer ── */}
        <div className="mt-auto pt-4 border-t border-[#f0f4f1]">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: perfBg, color: perfColor }}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            {op.performanceIndex}% performance
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Page ─────────────────────────────────────────────────────── */

export default function OperacoesPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ativo' | 'manutencao'>('all');

  const filtered = OPERATIONS_DATA.filter(op => {
    const matchSearch =
      op.mineName.toLowerCase().includes(search.toLowerCase()) ||
      op.province.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || op.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalProd   = OPERATIONS_DATA.reduce((a, op) => a + op.todayProduction, 0);
  const totalTarget = OPERATIONS_DATA.reduce((a, op) => a + op.targetProduction, 0);
  const activeOps   = OPERATIONS_DATA.filter(op => op.status === 'ativo');
  const avgPerf     = Math.round(
    activeOps.reduce((a, op) => a + op.performanceIndex, 0) / activeOps.length,
  );

  const KPI_CARDS = [
    {
      icon: <TrendingUp className="h-4 w-4 text-[#1a5c2a]" />,
      iconBg: 'bg-[#f0f7f1]',
      value: `${formatNumber(totalProd)} ct`,
      label: 'Produção do Dia',
      sub: `Target: ${formatNumber(totalTarget)} ct`,
      color: 'text-[#1a5c2a]',
    },
    {
      icon: <Activity className="h-4 w-4 text-emerald-600" />,
      iconBg: 'bg-emerald-50',
      value: OPERATIONS_DATA.filter(o => o.status === 'ativo').length,
      label: 'Operações Activas',
      sub: `de ${OPERATIONS_DATA.length} operações no total`,
      color: 'text-emerald-600',
    },
    {
      icon: <Zap className="h-4 w-4" style={{ color: avgPerf >= 90 ? '#1a5c2a' : avgPerf >= 70 ? '#d97706' : '#dc2626' }} />,
      iconBg: avgPerf >= 90 ? 'bg-[#f0f7f1]' : avgPerf >= 70 ? 'bg-amber-50' : 'bg-red-50',
      value: `${avgPerf}%`,
      label: 'Performance Média',
      sub: 'Índice médio das minas activas',
      color: avgPerf >= 90 ? 'text-[#1a5c2a]' : avgPerf >= 70 ? 'text-amber-600' : 'text-red-600',
    },
    {
      icon: <Wrench className="h-4 w-4 text-blue-600" />,
      iconBg: 'bg-blue-50',
      value: OPERATIONS_DATA.reduce((a, o) => a + o.equipmentActive, 0),
      label: 'Equipamentos Activos',
      sub: `de ${OPERATIONS_DATA.reduce((a, o) => a + o.equipmentTotal, 0)} no total`,
      color: 'text-blue-600',
    },
  ];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Operações Mineiras"
        subtitle="Monitorização em tempo real de todas as operações activas"
        icon={<Activity className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Operações' }]}
        actions={
          <Button size="sm" variant="outline" icon={<Filter className="h-4 w-4" />}>
            Filtros Avançados
          </Button>
        }
      />

      {/* ── KPI Summary ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {KPI_CARDS.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-5 border border-[#e8f0e9] shadow-card flex flex-col gap-3"
          >
            {/* Icon */}
            <div className={`w-8 h-8 rounded-lg ${kpi.iconBg} flex items-center justify-center`}>
              {kpi.icon}
            </div>
            {/* Value + labels stacked */}
            <div className="flex flex-col gap-0.5">
              <p className={`text-2xl font-bold tracking-tight leading-none ${kpi.color}`}>
                {kpi.value}
              </p>
              <p className="text-xs font-semibold text-[#1a2e1c] mt-1.5 leading-snug">{kpi.label}</p>
              <p className="text-[11px] text-[#7a9b7e] leading-relaxed">{kpi.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* ── Filter Bar ── */}
      <FilterBar>
        {/* Search */}
        <div className="relative flex-1" style={{ minWidth: '14rem' }}>
          <Search
            className="absolute inset-y-0 left-3.5 my-auto h-4 w-4 text-[#7a9b7e] pointer-events-none"
            aria-hidden
          />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar operação..."
            className="block w-full rounded-lg border border-[#e8f0e9] bg-[#f9fcf9] pl-10 pr-4 py-2.5 text-sm text-[#1a2e1c] leading-normal placeholder:text-[#7a9b7e] placeholder:font-normal focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10 transition-colors"
          />
        </div>

        {/* Status filters */}
        <div className="flex items-center gap-2 flex-wrap">
          {(
            [
              { key: 'all',        label: 'Todas'      },
              { key: 'ativo',      label: 'Activas'    },
              { key: 'manutencao', label: 'Manutenção' },
            ] as const
          ).map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setStatusFilter(key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                statusFilter === key
                  ? 'bg-[#1a5c2a] text-white'
                  : 'bg-[#f0f7f1] text-[#4a6b4e] hover:bg-[#d9eedd]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </FilterBar>

      {/* ── Operations Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((op, i) => (
          <OpCard key={op.id} op={op} index={i} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#f0f7f1] flex items-center justify-center mb-3">
              <Activity className="h-6 w-6 text-[#7a9b7e]" />
            </div>
            <p className="text-sm font-semibold text-[#1a2e1c]">Nenhuma operação encontrada</p>
            <p className="text-xs text-[#7a9b7e] mt-1">Tente ajustar os filtros de pesquisa</p>
          </div>
        )}
      </div>
    </div>
  );
}
