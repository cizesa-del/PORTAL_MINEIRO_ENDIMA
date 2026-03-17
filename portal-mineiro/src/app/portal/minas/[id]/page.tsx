'use client';
import React, { use } from 'react';
import { motion } from 'framer-motion';
import { notFound } from 'next/navigation';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MapPin, Users, Layers, Calendar, AlertTriangle, FileText, TrendingUp, Activity, Package, Clock } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusPill, SeverityBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { getMineById } from '@/data/mines';
import { ALERTS_DATA, generateProductionHistory } from '@/data/mock';
import { formatNumber, formatDate, timeAgo } from '@/lib/utils';

interface Props { params: Promise<{ id: string }> }

export default function MineDetailPage({ params }: Props) {
  const { id } = use(params);
  const mine = getMineById(id);
  if (!mine) notFound();

  const history = generateProductionHistory(mine.id, mine.productionAvg);
  const mineAlerts = ALERTS_DATA.filter(a => a.mineId === mine.id);

  const EVENTS = [
    { date: '2026-03-16', type: 'Produção', desc: `Turno da manhã: ${formatNumber(Math.floor(mine.productionAvg * 1.1))} ct registados`, color: 'bg-emerald-500' },
    { date: '2026-03-15', type: 'Manutenção', desc: 'Manutenção preventiva programada concluída — Escavadora #3', color: 'bg-blue-500' },
    { date: '2026-03-14', type: 'Segurança', desc: 'Inspecção de segurança realizada pelo departamento HSE', color: 'bg-purple-500' },
    { date: '2026-03-12', type: 'Produção', desc: `Recorde semanal: ${formatNumber(Math.floor(mine.productionAvg * 1.25))} ct em turno único`, color: 'bg-emerald-500' },
    { date: '2026-03-10', type: 'Relatório', desc: 'Relatório mensal de produção submetido à direcção', color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title={mine.name}
        subtitle={`${mine.province} · ${mine.concessionNumber}`}
        icon={<Layers className="h-5 w-5" />}
        breadcrumbs={[
          { label: 'Portal', href: '/portal' },
          { label: 'Minas', href: '/portal/minas' },
          { label: mine.name },
        ]}
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" icon={<FileText className="h-4 w-4" />}>Relatório</Button>
            <Button size="sm" icon={<Activity className="h-4 w-4" />}>Ver Operações</Button>
          </div>
        }
      />

      {/* Hero Card */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl overflow-hidden border border-[#e8f0e9] shadow-card"
        style={{ background: 'linear-gradient(135deg, #0f3d1c 0%, #1a5c2a 60%, #2d7a40 100%)' }}
      >
        <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-white space-y-1">
            <div className="flex items-center gap-2 mb-2">
              <StatusPill status={mine.status} />
              <span className="text-xs text-[#a5d6a7] bg-white/10 px-2 py-0.5 rounded-full">
                {mine.type === 'kimberlito' ? 'Kimberlito' : 'Aluvionar'}
              </span>
              <span className="text-xs text-[#a5d6a7] bg-white/10 px-2 py-0.5 rounded-full">
                Risco {mine.riskLevel}
              </span>
            </div>
            <p className="text-[#a5d6a7] text-sm">{mine.description}</p>
          </div>
          <div className="flex gap-6 text-center shrink-0">
            <div>
              <p className="text-2xl font-bold text-white">{formatNumber(mine.productionAvg)}</p>
              <p className="text-xs text-[#a5d6a7]">ct/dia médio</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="text-2xl font-bold text-white">{formatNumber(mine.workers)}</p>
              <p className="text-xs text-[#a5d6a7]">Trabalhadores</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="text-2xl font-bold text-white">{mine.startYear}</p>
              <p className="text-xs text-[#a5d6a7]">Ano de início</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { icon: MapPin, label: 'Localização', value: mine.province, sub: `${mine.coordinates[0].toFixed(2)}°, ${mine.coordinates[1].toFixed(2)}°` },
          { icon: Layers, label: 'Área', value: `${formatNumber(mine.area)} km²`, sub: mine.depth ? `Profundidade: ${mine.depth}m` : 'Operação de superfície' },
          { icon: Users, label: 'Operador', value: mine.operator.split('/')[0].trim(), sub: 'Operador principal' },
          { icon: Calendar, label: 'Concessão', value: `Desde ${mine.startYear}`, sub: mine.concessionNumber.slice(-8) },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-2xl p-4 border border-[#e8f0e9] shadow-card">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-lg bg-[#f0f7f1]">
                <item.icon className="h-4 w-4 text-[#1a5c2a]" />
              </div>
              <p className="text-xs font-medium text-[#7a9b7e]">{item.label}</p>
            </div>
            <p className="text-sm font-bold text-[#1a2e1c]">{item.value}</p>
            <p className="text-xs text-[#7a9b7e] mt-0.5">{item.sub}</p>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Production Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="xl:col-span-2 bg-white rounded-2xl p-5 border border-[#e8f0e9] shadow-card">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-[#1a2e1c]">Produção — Últimos 14 Dias</h3>
              <p className="text-xs text-[#7a9b7e] mt-0.5">Carats extraídos por dia</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={history} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="mineGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a5c2a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#1a5c2a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f4f1" />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#7a9b7e' }} tickLine={false} axisLine={false}
                tickFormatter={(v: string) => v.slice(5)} />
              <YAxis tick={{ fontSize: 10, fill: '#7a9b7e' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '12px', border: '1px solid #e8f0e9' }}
                formatter={(v) => [`${formatNumber(Number(v))} ct`, 'Produção']} />
              <Area type="monotone" dataKey="carats" stroke="#1a5c2a" strokeWidth={2} fill="url(#mineGrad)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Alerts */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-5 border border-[#e8f0e9] shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-[#1a2e1c]">Alertas da Mina</h3>
            <AlertTriangle className="h-4 w-4 text-[#7a9b7e]" />
          </div>
          {mineAlerts.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center mx-auto mb-2">
                <AlertTriangle className="h-5 w-5 text-emerald-400" />
              </div>
              <p className="text-sm font-medium text-[#1a2e1c]">Sem alertas activos</p>
              <p className="text-xs text-[#7a9b7e] mt-0.5">Operação normal</p>
            </div>
          ) : (
            <div className="space-y-3">
              {mineAlerts.map(alert => (
                <div key={alert.id} className="p-3 rounded-xl border border-[#f0f4f1]">
                  <div className="flex items-center gap-2 mb-1">
                    <SeverityBadge severity={alert.severity} />
                  </div>
                  <p className="text-xs font-medium text-[#1a2e1c]">{alert.title}</p>
                  <p className="text-[11px] text-[#7a9b7e] mt-0.5">{timeAgo(alert.createdAt)}</p>
                </div>
              ))}
            </div>
          )}

          {/* Inventory */}
          <div className="mt-5 pt-4 border-t border-[#f0f4f1]">
            <div className="flex items-center gap-2 mb-3">
              <Package className="h-4 w-4 text-[#7a9b7e]" />
              <h4 className="text-sm font-semibold text-[#1a2e1c]">Inventário / Stock</h4>
            </div>
            {[
              { label: 'Combustível', pct: 72 },
              { label: 'Peças Sobressalentes', pct: 45 },
              { label: 'Materiais Explosivos', pct: 88 },
              { label: 'EPI / Segurança', pct: 93 },
            ].map(item => (
              <div key={item.label} className="mb-2.5">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#4a6b4e]">{item.label}</span>
                  <span className="font-medium text-[#1a2e1c]">{item.pct}%</span>
                </div>
                <div className="h-1.5 bg-[#e8f0e9] rounded-full">
                  <div className="h-full rounded-full transition-all" style={{
                    width: `${item.pct}%`,
                    background: item.pct > 70 ? '#1a5c2a' : item.pct > 40 ? '#f59e0b' : '#ef4444'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Timeline */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl p-5 border border-[#e8f0e9] shadow-card">
        <div className="flex items-center gap-2 mb-5">
          <Clock className="h-4 w-4 text-[#7a9b7e]" />
          <h3 className="font-semibold text-[#1a2e1c]">Timeline de Eventos</h3>
        </div>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-[#e8f0e9]" />
          <div className="space-y-4">
            {EVENTS.map((evt, i) => (
              <div key={i} className="flex gap-4">
                <div className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ml-[11px] relative z-10 ${evt.color}`} />
                <div className="flex-1 min-w-0 pb-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-semibold text-[#1a2e1c]">{evt.type}</span>
                    <span className="text-[10px] text-[#7a9b7e]">{formatDate(evt.date)}</span>
                  </div>
                  <p className="text-xs text-[#4a6b4e]">{evt.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
