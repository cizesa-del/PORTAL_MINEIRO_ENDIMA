'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, CheckCircle, XCircle, AlertTriangle, Clock } from 'lucide-react';
import { PageHeader, FilterBar } from '@/components/ui/PageHeader';
import { AUDIT_DATA } from '@/data/mock';
import { formatDateTime, getInitials } from '@/lib/utils';

export default function AuditoriaPage() {
  const [search, setSearch] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = AUDIT_DATA.filter(log => {
    const matchSearch = log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.action.toLowerCase().includes(search.toLowerCase()) ||
      log.detail.toLowerCase().includes(search.toLowerCase());
    const matchModule = moduleFilter === 'all' || log.module === moduleFilter;
    const matchStatus = statusFilter === 'all' || log.status === statusFilter;
    return matchSearch && matchModule && matchStatus;
  });

  const modules = [...new Set(AUDIT_DATA.map(l => l.module))];

  const STATUS_ICONS = {
    sucesso: <CheckCircle className="h-4 w-4 text-emerald-500" />,
    falha: <XCircle className="h-4 w-4 text-red-500" />,
    aviso: <AlertTriangle className="h-4 w-4 text-amber-500" />,
  };

  const STATUS_COLORS = {
    sucesso: 'bg-emerald-50 text-emerald-700',
    falha: 'bg-red-50 text-red-700',
    aviso: 'bg-amber-50 text-amber-700',
  };

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Auditoria e Histórico"
        subtitle="Registo completo de acções e eventos do sistema"
        icon={<Shield className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Auditoria' }]}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total de Eventos', value: AUDIT_DATA.length, color: 'text-[#1a5c2a]' },
          { label: 'Sucesso', value: AUDIT_DATA.filter(l => l.status === 'sucesso').length, color: 'text-emerald-600' },
          { label: 'Falhas', value: AUDIT_DATA.filter(l => l.status === 'falha').length, color: 'text-red-600' },
          { label: 'Avisos', value: AUDIT_DATA.filter(l => l.status === 'aviso').length, color: 'text-amber-600' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-xl p-4 border border-[#e8f0e9] shadow-card">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-[#7a9b7e] mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <FilterBar>
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a9b7e]" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar logs..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-[#e8f0e9] text-sm bg-[#f9fcf9] focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
        </div>
        <select value={moduleFilter} onChange={e => setModuleFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os módulos</option>
          {modules.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os estados</option>
          <option value="sucesso">Sucesso</option>
          <option value="falha">Falha</option>
          <option value="aviso">Aviso</option>
        </select>
      </FilterBar>

      {/* Timeline Log */}
      <div className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#f0f7f1] border-b border-[#e8f0e9]">
                {['Utilizador', 'Acção', 'Módulo', 'Detalhe', 'IP', 'Data/Hora', 'Estado'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-[#1a5c2a] uppercase tracking-wider text-left whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((log, i) => (
                <motion.tr key={log.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className={`border-b border-[#f0f4f1] hover:bg-[#f9fcf9] transition-colors ${i % 2 ? 'bg-[#fafcfa]' : 'bg-white'}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                        style={{ background: 'linear-gradient(135deg, #1a5c2a, #4caf50)' }}>
                        {getInitials(log.user)}
                      </div>
                      <span className="text-xs font-medium text-[#1a2e1c] whitespace-nowrap">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-medium text-[#1a2e1c] whitespace-nowrap">{log.action}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 bg-[#f0f7f1] text-[#1a5c2a] rounded-full text-[10px] font-medium whitespace-nowrap">{log.module}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#4a6b4e] max-w-xs truncate">{log.detail}</td>
                  <td className="px-4 py-3 text-xs text-[#7a9b7e] font-mono">{log.ip}</td>
                  <td className="px-4 py-3 text-xs text-[#7a9b7e] whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDateTime(log.timestamp)}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      {STATUS_ICONS[log.status]}
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${STATUS_COLORS[log.status]}`}>
                        {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                      </span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
