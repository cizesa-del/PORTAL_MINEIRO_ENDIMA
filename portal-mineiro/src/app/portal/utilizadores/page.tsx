'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Search, Plus, Edit, Lock, UserX, Shield } from 'lucide-react';
import { PageHeader, FilterBar } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { USERS_DATA } from '@/data/mock';
import { formatDateTime, getInitials, timeAgo } from '@/lib/utils';
import { User } from '@/types';

const ROLE_LABELS: Record<User['role'], string> = {
  admin: 'Administrador',
  gestor: 'Gestor',
  operador: 'Operador',
  analista: 'Analista',
  visualizador: 'Visualizador',
};

const ROLE_COLORS: Record<User['role'], string> = {
  admin: 'bg-purple-100 text-purple-700',
  gestor: 'bg-blue-100 text-blue-700',
  operador: 'bg-amber-100 text-amber-700',
  analista: 'bg-emerald-100 text-emerald-700',
  visualizador: 'bg-gray-100 text-gray-600',
};

export default function UtilizadoresPage() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showModal, setShowModal] = useState(false);

  const filtered = USERS_DATA.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.department.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    const matchStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  return (
    <div className="space-y-6 pb-4">
      <PageHeader
        title="Gestão de Utilizadores"
        subtitle="Administração de contas, perfis e permissões de acesso"
        icon={<Users className="h-5 w-5" />}
        breadcrumbs={[{ label: 'Portal', href: '/portal' }, { label: 'Utilizadores' }]}
        actions={
          <Button size="sm" icon={<Plus className="h-4 w-4" />} onClick={() => { setSelectedUser(null); setShowModal(true); }}>
            Novo Utilizador
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total', value: USERS_DATA.length, color: 'text-[#1a5c2a]' },
          { label: 'Activos', value: USERS_DATA.filter(u => u.status === 'ativo').length, color: 'text-emerald-600' },
          { label: 'Suspensos', value: USERS_DATA.filter(u => u.status !== 'ativo').length, color: 'text-red-600' },
          { label: 'Administradores', value: USERS_DATA.filter(u => u.role === 'admin').length, color: 'text-purple-600' },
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
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar utilizador..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-[#e8f0e9] text-sm bg-[#f9fcf9] focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
        </div>
        <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os perfis</option>
          {Object.entries(ROLE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="h-9 px-3 rounded-lg border border-[#e8f0e9] text-xs text-[#4a6b4e] bg-white">
          <option value="all">Todos os estados</option>
          <option value="ativo">Activo</option>
          <option value="suspenso">Suspenso</option>
        </select>
      </FilterBar>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-[#e8f0e9] shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#f0f7f1] border-b border-[#e8f0e9]">
                {['Utilizador', 'Email', 'Departamento', 'Perfil', 'Último Login', 'Estado', 'Acções'].map(h => (
                  <th key={h} className="px-4 py-3 text-xs font-semibold text-[#1a5c2a] uppercase tracking-wider text-left whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, i) => (
                <motion.tr key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className={`border-b border-[#f0f4f1] hover:bg-[#f9fcf9] transition-colors ${i % 2 ? 'bg-[#fafcfa]' : 'bg-white'}`}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                        style={{ background: 'linear-gradient(135deg, #1a5c2a, #4caf50)' }}>
                        {getInitials(user.name)}
                      </div>
                      <span className="font-medium text-[#1a2e1c]">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#4a6b4e] text-xs">{user.email}</td>
                  <td className="px-4 py-3 text-[#4a6b4e] text-xs">{user.department}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${ROLE_COLORS[user.role]}`}>
                      {ROLE_LABELS[user.role]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#7a9b7e]">{timeAgo(user.lastLogin)}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                      user.status === 'ativo' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'ativo' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                      {user.status === 'ativo' ? 'Activo' : 'Suspenso'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => { setSelectedUser(user); setShowModal(true); }}
                        className="p-1.5 rounded-lg hover:bg-[#f0f7f1] text-[#7a9b7e] hover:text-[#1a5c2a] transition-colors">
                        <Edit className="h-3.5 w-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-[#7a9b7e] hover:text-blue-600 transition-colors">
                        <Lock className="h-3.5 w-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-[#7a9b7e] hover:text-red-600 transition-colors">
                        <UserX className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal isOpen={showModal} onClose={() => setShowModal(false)}
        title={selectedUser ? `Editar — ${selectedUser.name}` : 'Novo Utilizador'}
        size="md"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowModal(false)}>Cancelar</Button>
            <Button onClick={() => setShowModal(false)}>
              {selectedUser ? 'Guardar Alterações' : 'Criar Utilizador'}
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          {[
            { label: 'Nome Completo', placeholder: 'Nome do utilizador', val: selectedUser?.name },
            { label: 'Email', placeholder: 'utilizador@endiama.ao', val: selectedUser?.email },
            { label: 'Departamento', placeholder: 'Departamento', val: selectedUser?.department },
          ].map(f => (
            <div key={f.label} className="space-y-1.5">
              <label className="text-sm font-medium text-[#1a2e1c]">{f.label}</label>
              <input defaultValue={f.val} placeholder={f.placeholder}
                className="w-full h-11 px-4 rounded-xl border border-[#d1e4d3] text-sm focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10" />
            </div>
          ))}
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#1a2e1c]">Perfil de Acesso</label>
            <select defaultValue={selectedUser?.role}
              className="w-full h-11 px-4 rounded-xl border border-[#d1e4d3] text-sm focus:outline-none focus:border-[#1a5c2a]">
              {Object.entries(ROLE_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-[#1a2e1c]">Permissões de Módulos</label>
            <div className="grid grid-cols-2 gap-2">
              {['Dashboard', 'Operações', 'Minas', 'Alertas', 'Relatórios', 'Auditoria'].map(mod => (
                <label key={mod} className="flex items-center gap-2 text-sm text-[#4a6b4e] cursor-pointer">
                  <input type="checkbox" defaultChecked={selectedUser?.permissions.includes(mod.toLowerCase()) || selectedUser?.permissions.includes('all')}
                    className="rounded border-[#d1e4d3] text-[#1a5c2a] focus:ring-[#1a5c2a]/20" />
                  {mod}
                </label>
              ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
