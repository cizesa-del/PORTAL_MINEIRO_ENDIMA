'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Search, Settings, LogOut, Menu, ChevronDown, Sun, Moon } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ALERTS_DATA } from '@/data/mock';

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  '/portal/dashboard':    { title: 'Dashboard Executivo',      subtitle: 'Visão geral das operações'     },
  '/portal/operacoes':    { title: 'Operações Mineiras',       subtitle: 'Monitorização em tempo real'   },
  '/portal/minas':        { title: 'Gestão de Minas',          subtitle: 'Minas activas em Angola'       },
  '/portal/mapa':         { title: 'Mapa das Minas',           subtitle: 'Distribuição geográfica'       },
  '/portal/alertas':      { title: 'Alertas e Notificações',   subtitle: 'Incidentes e avisos'           },
  '/portal/relatorios':   { title: 'Relatórios',               subtitle: 'Análise e exportação'          },
  '/portal/utilizadores': { title: 'Gestão de Utilizadores',   subtitle: 'Contas e permissões'           },
  '/portal/auditoria':    { title: 'Auditoria e Histórico',    subtitle: 'Rastreabilidade total'         },
  '/portal/sap':          { title: 'Integração SAP',           subtitle: 'Módulos conectados'            },
  '/portal/configuracoes':{ title: 'Configurações',            subtitle: 'Preferências do sistema'       },
};

interface TopbarProps {
  onMenuToggle: () => void;
  sidebarCollapsed?: boolean;
}

