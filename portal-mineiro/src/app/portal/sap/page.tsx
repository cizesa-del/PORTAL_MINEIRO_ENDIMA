'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, RefreshCw, CheckCircle, XCircle, Loader2, AlertTriangle, Clock, Wifi, WifiOff } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { SAP_MODULES } from '@/data/mock';
import { formatDateTime, timeAgo } from '@/lib/utils';
import { SAPModule } from '@/types';

const STATUS_CONFIG: Record<SAPModule['status'], { color: string; icon: React.ComponentType<{ className?: string }>; label: string; border: string }> = {
  conectado: { color: 'text-emerald-600 bg-emerald-50', icon: CheckCircle, label: 'Conectado', border: 'border-emerald-200' },
  desconectado: { color: 'text-gray-600 bg-gray-50', icon: WifiOff, label: 'Desconectado', border: 'border-gray-200' },
  sincronizando: { color: 'text-blue-600 bg-blue-50', icon: Loader2, label: 'A Sincronizar', border: 'border-blue-200' },
  erro: { color: 'text-red-600 bg-red-50', icon: XCircle, label: 'Erro', border: 'border-red-200' },
};

const CAT_COLORS: Record<SAPModule['category'], string> = {
  MM: 'bg-orange-100 text-orange-700',
  PM: 'bg-blue-100 text-blue-700',
  'FI-CO': 'bg-purple-100 text-purple-700',
  BI: 'bg-emerald-100 text-emerald-700',
  HR: 'bg-pink-100 text-pink-700',
  SD: 'bg-amber-100 text-amber-700',
};

const SYNC_HISTORY = [
  { time: '2026-03-16T08:15:00Z', module: 'BI', records: 28903, status: 'sucesso' },
  { time: '2026-03-16T08:00:00Z', module: 'PM', records: 1842, status: 'sucesso' },
  { time: '2026-03-16T06:00:00Z', module: 'HR', records: 6108, status: 'sucesso' },
  { time: '2026-03-16T06:00:00Z', module: 'MM', records: 0, status: 'falha' },
  { time: '2026-03-15T14:00:00Z', module: 'SD', records: 0, status: 'falha' },
  { time: '2026-03-15T08:00:00Z', module: 'FI-CO', records: 4521, status: 'sucesso' },
];

export default function SapPage() {
  const [syncing, setSyncing] = useState<string | null>(null);

  const handleSync = (id: string) => {
    setSyncing(id);
    setTimeout(() => setSyncing(null), 2500);
  };

  const connected = SAP_MODULES.filter(m => m.status === 'conectado').length;
  const totalRecords = SAP_MODULES.reduce((a, m) => a + m.recordsSync, 0);

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Integração SAP"
        subtitle="Gestão e monitorização dos conectores ERP — Ambiente de preparação"
        icon={<Database className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'SAP' }]}
        actions={
          <div className="flex items-center gap-2">
            <span className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-700 rounded-xl text-xs font-medium">
              Modo Mock — Integração Pendente
            </span>
            <Button variant="outline" size="sm" icon={<RefreshCw className="h-4 w-4" />}>
              Sincronizar Tudo
            </Button>
          </div>
        }
      />

      {/* Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Módulos Activos', value: connected, total: SAP_MODULES.length, color: 'text-emerald-600' },
          { label: 'Registos Sincronizados', value: totalRecords.toLocaleString('pt-AO'), color: 'text-[#1a5c2a]' },
          { label: 'Erros de Sincronização', value: SAP_MODULES.filter(m => m.status === 'erro' || m.status === 'desconectado').length, color: 'text-red-600' },
          { label: 'Última Sincronização', value: timeAgo(SAP_MODULES.sort((a, b) => b.lastSync.localeCompare(a.lastSync))[0].lastSync), color: 'text-[#1a5c2a]' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="bg-white rounded-xl p-4 border border-[#e8f0e9] shadow-card">
            <p className={`text-xl font-bold ${s.color}`}>
              {s.value}
              {s.total && <span className="text-sm text-[#7a9b7e] font-normal">/{s.total}</span>}
            </p>
            <p className="text-xs text-[#7a9b7e] mt-0.5">{s.label}</p>
          </motion.div>
        ))}
      </div>

      {/* SAP Module Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {SAP_MODULES.map((mod, i) => {
          const cfg = STATUS_CONFIG[mod.status];
          const Icon = cfg.icon;
          const isSyncing = syncing === mod.id || mod.status === 'sincronizando';
          return (
            <motion.div key={mod.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(26,92,42,0.12)' }}
              className={`bg-white rounded-2xl border shadow-card overflow-hidden ${cfg.border}`}
            >
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#f0f7f1] flex items-center justify-center">
                      <span className="text-sm font-black text-[#1a5c2a]">{mod.code}</span>
                    </div>
                    <div>
                      <p className="font-bold text-[#1a2e1c] text-sm">{mod.name}</p>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${CAT_COLORS[mod.category]}`}>{mod.category}</span>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cfg.color}`}>
                    <Icon className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                    {isSyncing ? 'A sincronizar...' : cfg.label}
                  </div>
                </div>

                <p className="text-xs text-[#7a9b7e] leading-relaxed mb-4">{mod.description}</p>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-[#f9fcf9] rounded-lg p-2">
                    <p className="text-[10px] text-[#7a9b7e]">Registos Sync</p>
                    <p className="text-sm font-bold text-[#1a2e1c]">
                      {mod.recordsSync.toLocaleString('pt-AO')}
                    </p>
                  </div>
                  <div className="bg-[#f9fcf9] rounded-lg p-2">
                    <p className="text-[10px] text-[#7a9b7e]">Última Sync</p>
                    <p className="text-xs font-medium text-[#4a6b4e]">{timeAgo(mod.lastSync)}</p>
                  </div>
                </div>

                <button
                  onClick={() => handleSync(mod.id)}
                  disabled={isSyncing}
                  className="w-full h-9 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 border border-[#d1e4d3] hover:bg-[#f0f7f1] text-[#1a5c2a]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                  {isSyncing ? 'A sincronizar...' : 'Forçar Sincronização'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Sync History */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-4 w-4 text-[#7a9b7e]" />
          <h3 className="font-semibold text-[#1a2e1c]">Histórico de Sincronizações</h3>
        </div>
        <div className="space-y-2">
          {SYNC_HISTORY.map((log, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f9fcf9] transition-colors">
              {log.status === 'sucesso'
                ? <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                : <XCircle className="h-4 w-4 text-red-500 shrink-0" />}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${CAT_COLORS[log.module as SAPModule['category']]}`}>{log.module}</span>
                  <span className="text-xs text-[#4a6b4e]">
                    {log.status === 'sucesso' ? `${log.records.toLocaleString('pt-AO')} registos sincronizados` : 'Falha na sincronização'}
                  </span>
                </div>
              </div>
              <span className="text-[11px] text-[#7a9b7e] whitespace-nowrap">{timeAgo(log.time)}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
