'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Gem, Search, Filter, MapPin, Users, TrendingUp, ArrowRight, Eye } from 'lucide-react';
import { PageHeader, FilterBar } from '@/components/ui/PageHeader';
import { StatusPill } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MINES_DATA } from '@/data/mines';
import { formatNumber } from '@/lib/utils';
import { Mine } from '@/types';

const RISK_COLORS = {
  baixo: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  medio: 'bg-amber-50 text-amber-700 border-amber-200',
  alto: 'bg-red-50 text-red-700 border-red-200',
};

const TYPE_LABELS: Record<Mine['type'], string> = {
  kimberlito: 'Kimberlito',
  aluvionar: 'Aluvionar',
  industrial: 'Industrial',
  artisanal: 'Artisanal',
};

export default function MinasPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [view, setView] = useState<'grid' | 'table'>('grid');

  const filtered = MINES_DATA.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.province.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || m.status === statusFilter;
    const matchType = typeFilter === 'all' || m.type === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Gestão de Minas"
        subtitle={`${MINES_DATA.length} concessões registadas — ${MINES_DATA.filter(m => m.status === 'ativo').length} activas`}
        icon={<Gem className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Minas' }]}
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total de Minas', value: MINES_DATA.length, color: 'text-[#1a5c2a]' },
          { label: 'Activas', value: MINES_DATA.filter(m => m.status === 'ativo').length, color: 'text-emerald-600' },
          { label: 'Em Manutenção', value: MINES_DATA.filter(m => m.status === 'manutencao').length, color: 'text-amber-600' },
          { label: 'Suspensas/Inactivas', value: MINES_DATA.filter(m => ['suspenso', 'inativo'].includes(m.status)).length, color: 'text-red-500' },
        ].map((item, i) => (
          <motion.div key={item.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-xl p-4 border border-[#e8f0e9] shadow-card">
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-xs text-[#7a9b7e] mt-0.5">{item.label}</p>
          </motion.div>
        ))}
      </div>

      <FilterBar>
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a9b7e]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar mina ou província..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-[#e8f0e9] text-sm text-[#1a2e1c] bg-[#f9fcf9] focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os estados</option>
          <option value="ativo">Activo</option>
          <option value="manutencao">Manutenção</option>
          <option value="suspenso">Suspenso</option>
          <option value="inativo">Inactivo</option>
        </select>
        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os tipos</option>
          <option value="kimberlito">Kimberlito</option>
          <option value="aluvionar">Aluvionar</option>
        </select>
        <div className="ml-auto flex items-center gap-1 p-1 bg-[#f0f7f1] rounded-lg">
          {(['grid', 'table'] as const).map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${view === v ? 'bg-white text-[#1a5c2a] shadow-sm' : 'text-[#7a9b7e] hover:text-[#1a5c2a]'}`}>
              {v === 'grid' ? 'Cards' : 'Tabela'}
            </button>
          ))}
        </div>
      </FilterBar>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((mine, i) => (
            <motion.div key={mine.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
              <motion.div whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(26,92,42,0.14)' }}
                className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card overflow-hidden cursor-pointer group">
                {/* Header gradient */}
                <div className="h-2 w-full" style={{ background: 'linear-gradient(to right, #1a5c2a, #4caf50)' }} />
                <div className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-[#1a2e1c] text-base">{mine.name}</h3>
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-[#7a9b7e]">
                        <MapPin className="h-3 w-3" />
                        <span>{mine.province}</span>
                      </div>
                    </div>
                    <StatusPill status={mine.status} size="sm" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4">
                    <div className="bg-[#f9fcf9] rounded-xl p-3">
                      <p className="text-[10px] text-[#7a9b7e] font-medium uppercase tracking-wide mb-0.5">Produção Média</p>
                      <p className="text-sm font-bold text-[#1a5c2a]">{formatNumber(mine.productionAvg)} <span className="text-xs font-normal text-[#7a9b7e]">ct/dia</span></p>
                    </div>
                    <div className="bg-[#f9fcf9] rounded-xl p-3">
                      <p className="text-[10px] text-[#7a9b7e] font-medium uppercase tracking-wide mb-0.5">Trabalhadores</p>
                      <p className="text-sm font-bold text-[#1a2e1c]">{formatNumber(mine.workers)}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-[#f0f7f1] text-[#1a5c2a] text-[10px] font-medium">
                        {TYPE_LABELS[mine.type]}
                      </span>
                      <span className={`px-2 py-0.5 rounded-full border text-[10px] font-medium ${RISK_COLORS[mine.riskLevel]}`}>
                        Risco {mine.riskLevel}
                      </span>
                    </div>
                    <Link href={`/portal/minas/${mine.id}`}>
                      <button className="flex items-center gap-1.5 text-xs text-[#1a5c2a] font-semibold group-hover:gap-2.5 transition-all">
                        <Eye className="h-3.5 w-3.5" />
                        Detalhes
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-card border border-[#e8f0e9] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f0f7f1] border-b border-[#e8f0e9]">
                  {['Mina', 'Província', 'Tipo', 'Produção Média', 'Trabalhadores', 'Risco', 'Estado', 'Acção'].map(h => (
                    <th key={h} className="px-4 py-3 text-xs font-semibold text-[#1a5c2a] uppercase tracking-wider text-left whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((mine, i) => (
                  <tr key={mine.id} className={`border-b border-[#f0f4f1] hover:bg-[#f9fcf9] transition-colors ${i % 2 ? 'bg-[#fafcfa]' : 'bg-white'}`}>
                    <td className="px-4 py-3 font-semibold text-[#1a2e1c]">{mine.name}</td>
                    <td className="px-4 py-3 text-[#4a6b4e]">{mine.province}</td>
                    <td className="px-4 py-3"><span className="px-2 py-0.5 rounded-full bg-[#f0f7f1] text-[#1a5c2a] text-xs font-medium">{TYPE_LABELS[mine.type]}</span></td>
                    <td className="px-4 py-3 font-semibold text-[#1a5c2a]">{formatNumber(mine.productionAvg)} ct/dia</td>
                    <td className="px-4 py-3">{formatNumber(mine.workers)}</td>
                    <td className="px-4 py-3"><span className={`px-2 py-0.5 rounded-full border text-xs font-medium ${RISK_COLORS[mine.riskLevel]}`}>Risco {mine.riskLevel}</span></td>
                    <td className="px-4 py-3"><StatusPill status={mine.status} size="sm" /></td>
                    <td className="px-4 py-3">
                      <Link href={`/portal/minas/${mine.id}`}>
                        <button className="flex items-center gap-1 text-xs text-[#1a5c2a] font-medium hover:underline">
                          <Eye className="h-3.5 w-3.5" /> Ver detalhes
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {filtered.length === 0 && (
        <div className="bg-white rounded-2xl border border-[#e8f0e9] py-16 text-center">
          <Gem className="h-8 w-8 text-[#a5d6a7] mx-auto mb-3" />
          <p className="font-semibold text-[#1a2e1c]">Nenhuma mina encontrada</p>
          <p className="text-sm text-[#7a9b7e] mt-1">Ajuste os filtros para ver resultados</p>
        </div>
      )}
    </div>
  );
}