export function Topbar({ onMenuToggle, sidebarCollapsed }: TopbarProps) {
  const pathname = usePathname();
  const [searchFocused,     setSearchFocused]     = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile,       setShowProfile]       = useState(false);
  const [darkMode,          setDarkMode]          = useState(false);

  const pageInfo = Object.entries(PAGE_TITLES)
    .find(([key]) => pathname.startsWith(key))?.[1]
    ?? { title: 'Portal Mineiro', subtitle: 'ENDIAMA E.P.' };

  const pendingAlerts = ALERTS_DATA.filter(a => a.status === 'pendente').length;

  return (
    <header
      className="sticky top-0 z-30 flex items-center gap-3 px-5 lg:px-6"
      style={{
        height: 60,
        background: '#ffffff',
        borderBottom: '1px solid #e8f0e9',
        boxShadow: '0 1px 8px rgba(15,61,28,0.06)',
      }}
    >
      {/* Mobile menu */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 rounded-xl hover:bg-[#f0f7f1] text-[#1a5c2a] transition-colors shrink-0"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Título da página */}
      <div className="hidden sm:flex flex-col justify-center shrink-0" style={{ minWidth: 0 }}>
        <h2 style={{
          fontSize: '0.9rem', fontWeight: 700, color: '#0f2211',
          margin: 0, lineHeight: 1.2, whiteSpace: 'nowrap',
          letterSpacing: '-0.01em',
        }}>
          {pageInfo.title}
        </h2>
        <p style={{
          fontSize: '0.67rem', color: '#7a9b7e', margin: 0,
          lineHeight: 1.2, whiteSpace: 'nowrap',
        }}>
          {pageInfo.subtitle}
        </p>
      </div>

      {/* Search — grows to fill available space */}
      <div className="flex-1" style={{ maxWidth: 360, marginLeft: 'auto', marginRight: 'auto' }}>
        <div style={{ position: 'relative' }}>
          <Search
            size={14} color="#7a9b7e"
            style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            type="text"
            placeholder="Pesquisar minas, relatórios, alertas…"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{
              width: '100%', height: 36, paddingLeft: 32, paddingRight: 14,
              borderRadius: 10,
              border: searchFocused ? '1.5px solid #1a5c2a' : '1.5px solid #e4ede5',
              background: searchFocused ? '#fff' : '#f8fbf8',
              fontSize: '0.78rem', color: '#1a2e1c', outline: 'none',
              boxShadow: searchFocused ? '0 0 0 3px rgba(26,92,42,0.08)' : 'none',
              transition: 'all 0.18s ease',
              fontFamily: 'inherit',
            }}
          />
        </div>
      </div>

      {/* Ações à direita */}
      <div className="flex items-center gap-1.5 shrink-0 ml-auto">

        {/* Theme toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="hidden sm:flex p-2 rounded-xl hover:bg-[#f0f7f1] transition-colors"
          style={{ color: '#7a9b7e' }}
          title={darkMode ? 'Modo claro' : 'Modo escuro'}
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notificações */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
            className="relative p-2 rounded-xl hover:bg-[#f0f7f1] transition-colors"
            style={{ color: '#7a9b7e' }}
          >
            <Bell size={17} />
            {pendingAlerts > 0 && (
              <span
                className="absolute top-1 right-1 flex items-center justify-center text-white font-bold"
                style={{
                  width: 16, height: 16, borderRadius: '50%',
                  background: '#ef4444', fontSize: '0.55rem',
                }}
              >
                {pendingAlerts}
              </span>
            )}
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute', right: 0, top: '100%', marginTop: 8,
                  width: 300, background: '#fff', borderRadius: 16,
                  boxShadow: '0 8px 32px rgba(10,40,16,0.14)', border: '1px solid #e8f0e9',
                  overflow: 'hidden', zIndex: 50,
                }}
              >
                <div style={{
                  padding: '12px 16px', borderBottom: '1px solid #f0f4f1',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1a2e1c' }}>Notificações</span>
                  <span style={{
                    fontSize: '0.68rem', background: '#fef2f2', color: '#dc2626',
                    borderRadius: 20, padding: '2px 8px', fontWeight: 600,
                  }}>
                    {pendingAlerts} pendentes
                  </span>
                </div>
                <div style={{ maxHeight: 240, overflowY: 'auto' }}>
                  {ALERTS_DATA.slice(0, 5).map(alert => (
                    <div key={alert.id} style={{
                      padding: '10px 16px', borderBottom: '1px solid #f5f8f5',
                    }}>
                      <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#1a2e1c', margin: '0 0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {alert.title}
                      </p>
                      <p style={{ fontSize: '0.68rem', color: '#7a9b7e', margin: 0 }}>
                        {alert.mineName || 'Sistema'} · {alert.category}
                      </p>
                    </div>
                  ))}
                </div>
                <div style={{ padding: '10px 16px' }}>
                  <Link
                    href="/portal/alertas"
                    onClick={() => setShowNotifications(false)}
                    style={{
                      display: 'block', textAlign: 'center', fontSize: '0.75rem',
                      color: '#1a5c2a', fontWeight: 600, textDecoration: 'none',
                    }}
                  >
                    Ver todos os alertas →
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Perfil */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '5px 10px 5px 5px',
              borderRadius: 12,
              background: 'transparent', border: 'none', cursor: 'pointer',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#f0f7f1')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <div style={{
              width: 32, height: 32, borderRadius: 9,
              background: 'linear-gradient(135deg, #0f3d1c 0%, #2d7a40 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ color: '#fff', fontSize: '0.68rem', fontWeight: 700 }}>MS</span>
            </div>
            <div className="hidden sm:block" style={{ textAlign: 'left' }}>
              <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#0f2211', margin: 0, lineHeight: 1.2, whiteSpace: 'nowrap' }}>
                Manuel Sebastião
              </p>
              <p style={{ fontSize: '0.62rem', color: '#7a9b7e', margin: 0, lineHeight: 1.2 }}>
                Administrador
              </p>
            </div>
            <ChevronDown size={13} color="#9ab8a0" className="hidden sm:block" />
          </button>

          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'absolute', right: 0, top: '100%', marginTop: 8,
                  width: 220, background: '#fff', borderRadius: 16,
                  boxShadow: '0 8px 32px rgba(10,40,16,0.14)', border: '1px solid #e8f0e9',
                  overflow: 'hidden', zIndex: 50,
                }}
              >
                <div style={{ padding: '13px 16px', borderBottom: '1px solid #f0f4f1' }}>
                  <p style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1a2e1c', margin: '0 0 2px' }}>Manuel Sebastião</p>
                  <p style={{ fontSize: '0.7rem', color: '#7a9b7e', margin: 0 }}>manuel.sebastiao@endiama.ao</p>
                </div>
                <div style={{ padding: 6 }}>
                  <Link href="/portal/configuracoes" onClick={() => setShowProfile(false)}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '9px 12px', borderRadius: 10,
                      cursor: 'pointer', transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#f0f7f1')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <Settings size={15} color="#7a9b7e" />
                      <span style={{ fontSize: '0.8rem', color: '#1a2e1c', fontWeight: 500 }}>Configurações</span>
                    </div>
                  </Link>
                  <Link href="/login" onClick={() => setShowProfile(false)}>
                    <div style={{
                      display: 'flex', alignItems: 'center', gap: 10,
                      padding: '9px 12px', borderRadius: 10,
                      cursor: 'pointer', transition: 'background 0.15s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#fef2f2')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <LogOut size={15} color="#ef4444" />
                      <span style={{ fontSize: '0.8rem', color: '#ef4444', fontWeight: 600 }}>Sair</span>
                    </div>
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Click-fora fecha dropdowns */}
      {(showNotifications || showProfile) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setShowNotifications(false); setShowProfile(false); }}
        />
      )}
    </header>
  );
}
