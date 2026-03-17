'use client';

import React, { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  Gem,
  DollarSign,
  MapPin,
  AlertTriangle,
  Users,
  TrendingUp,
  Download,
  Filter,
  RefreshCw,
  Loader2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Wifi,
  WifiOff,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { exportDashboardPdf } from '@/lib/exportPdf';
import { KPICard } from '@/components/ui/Card';
import { PageHeader, FilterBar, SectionTitle } from '@/components/ui/PageHeader';
import { StatusPill } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Table } from '@/components/ui/Table';
import {
  KPI_DATA,
  PRODUCTION_30_DAYS,
  REVENUE_MONTHLY,
  PRODUCTION_BY_MINE,
  OPERATIONS_DATA,
  ALERTS_DATA,
} from '@/data/mock';
import { formatNumber, timeAgo } from '@/lib/utils';

const MINE_COLORS = ['#1a5c2a', '#2d7a40', '#4caf50', '#81c784', '#a5d6a7', '#c8e6c9'];

const ICONS: Record<string, React.ReactNode> = {
  gem: <Gem className="h-5 w-5 text-[#1a5c2a]" />,
  'dollar-sign': <DollarSign className="h-5 w-5 text-[#1a5c2a]" />,
  'map-pin': <MapPin className="h-5 w-5 text-[#1a5c2a]" />,
  'alert-triangle': <AlertTriangle className="h-5 w-5 text-[#1a5c2a]" />,
  users: <Users className="h-5 w-5 text-[#1a5c2a]" />,
  'trending-up': <TrendingUp className="h-5 w-5 text-[#1a5c2a]" />,
};

const PERIODS = ['Hoje', '7 Dias', '30 Dias', 'Este Mês', 'Este Trimestre', 'Este Ano'];

const SAP_MODULES = [
  { code: 'MM', label: 'Materials Mgmt', status: 'desconectado' },
  { code: 'PM', label: 'Plant Maintenance', status: 'conectado' },
  { code: 'FI-CO', label: 'Finance & Control', status: 'sincronizando' },
  { code: 'BI', label: 'Business Intelligence', status: 'conectado' },
  { code: 'HR', label: 'Human Resources', status: 'conectado' },
  { code: 'SD', label: 'Sales & Distribution', status: 'erro' },
];

const SAP_STATUS_STYLES: Record<
  string,
  {
    bg: string;
    text: string;
    dot: string;
    Icon: React.FC<{ className?: string }>;
  }
> = {
  conectado: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    dot: 'bg-emerald-500 dot-pulse-active',
    Icon: Wifi,
  },
  sincronizando: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    dot: 'bg-blue-400',
    Icon: RotateCcw,
  },
  desconectado: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    dot: 'bg-red-500',
    Icon: WifiOff,
  },
  erro: {
    bg: 'bg-orange-50',
    text: 'text-orange-700',
    dot: 'bg-orange-500',
    Icon: AlertCircle,
  },
};

const ALERT_SEV: Record<string, { dot: string; icon: React.ReactNode }> = {
  critico: {
    dot: 'bg-red-500',
    icon: <AlertTriangle className="h-3.5 w-3.5 text-red-500" />,
  },
  alto: {
    dot: 'bg-orange-500',
    icon: <AlertTriangle className="h-3.5 w-3.5 text-orange-500" />,
  },
  medio: {
    dot: 'bg-amber-500',
    icon: <AlertCircle className="h-3.5 w-3.5 text-amber-500" />,
  },
  baixo: {
    dot: 'bg-blue-500',
    icon: <AlertCircle className="h-3.5 w-3.5 text-blue-400" />,
  },
  info: {
    dot: 'bg-emerald-500',
    icon: <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />,
  },
};

