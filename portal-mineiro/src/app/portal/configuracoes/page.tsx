'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Bell, Shield, Palette, Database, Globe, Save, Eye, EyeOff } from 'lucide-react';
import Image from 'next/image';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';

const SECTIONS = [
  { id: 'branding', label: 'Branding e Identidade', icon: Palette },
  { id: 'notificacoes', label: 'Notificações', icon: Bell },
  { id: 'seguranca', label: 'Segurança', icon: Shield },
  { id: 'sistema', label: 'Dados do Sistema', icon: Database },
  { id: 'preferencias', label: 'Preferências', icon: Globe },
];

export default function ConfiguracoesPage() {
  const [activeSection, setActiveSection] = useState('branding');
  const [showPass, setShowPass] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Configurações do Sistema"
        subtitle="Personalização, segurança e preferências do Portal Mineiro"
        icon={<Settings className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Configurações' }]}
        actions={
          <Button size="sm" icon={<Save className="h-4 w-4" />} onClick={handleSave}
            variant={saved ? 'success' : 'primary'}>
            {saved ? 'Guardado!' : 'Guardar Alterações'}
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Sidebar nav */}
        <div className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card p-3 h-fit">
          {SECTIONS.map(sec => {
            const Icon = sec.icon;
            return (
              <button key={sec.id} onClick={() => setActiveSection(sec.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                  activeSection === sec.id ? 'bg-[#1a5c2a] text-white' : 'text-[#4a6b4e] hover:bg-[#f0f7f1] hover:text-[#1a5c2a]'}`}>
                <Icon className="h-4 w-4 shrink-0" />
                {sec.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <motion.div key={activeSection} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 bg-white rounded-2xl border border-[#e8f0e9] shadow-card p-6">

          {activeSection === 'branding' && (
            <div className="space-y-6">
              <h3 className="font-semibold text-[#1a2e1c]">Branding e Identidade Visual</h3>
              <div className="flex items-center gap-6 p-5 bg-[#f9fcf9] rounded-xl border border-[#e8f0e9]">
                <Image src="/logo_horizontal.png" alt="ENDIAMA E.P." width={160} height={56} className="object-contain" />
                <div>
                  <p className="font-semibold text-[#1a2e1c]">Logotipo ENDIAMA E.P.</p>
                  <p className="text-sm text-[#7a9b7e] mt-0.5">Logo institucional da empresa</p>
                  <button className="mt-2 text-xs text-[#1a5c2a] hover:underline font-medium">Alterar logotipo</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Nome do Sistema', val: 'Portal Mineiro' },
                  { label: 'Subtítulo', val: 'ENDIAMA E.P.' },
                  { label: 'Versão', val: '1.0.0' },
                  { label: 'Ambiente', val: 'Produção' },
                ].map(f => (
                  <div key={f.label} className="space-y-1.5">
                    <label className="text-sm font-medium text-[#1a2e1c]">{f.label}</label>
                    <input defaultValue={f.val}
                      className="w-full h-10 px-3 rounded-xl border border-[#d1e4d3] text-sm focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#1a2e1c]">Paleta de Cores</p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg border border-[#e8f0e9]" style={{ background: '#1a5c2a' }} />
                    <span className="text-xs text-[#4a6b4e]">Primária</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg border border-[#e8f0e9]" style={{ background: '#4caf50' }} />
                    <span className="text-xs text-[#4a6b4e]">Secundária</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'notificacoes' && (
            <div className="space-y-5">
              <h3 className="font-semibold text-[#1a2e1c]">Configurações de Notificações</h3>
              {[
                { label: 'Alertas Críticos', desc: 'Notificar imediatamente por email', defaultChecked: true },
                { label: 'Relatórios Automáticos', desc: 'Enviar relatórios diários por email', defaultChecked: true },
                { label: 'Sincronização SAP', desc: 'Alertar em falhas de sincronização', defaultChecked: true },
                { label: 'Login de Utilizadores', desc: 'Notificar novos acessos ao sistema', defaultChecked: false },
                { label: 'Alertas de Produção', desc: 'Desvios superiores a 20% do target', defaultChecked: true },
                { label: 'Resumo Semanal', desc: 'Relatório semanal de performance', defaultChecked: false },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-4 bg-[#f9fcf9] rounded-xl border border-[#e8f0e9]">
                  <div>
                    <p className="text-sm font-medium text-[#1a2e1c]">{item.label}</p>
                    <p className="text-xs text-[#7a9b7e]">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={item.defaultChecked} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1a5c2a]" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'seguranca' && (
            <div className="space-y-5">
              <h3 className="font-semibold text-[#1a2e1c]">Segurança e Autenticação</h3>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#1a2e1c]">Senha Actual</label>
                  <div className="relative">
                    <input type={showPass ? 'text' : 'password'} placeholder="••••••••"
                      className="w-full h-11 px-4 pr-12 rounded-xl border border-[#d1e4d3] text-sm focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7a9b7e]">
                      {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#1a2e1c]">Nova Senha</label>
                  <input type="password" placeholder="••••••••"
                    className="w-full h-11 px-4 rounded-xl border border-[#d1e4d3] text-sm focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-[#1a2e1c]">Confirmar Nova Senha</label>
                  <input type="password" placeholder="••••••••"
                    className="w-full h-11 px-4 rounded-xl border border-[#d1e4d3] text-sm focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'Autenticação 2 Factores', desc: 'SMS ou aplicação autenticadora', checked: false },
                  { label: 'Sessão Automática', desc: 'Expirar sessão após 30 minutos de inactividade', checked: true },
                  { label: 'Histórico de Sessões', desc: 'Registar todos os acessos ao sistema', checked: true },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-[#f9fcf9] rounded-xl border border-[#e8f0e9]">
                    <div>
                      <p className="text-sm font-medium text-[#1a2e1c]">{item.label}</p>
                      <p className="text-xs text-[#7a9b7e]">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1a5c2a]" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'sistema' && (
            <div className="space-y-4">
              <h3 className="font-semibold text-[#1a2e1c]">Informações do Sistema</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { label: 'Nome do Sistema', value: 'Portal Mineiro ENDIAMA E.P.' },
                  { label: 'Versão', value: '1.0.0 (Build 2026.03)' },
                  { label: 'Ambiente', value: 'Produção — Angola' },
                  { label: 'Base de Dados', value: 'PostgreSQL 15.x (Pendente)' },
                  { label: 'Framework', value: 'Next.js 15 + TypeScript' },
                  { label: 'Servidor', value: 'Node.js 20 LTS' },
                  { label: 'Última Actualização', value: '16/03/2026 08:00' },
                  { label: 'Estado do Sistema', value: 'Operacional' },
                ].map(item => (
                  <div key={item.label} className="p-3.5 bg-[#f9fcf9] rounded-xl border border-[#e8f0e9]">
                    <p className="text-[10px] text-[#7a9b7e] font-medium uppercase tracking-wide mb-0.5">{item.label}</p>
                    <p className="text-sm font-semibold text-[#1a2e1c]">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'preferencias' && (
            <div className="space-y-5">
              <h3 className="font-semibold text-[#1a2e1c]">Preferências da Interface</h3>
              {[
                { label: 'Idioma do Sistema', type: 'select', options: ['Português (Angola)', 'English', 'Français'] },
                { label: 'Fuso Horário', type: 'select', options: ['Africa/Luanda (UTC+1)', 'UTC', 'Europe/Lisbon'] },
                { label: 'Formato de Data', type: 'select', options: ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'] },
                { label: 'Moeda Principal', type: 'select', options: ['USD (Dólar Americano)', 'AOA (Kwanza)', 'EUR (Euro)'] },
              ].map(f => (
                <div key={f.label} className="space-y-1.5">
                  <label className="text-sm font-medium text-[#1a2e1c]">{f.label}</label>
                  <select className="w-full h-11 px-4 rounded-xl border border-[#d1e4d3] text-sm bg-white focus:outline-none focus:border-[#1a5c2a]">
                    {f.options.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
