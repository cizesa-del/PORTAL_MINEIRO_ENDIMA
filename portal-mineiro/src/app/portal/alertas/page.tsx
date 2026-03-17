'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Search, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { PageHeader, FilterBar } from '@/components/ui/PageHeader';
import { SeverityBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ALERTS_DATA } from '@/data/mock';
import { formatDateTime, timeAgo } from '@/lib/utils';
import { Alert, SeverityType } from '@/types';

export default function AlertasPage() {
  const [search, setSearch] = useState('');
  const [sevFilter, setSevFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [alerts, setAlerts] = useState(ALERTS_DATA);

  const filtered = alerts.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      (a.mineName || '').toLowerCase().includes(search.toLowerCase());
    const matchSev = sevFilter === 'all' || a.severity === sevFilter;
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchSev && matchStatus;
  });

  const acknowledge = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'reconhecido' as const } : a));
  };
  const resolve = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'resolvido' as const } : a));
  };

  const counts = {
    critico: alerts.filter(a => a.severity === 'critico' && a.status === 'pendente').length,
    alto: alerts.filter(a => a.severity === 'alto' && a.status === 'pendente').length,
    total: alerts.filter(a => a.status === 'pendente').length,
  };

  const SEV_ICONS: Record<SeverityType, React.ReactNode> = {
    critico: <AlertTriangle className="h-4 w-4 text-red-500" />,
    alto: <AlertTriangle className="h-4 w-4 text-orange-500" />,
    medio: <AlertTriangle className="h-4 w-4 text-amber-500" />,
    baixo: <Info className="h-4 w-4 text-blue-500" />,
    info: <Info className="h-4 w-4 text-emerald-500" />,
  };

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Alertas e Notificações"
        subtitle="Centro de monitorização e resposta a incidentes"
        icon={<Bell className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Alertas' }]}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Críticos Pendentes', value: counts.critico, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
          { label: 'Altos Pendentes', value: counts.alto, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200' },
          { label: 'Total Pendentes', value: counts.total, color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
          { label: 'Resolvidos Hoje', value: alerts.filter(a => a.status === 'resolvido').length, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className={`rounded-xl p-4 border ${item.bg} ${item.border}`}>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-xs text-[#4a6b4e] mt-0.5">{item.label}</p>
          </motion.div>
        ))}
      </div>

      <FilterBar>
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a9b7e]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar alertas..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-[#e8f0e9] text-sm bg-[#f9fcf9] focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
        </div>
        <select value={sevFilter} onChange={e => setSevFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todas as severidades</option>
          <option value="critico">Crítico</option>
          <option value="alto">Alto</option>
          <option value="medio">Médio</option>
          <option value="baixo">Baixo</option>
          <option value="info">Informação</option>
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os estados</option>
          <option value="pendente">Pendente</option>
          <option value="reconhecido">Reconhecido</option>
          <option value="resolvido">Resolvido</option>
        </select>
      </FilterBar>

      {/* Alerts List */}
      <div className="space-y-3">
        {filtered.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-white rounded-2xl border shadow-card p-4 ${
              alert.status === 'resolvido' ? 'opacity-60' : ''
            } ${alert.severity === 'critico' ? 'border-red-200' : 'border-[#e8f0e9]'}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">{SEV_ICONS[alert.severity]}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <SeverityBadge severity={alert.severity} />
                  <span className="text-xs text-[#7a9b7e] bg-[#f0f7f1] px-2 py-0.5 rounded-full">{alert.category}</span>
                  {alert.mineName && (
                    <span className="text-xs text-[#1a5c2a] font-medium">📍 {alert.mineName}</span>
                  )}
                </div>
                <h3 className="font-semibold text-[#1a2e1c] text-sm mb-1">{alert.title}</h3>
                <p className="text-xs text-[#4a6b4e] leading-relaxed">{alert.message}</p>
                <div className="flex items-center gap-3 mt-2 text-[11px] text-[#7a9b7e]">
                  <span>{timeAgo(alert.createdAt)}</span>
                  {alert.assignedTo && <span>Atribuído a: <strong className="text-[#4a6b4e]">{alert.assignedTo}</strong></span>}
                </div>
              </div>
              <div className="flex flex-col gap-1.5 shrink-0">
                {alert.status === 'resolvido' ? (
                  <div className="flex items-center gap-1 text-emerald-600 text-xs font-medium">
                    <CheckCircle className="h-3.5 w-3.5" /> Resolvido
                  </div>
                ) : (
                  <>
                    {alert.status === 'pendente' && (
                      <button onClick={() => acknowledge(alert.id)}
                        className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-medium hover:bg-blue-100 transition-colors whitespace-nowrap">
                        Reconhecer
                      </button>
                    )}
                    <button onClick={() => resolve(alert.id)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-medium hover:bg-emerald-100 transition-colors whitespace-nowrap">
                      Resolver
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#e8f0e9] py-16 text-center">
          <CheckCircle className="h-8 w-8 text-emerald-400 mx-auto mb-3" />
          <p className="font-semibold text-[#1a2e1c]">Nenhum alerta encontrado</p>
          <p className="text-sm text-[#7a9b7e] mt-1">Ajuste os filtros para ver outros resultados</p>
        </div>
      )}
    </div>
  );
}