export default function DashboardPage() {
  const [period, setPeriod] = useState('30 Dias');
  const [loading, setLoading] = useState(false);
  const [exporting, setExporting] = useState(false);

  const productionChartRef = useRef<HTMLDivElement>(null);
  const mineChartRef = useRef<HTMLDivElement>(null);
  const revenueChartRef = useRef<HTMLDivElement>(null);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  const handleExport = useCallback(async () => {
    if (exporting) return;
    setExporting(true);
    try {
      await exportDashboardPdf(
        {
          productionChart: productionChartRef,
          mineChart: mineChartRef,
          revenueChart: revenueChartRef,
        },
        period,
      );
    } catch (err) {
      console.error('Erro ao gerar PDF:', err);
    } finally {
      setExporting(false);
    }
  }, [exporting, period]);

  const opColumns = [
    {
      key: 'mineName',
      header: 'Mina',
      render: (row: typeof OPERATIONS_DATA[0]) => (
        <span className="font-medium text-[#1a2e1c]">{row.mineName}</span>
      ),
    },
    { key: 'province', header: 'Província' },
    {
      key: 'todayProduction',
      header: 'Produção (ct)',
      render: (row: typeof OPERATIONS_DATA[0]) => (
        <span className="tabular-nums font-semibold text-[#1a5c2a]">
          {formatNumber(row.todayProduction)}
        </span>
      ),
      align: 'right' as const,
    },
    {
      key: 'performanceIndex',
      header: 'Performance',
      render: (row: typeof OPERATIONS_DATA[0]) => (
        <div className="flex items-center gap-2">
          <div className="h-1.5 max-w-[80px] flex-1 rounded-full bg-[#e8f0e9]">
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.min(row.performanceIndex, 100)}%`,
                background:
                  row.performanceIndex >= 90
                    ? '#1a5c2a'
                    : row.performanceIndex >= 70
                      ? '#f59e0b'
                      : '#ef4444',
              }}
            />
          </div>
          <span
            className={`tabular-nums text-xs font-semibold ${
              row.performanceIndex >= 90
                ? 'text-emerald-600'
                : row.performanceIndex >= 70
                  ? 'text-amber-600'
                  : 'text-red-500'
            }`}
          >
            {row.performanceIndex}%
          </span>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Estado',
      render: (row: typeof OPERATIONS_DATA[0]) => (
        <StatusPill status={row.status} size="sm" />
      ),
    },
  ];

  const pendingAlerts = ALERTS_DATA.filter(a => a.status === 'pendente').length;

  return (
    <div className="space-y-8 pb-10">
      <PageHeader
        title="Dashboard Executivo"
        subtitle="Visão consolidada das operações mineiras — ENDIAMA E.P."
        icon={<TrendingUp className="h-5 w-5" />}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              icon={<RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />}
              onClick={handleRefresh}
            >
              Actualizar
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              onClick={handleExport}
              disabled={exporting}
            >
              {exporting ? 'A gerar PDF…' : 'Exportar PDF'}
            </Button>
          </div>
        }
      />

      <FilterBar compact>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4a6b4e]">
          <Filter className="h-3.5 w-3.5" />
          <span>Período</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PERIODS.map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`filter-chip ${period === p ? 'filter-chip-on' : 'filter-chip-off'}`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <select className="h-8 rounded-lg border border-[#e8f0e9] bg-white px-3 text-xs text-[#4a6b4e] focus:border-[#1a5c2a] focus:outline-none">
            <option>Todas as Províncias</option>
            <option>Lunda Norte</option>
            <option>Lunda Sul</option>
            <option>Malanje</option>
          </select>
          <select className="h-8 rounded-lg border border-[#e8f0e9] bg-white px-3 text-xs text-[#4a6b4e] focus:border-[#1a5c2a] focus:outline-none">
            <option>Todas as Minas</option>
            <option>Catoca</option>
            <option>Lulo</option>
            <option>Cuango</option>
          </select>
        </div>
      </FilterBar>

      <div className="space-y-4">
        <SectionTitle className="mb-0 px-1">Indicadores Chave de Desempenho</SectionTitle>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6">
          {KPI_DATA.map((kpi, i) => (
            <KPICard
              key={kpi.id}
              title={kpi.title}
              value={kpi.value}
              unit={kpi.unit}
              change={kpi.change}
              changeLabel={kpi.changeLabel}
              trend={kpi.trend}
              icon={ICONS[kpi.icon] || <Gem className="h-5 w-5 text-[#1a5c2a]" />}
              index={i}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-3 mt-12">
        <motion.div
          ref={productionChartRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="xl:col-span-2 rounded-2xl border border-[#e8f0e9] bg-white px-6 py-6 shadow-card"
        >
          <div className="mb-6 flex items-start justify-between gap-5">
            <div>
              <h3 className="text-[18px] font-semibold leading-tight text-[#1a2e1c]">
                Produção Diária (Carats)
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#7a9b7e]">
                Últimos 30 dias — todas as minas
              </p>
            </div>

            <div className="shrink-0 pt-0.5 text-xs text-[#7a9b7e]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-1 w-3 rounded bg-[#1a5c2a]" />
                  Real
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-1 w-3 rounded bg-[#81c784]" />
                  Target
                </span>
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={PRODUCTION_30_DAYS} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a5c2a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1a5c2a" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#81c784" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#81c784" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f4f1" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: '#7a9b7e' }}
                tickLine={false}
                axisLine={false}
                interval={4}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#7a9b7e' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e8f0e9',
                  boxShadow: '0 4px 16px rgba(26,92,42,0.12)',
                  fontSize: '12px',
                }}
                itemStyle={{ color: '#1a2e1c' }}
              />
              <Area
                type="monotone"
                dataKey="secondary"
                stroke="#81c784"
                strokeWidth={1.5}
                fill="url(#targetGrad)"
                dot={false}
                name="Target"
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#1a5c2a"
                strokeWidth={2}
                fill="url(#prodGrad)"
                dot={false}
                name="Real"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          ref={mineChartRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-[#e8f0e9] bg-white px-6 py-6 shadow-card"
        >
          <div className="mb-5">
            <h3 className="text-[18px] font-semibold leading-tight text-[#1a2e1c]">
              Produção por Mina
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#7a9b7e]">
              Distribuição — {period}
            </p>
          </div>

          <ResponsiveContainer width="100%" height={155}>
            <PieChart>
              <Pie
                data={PRODUCTION_BY_MINE}
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={72}
                paddingAngle={2}
                dataKey="value"
              >
                {PRODUCTION_BY_MINE.map((_, i) => (
                  <Cell key={i} fill={MINE_COLORS[i % MINE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  fontSize: '12px',
                  border: '1px solid #e8f0e9',
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="space-y-1.5 border-t border-[#f0f4f1] pt-3">
            {PRODUCTION_BY_MINE.map((item, i) => (
              <div key={item.label} className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: MINE_COLORS[i] }}
                  />
                  <span className="truncate text-xs text-[#4a6b4e]">{item.label}</span>
                </div>
                <span className="shrink-0 tabular-nums text-xs font-semibold text-[#1a2e1c]">
                  {formatNumber(item.value)} ct
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <motion.div
          ref={revenueChartRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-[#e8f0e9] bg-white px-6 py-6 shadow-card"
        >
          <div className="mb-6 flex items-start justify-between gap-5">
            <div>
              <h3 className="text-[18px] font-semibold leading-tight text-[#1a2e1c]">
                Receita Mensal (M USD)
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#7a9b7e]">
                Evolução anual comparativa
              </p>
            </div>

            <div className="shrink-0 pt-0.5 text-xs text-[#7a9b7e]">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-3 rounded bg-[#1a5c2a]" />
                  2026
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-3 rounded bg-[#a5d6a7]" />
                  2025
                </span>
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REVENUE_MONTHLY} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f4f1" />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 10, fill: '#7a9b7e' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#7a9b7e' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  fontSize: '12px',
                  border: '1px solid #e8f0e9',
                }}
              />
              <Bar dataKey="value" name="2026" fill="#1a5c2a" radius={[4, 4, 0, 0]} />
              <Bar dataKey="secondary" name="2025" fill="#a5d6a7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex min-h-[360px] flex-col overflow-hidden rounded-2xl border border-[#e8f0e9] bg-white shadow-card"
        >
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#e8f0e9] px-6 py-5">
            <div>
              <h3 className="text-[18px] font-semibold leading-tight text-[#1a2e1c]">
                Alertas Recentes
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#7a9b7e]">
                Últimas notificações do sistema
              </p>
            </div>

            {pendingAlerts > 0 && (
              <span className="shrink-0 rounded-lg border border-red-100 bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                {pendingAlerts} pendente{pendingAlerts > 1 ? 's' : ''}
              </span>
            )}
          </div>

          <div className="flex-1 divide-y divide-[#f0f4f1]">
            {ALERTS_DATA.slice(0, 5).map(alert => {
              const sev = ALERT_SEV[alert.severity] || ALERT_SEV.info;
              return (
                <div
                  key={alert.id}
                  className="flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-[#f9fcf9]"
                >
                  <div className="shrink-0">{sev.icon}</div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium leading-snug text-[#1a2e1c]">
                      {alert.title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-[#7a9b7e]" />
                      <p className="text-[11px] leading-none text-[#7a9b7e]">{timeAgo(alert.createdAt)}</p>
                      <span className="text-[#c8dfc9]">·</span>
                      <p className="text-[11px] leading-none text-[#7a9b7e]">{alert.category}</p>
                    </div>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      alert.status === 'pendente'
                        ? 'bg-amber-50 text-amber-700'
                        : alert.status === 'reconhecido'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {alert.status === 'pendente'
                      ? 'Pendente'
                      : alert.status === 'reconhecido'
                        ? 'Reconhecido'
                        : 'Resolvido'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="shrink-0 border-t border-[#f0f4f1] bg-[#f9fcf9] px-5 py-3.5">
            <Link
              href="/portal/alertas"
              className="flex items-center gap-1.5 text-xs font-medium text-[#1a5c2a] transition-colors hover:text-[#0f3d1c]"
            >
              Ver todos os alertas
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="pt-1"
      >
        <Table
          data={OPERATIONS_DATA}
          columns={opColumns as Parameters<typeof Table>[0]['columns']}
          title="Resumo Operacional"
          subtitle="Estado actual de todas as operações mineiras activas"
          action={
            <Button variant="outline" size="sm" icon={<Download className="h-4 w-4" />}>
              Exportar CSV
            </Button>
          }
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="overflow-hidden rounded-2xl border border-[#e8f0e9] bg-white shadow-card"
      >
        <div className="flex items-center gap-4 border-b border-[#e8f0e9] px-6 py-5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f0f7f1]">
            <span className="text-xs font-bold text-[#1a5c2a]">SAP</span>
          </div>

          <div className="min-w-0">
            <p className="text-[18px] font-semibold leading-tight text-[#1a2e1c]">
              Estado da Integração SAP
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#7a9b7e]">
              Sincronização em tempo real com os módulos ERP
            </p>
          </div>

          <div className="ml-auto shrink-0">
            <span className="text-[11px] text-[#7a9b7e]">
              {SAP_MODULES.filter(m => m.status === 'conectado').length}/{SAP_MODULES.length} conectados
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 px-5 py-4">
          {SAP_MODULES.map(mod => {
            const s = SAP_STATUS_STYLES[mod.status];
            return (
              <div
                key={mod.code}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs ${s.bg} ${
                  mod.status === 'conectado'
                    ? 'border-emerald-100'
                    : mod.status === 'sincronizando'
                      ? 'border-blue-100'
                      : mod.status === 'erro'
                        ? 'border-orange-100'
                        : 'border-red-100'
                }`}
              >
                <div className={`h-2 w-2 shrink-0 rounded-full ${s.dot}`} />
                <span className={`font-bold ${s.text}`}>{mod.code}</span>
                <span className={`hidden sm:inline ${s.text} opacity-80`}>{mod.label}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}