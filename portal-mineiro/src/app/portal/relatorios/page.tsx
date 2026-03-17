'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Calendar, Clock, CheckCircle, AlertCircle, Loader2, Plus } from 'lucide-react';
import { PageHeader, FilterBar } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { REPORTS_DATA } from '@/data/mock';
import { formatDateTime } from '@/lib/utils';
import { Report } from '@/types';

const STATUS_CONFIG = {
  gerado: { color: 'bg-emerald-50 text-emerald-700', icon: CheckCircle, iconColor: 'text-emerald-500' },
  agendado: { color: 'bg-blue-50 text-blue-700', icon: Calendar, iconColor: 'text-blue-500' },
  processando: { color: 'bg-amber-50 text-amber-700', icon: Loader2, iconColor: 'text-amber-500' },
  erro: { color: 'bg-red-50 text-red-700', icon: AlertCircle, iconColor: 'text-red-500' },
};

const CAT_LABELS: Record<Report['category'], string> = {
  producao: 'Produção',
  financeiro: 'Financeiro',
  operacional: 'Operacional',
  auditoria: 'Auditoria',
  ambiental: 'Ambiental',
};

const FORMAT_COLORS: Record<Report['format'], string> = {
  PDF: 'bg-red-50 text-red-600',
  Excel: 'bg-emerald-50 text-emerald-700',
  CSV: 'bg-blue-50 text-blue-700',
};

export default function RelatoriosPage() {
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = REPORTS_DATA.filter(r => {
    const matchCat = catFilter === 'all' || r.category === catFilter;
    const matchStatus = statusFilter === 'all' || r.status === statusFilter;
    return matchCat && matchStatus;
  });

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Relatórios"
        subtitle="Geração, agendamento e exportação de relatórios operacionais"
        icon={<FileText className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Relatórios' }]}
        actions={
          <Button size="sm" icon={<Plus className="h-4 w-4" />}>
            Novo Relatório
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Gerados', value: REPORTS_DATA.filter(r => r.status === 'gerado').length, color: 'text-emerald-600' },
          { label: 'Agendados', value: REPORTS_DATA.filter(r => r.status === 'agendado').length, color: 'text-blue-600' },
          { label: 'A Processar', value: REPORTS_DATA.filter(r => r.status === 'processando').length, color: 'text-amber-600' },
          { label: 'Com Erros', value: REPORTS_DATA.filter(r => r.status === 'erro').length, color: 'text-red-600' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-xl p-4 border border-[#e8f0e9] shadow-card">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-[#7a9b7e] mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <FilterBar>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todas as categorias</option>
          {Object.entries(CAT_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os estados</option>
          <option value="gerado">Gerado</option>
          <option value="agendado">Agendado</option>
          <option value="processando">A Processar</option>
          <option value="erro">Erro</option>
        </select>
      </FilterBar>

      <div className="space-y-3">
        {filtered.map((report, i) => {
          const cfg = STATUS_CONFIG[report.status];
          const Icon = cfg.icon;
          return (
            <motion.div key={report.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card p-4 flex items-center gap-4 hover:shadow-card-hover transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${cfg.color}`}>
                <Icon className={`h-5 w-5 ${cfg.iconColor} ${report.status === 'processando' ? 'animate-spin' : ''}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                  <h3 className="font-semibold text-[#1a2e1c] text-sm truncate">{report.title}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#7a9b7e]">
                  <span className="bg-[#f0f7f1] text-[#1a5c2a] px-2 py-0.5 rounded-full font-medium">{CAT_LABELS[report.category]}</span>
                  <span className={`px-2 py-0.5 rounded-full font-medium ${FORMAT_COLORS[report.format]}`}>{report.format}</span>
                  <span>Período: {report.period}</span>
                  {report.size && <span>{report.size}</span>}
                </div>
                <p className="text-[11px] text-[#7a9b7e] mt-0.5">
                  Por {report.generatedBy} · {formatDateTime(report.createdAt)}
                  {report.scheduledAt && ` · Agendado: ${formatDateTime(report.scheduledAt)}`}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
                  {report.status === 'gerado' ? 'Gerado' : report.status === 'agendado' ? 'Agendado' : report.status === 'processando' ? 'A processar...' : 'Erro'}
                </span>
                {report.status === 'gerado' && (
                  <Button variant="outline" size="sm" icon={<Download className="h-3.5 w-3.5" />}>
                    Download
                  </Button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Schedule Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-4 w-4 text-[#7a9b7e]" />
          <h3 className="font-semibold text-[#1a2e1c]">Agendamento de Relatórios</h3>
          <span className="px-2 py-0.5 text-[10px] bg-[#f0f7f1] text-[#1a5c2a] rounded-full font-medium">Em breve</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {['Diário — 08:00', 'Semanal — Segundas-feiras', 'Mensal — 1º do mês'].map((sched, i) => (
            <div key={i} className="bg-[#f9fcf9] rounded-xl p-3.5 border border-[#e8f0e9]">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-3.5 w-3.5 text-[#1a5c2a]" />
                <p className="text-xs font-semibold text-[#1a2e1c]">{sched}</p>
              </div>
              <p className="text-xs text-[#7a9b7e]">Relatório de produção automático em PDF</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
