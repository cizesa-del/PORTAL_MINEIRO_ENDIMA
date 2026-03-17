'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { LayoutDashboard, Activity, Gem, Map, Bell, FileText, Users, Shield, Database, Settings, ArrowRight, TrendingUp } from 'lucide-react';
import { ALERTS_DATA } from '@/data/mock';
import { MINES_DATA } from '@/data/mines';

const MODULES = [
  { icon: LayoutDashboard, label: 'Dashboard', desc: 'KPIs e análise executiva', path: '/portal/dashboard', color: 'from-[#1a5c2a] to-[#2d7a40]' },
  { icon: Activity, label: 'Operações', desc: 'Monitorização em tempo real', path: '/portal/operacoes', color: 'from-[#0d47a1] to-[#1565c0]' },
  { icon: Gem, label: 'Minas', desc: 'Gestão de concessões', path: '/portal/minas', color: 'from-[#4a148c] to-[#6a1b9a]' },
  { icon: Map, label: 'Mapa', desc: 'Zonas mineiras de Angola', path: '/portal/mapa', color: 'from-[#006064] to-[#00838f]' },
  { icon: Bell, label: 'Alertas', desc: 'Notificações e incidentes', path: '/portal/alertas', color: 'from-[#b71c1c] to-[#c62828]', badge: 3 },
  { icon: FileText, label: 'Relatórios', desc: 'Exportação e agendamento', path: '/portal/relatorios', color: 'from-[#e65100] to-[#f57c00]' },
  { icon: Users, label: 'Utilizadores', desc: 'Gestão de acessos', path: '/portal/utilizadores', color: 'from-[#1a237e] to-[#283593]' },
  { icon: Shield, label: 'Auditoria', desc: 'Histórico e compliance', path: '/portal/auditoria', color: 'from-[#37474f] to-[#455a64]' },
  { icon: Database, label: 'SAP', desc: 'Integração ERP', path: '/portal/sap', color: 'from-[#004d40] to-[#00695c]' },
  { icon: Settings, label: 'Configurações', desc: 'Preferências do sistema', path: '/portal/configuracoes', color: 'from-[#212121] to-[#424242]' },
];

export default function PortalPage() {
  const activeMines = MINES_DATA.filter(m => m.status === 'ativo').length;
  const pendingAlerts = ALERTS_DATA.filter(a => a.status === 'pendente').length;

  return (
    <div className="space-y-6 pb-4">
      {/* Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl overflow-hidden relative"
        style={{ background: 'linear-gradient(135deg, #0f3d1c 0%, #1a5c2a 50%, #4caf50 100%)' }}
      >
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="absolute rounded-full border border-white/20"
              style={{ width: `${300 + i * 100}px`, height: `${300 + i * 100}px`, top: `-${50 + i * 20}px`, right: `-${50 + i * 30}px` }} />
          ))}
        </div>
        <div className="relative px-8 py-8 flex items-center gap-6">
          <div className="shrink-0">
            <Image
              src="/logo_horizontal.png"
              alt="ENDIAMA E.P."
              width={180}
              height={52}
              className="object-contain brightness-0 invert"
            />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-1">Portal Mineiro ENDIAMA E.P.</h1>
            <p className="text-[#a5d6a7] text-sm">Sistema integrado de monitorização e gestão das operações diamantíferas de Angola</p>
          </div>
          <div className="hidden md:flex items-center gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-white">{activeMines}</p>
              <p className="text-[#a5d6a7] text-xs">Minas Activas</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-3xl font-bold text-white">24.680</p>
              <p className="text-[#a5d6a7] text-xs">Ct este mês</p>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div>
              <p className="text-3xl font-bold text-[#ff8a80]">{pendingAlerts}</p>
              <p className="text-[#a5d6a7] text-xs">Alertas Pendentes</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Access */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#1a2e1c]">Módulos do Sistema</h2>
          <Link href="/portal/dashboard">
            <div className="flex items-center gap-1.5 text-sm text-[#1a5c2a] hover:underline font-medium">
              <TrendingUp className="h-4 w-4" />
              Ver Dashboard
            </div>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {MODULES.map((mod, i) => (
            <motion.div
              key={mod.path}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={mod.path}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white rounded-2xl p-4 border border-[#e8f0e9] shadow-card cursor-pointer group transition-all h-full"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <mod.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex items-start justify-between gap-1">
                    <div>
                      <p className="text-sm font-semibold text-[#1a2e1c]">{mod.label}</p>
                      <p className="text-xs text-[#7a9b7e] mt-0.5 leading-tight">{mod.desc}</p>
                    </div>
                    {mod.badge && (
                      <span className="shrink-0 w-5 h-5 text-[10px] font-bold bg-red-500 text-white rounded-full flex items-center justify-center">
                        {mod.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-[#1a5c2a] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-xs font-medium">Aceder</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Alerts */}
      <div className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-[#1a2e1c]">Alertas Recentes</h3>
          <Link href="/portal/alertas" className="text-xs text-[#1a5c2a] hover:underline font-medium">Ver todos</Link>
        </div>
        <div className="space-y-2">
          {ALERTS_DATA.slice(0, 4).map(alert => {
            const sev = { critico: 'bg-red-500', alto: 'bg-orange-500', medio: 'bg-amber-500', baixo: 'bg-blue-500', info: 'bg-emerald-500' }[alert.severity];
            return (
              <div key={alert.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f9fcf9] transition-colors">
                <div className={`w-2 h-2 rounded-full shrink-0 ${sev}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#1a2e1c] truncate">{alert.title}</p>
                  <p className="text-xs text-[#7a9b7e]">{alert.mineName || 'Sistema'} • {alert.category}</p>
                </div>
                <span className={`shrink-0 px-2 py-0.5 text-xs rounded-full font-medium ${alert.status === 'pendente' ? 'bg-amber-50 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
                  {alert.status === 'pendente' ? 'Pendente' : alert.status === 'reconhecido' ? 'Reconhecido' : 'Resolvido'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
