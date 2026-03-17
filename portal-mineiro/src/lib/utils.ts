import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { StatusType, SeverityType } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(n: number, decimals = 0): string {
  return new Intl.NumberFormat('pt-AO', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(n);
}

export function formatCurrency(n: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 1, notation: 'compact' }).format(n);
}

export function formatDate(dateStr: string, opts: Intl.DateTimeFormatOptions = {}): string {
  const date = new Date(dateStr);
  return new Intl.DateTimeFormat('pt-AO', {
    day: '2-digit', month: 'short', year: 'numeric',
    ...opts,
  }).format(date);
}

export function formatDateTime(dateStr: string): string {
  return formatDate(dateStr, { hour: '2-digit', minute: '2-digit' });
}

export function timeAgo(dateStr: string): string {
  const now = new Date();
  const then = new Date(dateStr);
  const diff = Math.floor((now.getTime() - then.getTime()) / 1000);
  if (diff < 60) return `há ${diff}s`;
  if (diff < 3600) return `há ${Math.floor(diff / 60)}min`;
  if (diff < 86400) return `há ${Math.floor(diff / 3600)}h`;
  return `há ${Math.floor(diff / 86400)}d`;
}

export function getStatusColor(status: StatusType): { bg: string; text: string; dot: string } {
  const map: Record<StatusType, { bg: string; text: string; dot: string }> = {
    ativo: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
    inativo: { bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400' },
    manutencao: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    suspenso: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
    critico: { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-600' },
  };
  return map[status] || map.inativo;
}

export function getSeverityColor(severity: SeverityType): { bg: string; text: string; border: string; icon: string } {
  const map: Record<SeverityType, { bg: string; text: string; border: string; icon: string }> = {
    critico: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: 'text-red-500' },
    alto: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', icon: 'text-orange-500' },
    medio: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: 'text-amber-500' },
    baixo: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: 'text-blue-500' },
    info: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: 'text-emerald-500' },
  };
  return map[severity];
}

export function getStatusLabel(status: StatusType): string {
  const map: Record<StatusType, string> = {
    ativo: 'Activo',
    inativo: 'Inactivo',
    manutencao: 'Manutenção',
    suspenso: 'Suspenso',
    critico: 'Crítico',
  };
  return map[status];
}

export function getSeverityLabel(severity: SeverityType): string {
  const map: Record<SeverityType, string> = {
    critico: 'Crítico',
    alto: 'Alto',
    medio: 'Médio',
    baixo: 'Baixo',
    info: 'Informação',
  };
  return map[severity];
}

export function truncate(str: string, n: number): string {
  return str.length > n ? str.slice(0, n - 1) + '…' : str;
}

export function getInitials(name: string): string {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}
