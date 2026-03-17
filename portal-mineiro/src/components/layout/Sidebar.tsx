'use client';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Activity, Map, Bell, FileText,
  Users, Shield, Database, Settings, ChevronLeft, ChevronRight,
  LogOut, Gem,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/portal/dashboard' },
  { id: 'operacoes', label: 'Operações', icon: Activity, path: '/portal/operacoes' },
  { id: 'minas', label: 'Minas', icon: Gem, path: '/portal/minas' },
  { id: 'mapa', label: 'Mapa', icon: Map, path: '/portal/mapa' },
  { id: 'alertas', label: 'Alertas', icon: Bell, path: '/portal/alertas', badge: 3 },
  { id: 'relatorios', label: 'Relatórios', icon: FileText, path: '/portal/relatorios' },
  { id: 'utilizadores', label: 'Utilizadores', icon: Users, path: '/portal/utilizadores' },
  { id: 'auditoria', label: 'Auditoria', icon: Shield, path: '/portal/auditoria' },
  { id: 'sap', label: 'Integração SAP', icon: Database, path: '/portal/sap' },
  { id: 'configuracoes', label: 'Configurações', icon: Settings, path: '/portal/configuracoes' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/portal/dashboard') return pathname === '/portal' || pathname === '/portal/dashboard';
    return pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col">

      {/* Logo */}
      <div
        className={cn(
          'flex items-center border-b border-white/10 py-4',
          collapsed ? 'justify-center px-3' : 'px-4'
        )}
        style={{ minHeight: 80 }}
      >
        {collapsed ? (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/10">
            <Image
              src="/logo_horizontal.png"
              alt="ENDIAMA"
              width={70}
              height={30}
              className="object-cover object-left"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <Image
              src="/logo_horizontal.png"
              alt="ENDIAMA E.P. — Portal Mineiro"
              width={176}
              height={42}
              className="object-contain"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </motion.div>
        )}
      </div>

      {/* Navegação */}
      <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-2.5">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.path);
          const Icon = item.icon;

          return (
            <Link key={item.id} href={item.path} onClick={onMobileClose}>
              <motion.div
                whileHover={{ x: collapsed ? 0 : 2 }}
                className={cn(
                  'group relative flex items-center rounded-2xl transition-all duration-200 cursor-pointer',
                  collapsed
                    ? 'mx-auto justify-center p-4 min-h-[56px]'
                    : 'min-h-[58px] py-4 pr-5 pl-8',
                  active
                    ? 'bg-white/15 text-white'
                    : 'text-[#d7ead9] hover:bg-white/10 hover:text-white'
                )}
              >
                {active && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-white"
                  />
                )}

                {!collapsed ? (
                  <div className="flex w-full items-center">
                    <div className="mr-4 flex w-6 shrink-0 justify-center">
                      <Icon
                        className={cn(
                          'h-[1.15rem] w-[1.15rem]',
                          active ? 'text-white' : ''
                        )}
                      />
                    </div>

                    <AnimatePresence>
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 whitespace-nowrap text-[15px] font-medium leading-[1.2]"
                      >
                        {item.label}
                      </motion.span>
                    </AnimatePresence>

                    {item.badge && (
                      <span className="ml-3 min-w-[20px] rounded-full bg-red-500 px-1.5 py-1 text-center text-[10px] font-bold leading-none text-white">
                        {item.badge}
                      </span>
                    )}
                  </div>
                ) : (
                  <>
                    <Icon
                      className={cn(
                        'h-[1.15rem] w-[1.15rem] shrink-0',
                        active ? 'text-white' : ''
                      )}
                    />
                    {item.badge && (
                      <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                    <div className="pointer-events-none absolute left-full z-50 ml-3 whitespace-nowrap rounded-lg border border-white/10 bg-[#0a2e10] px-3 py-2 text-[0.8rem] text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
                      {item.label}
                    </div>
                  </>
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Sair */}
     
{/* Sair */}
<div className="border-t border-white/10 px-4 pt-3 pb-5">
  <Link href="/login">
    {collapsed ? (
      <div className="flex min-h-[56px] items-center justify-center rounded-2xl text-[#d7ead9] transition-all cursor-pointer hover:bg-white/10 hover:text-white">
        <LogOut className="h-[1.15rem] w-[1.15rem] shrink-0" />
      </div>
    ) : (
      <div className="min-h-[58px] rounded-2xl text-[#d7ead9] transition-all cursor-pointer hover:bg-white/10 hover:text-white py-4 pr-5 pl-8">
        <div className="flex w-full items-center">
          <div className="mr-4 flex w-6 shrink-0 justify-center">
            <LogOut className="h-[1.15rem] w-[1.15rem]" />
          </div>
          <span className="flex-1 whitespace-nowrap text-[15px] font-medium leading-[1.2]">
            Sair
          </span>
        </div>
      </div>
    )}
  </Link>
</div>

      {/* Botão de colapsar */}
      <button
        onClick={onToggle}
        className="absolute -right-4 top-[88px] z-30 hidden h-8 w-8 items-center justify-center rounded-full border border-[#e0eae1] bg-white text-[#1a5c2a] shadow-md transition-colors hover:bg-[#f0f7f1] lg:flex"
      >
        {collapsed ? (
          <ChevronRight className="h-3.5 w-3.5" />
        ) : (
          <ChevronLeft className="h-3.5 w-3.5" />
        )}
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 280 }}
        transition={{ duration: 0.28, ease: 'easeInOut' }}
        className="relative hidden h-screen shrink-0 overflow-visible lg:flex lg:flex-col"
        style={{
          background: 'linear-gradient(170deg, #081e0c 0%, #0f3d1c 40%, #1a5c2a 75%, #2d7a40 100%)',
          boxShadow: '2px 0 20px rgba(5,20,8,0.3)',
        }}
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
              onClick={onMobileClose}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="fixed left-0 top-0 bottom-0 z-50 flex w-72 flex-col overflow-hidden lg:hidden"
              style={{
                background: 'linear-gradient(170deg, #081e0c 0%, #0f3d1c 40%, #1a5c2a 75%, #2d7a40 100%)',
                boxShadow: '4px 0 24px rgba(5,20,8,0.4)',
              }}
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}