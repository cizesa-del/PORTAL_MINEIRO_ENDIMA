import React from 'react';
import { cn } from '@/lib/utils';
import { StatusType, SeverityType } from '@/types';
import { getStatusColor, getSeverityColor, getStatusLabel, getSeverityLabel } from '@/lib/utils';

// ─── Generic Badge ────────────────────────────────────────────────────────────

interface BadgeProps {
  children?: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple';
  className?: string;
  dot?: boolean;
  size?: 'sm' | 'md';
}

const badgeVariants = {
  default: 'bg-[#f0f7f1] text-[#1a5c2a]',
  success: 'bg-emerald-50 text-emerald-700',
  warning: 'bg-amber-50 text-amber-700',
  danger:  'bg-red-50 text-red-700',
  info:    'bg-blue-50 text-blue-700',
  neutral: 'bg-gray-100 text-gray-600',
  purple:  'bg-purple-50 text-purple-700',
};

export function Badge({ children, variant = 'default', className, dot, size = 'md' }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full font-medium',
      size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
      badgeVariants[variant],
      className,
    )}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current shrink-0" />}
      {children}
    </span>
  );
}

// ─── Status Pill ──────────────────────────────────────────────────────────────

interface StatusPillProps {
  status: StatusType;
  size?: 'sm' | 'md';
}

export function StatusPill({ status, size = 'md' }: StatusPillProps) {
  const colors = getStatusColor(status);
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full font-medium',
      colors.bg, colors.text,
      size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
    )}>
      {/* Pulse dot for "ativo", static for others */}
      <span className={cn(
        'w-1.5 h-1.5 rounded-full shrink-0',
        colors.dot,
        status === 'ativo' && 'dot-pulse-active',
      )} />
      {getStatusLabel(status)}
    </span>
  );
}

// ─── Severity Badge ───────────────────────────────────────────────────────────

interface SeverityBadgeProps {
  severity: SeverityType;
  size?: 'sm' | 'md';
}

const severityDotSize: Record<SeverityType, string> = {
  critico: 'w-2 h-2',
  alto:    'w-1.5 h-1.5',
  medio:   'w-1.5 h-1.5',
  baixo:   'w-1.5 h-1.5',
  info:    'w-1.5 h-1.5',
};

export function SeverityBadge({ severity, size = 'md' }: SeverityBadgeProps) {
  const colors = getSeverityColor(severity);
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full font-semibold border',
      size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
      colors.bg, colors.text, colors.border,
    )}>
      <span className={cn('rounded-full bg-current shrink-0', severityDotSize[severity])} />
      {getSeverityLabel(severity)}
    </span>
  );
}

// ─── Role Badge ───────────────────────────────────────────────────────────────

interface RoleBadgeProps {
  role: string;
}

const ROLE_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  admin:        { bg: 'bg-[#f0f7f1]',  text: 'text-[#1a5c2a]', label: 'Administrador' },
  gestor:       { bg: 'bg-blue-50',    text: 'text-blue-700',   label: 'Gestor' },
  analista:     { bg: 'bg-purple-50',  text: 'text-purple-700', label: 'Analista' },
  operador:     { bg: 'bg-amber-50',   text: 'text-amber-700',  label: 'Operador' },
  visualizador: { bg: 'bg-gray-100',   text: 'text-gray-600',   label: 'Visualizador' },
};

export function RoleBadge({ role }: RoleBadgeProps) {
  const style = ROLE_STYLES[role] || { bg: 'bg-gray-100', text: 'text-gray-600', label: role };
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold',
      style.bg, style.text,
    )}>
      {style.label}
    </span>
  );
}

// ─── Format Badge (PDF / Excel / CSV) ────────────────────────────────────────

interface FormatBadgeProps {
  format: string;
}

const FORMAT_STYLES: Record<string, { bg: string; text: string }> = {
  PDF:   { bg: 'bg-red-50',     text: 'text-red-700' },
  Excel: { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  CSV:   { bg: 'bg-blue-50',    text: 'text-blue-700' },
};

export function FormatBadge({ format }: FormatBadgeProps) {
  const style = FORMAT_STYLES[format] || { bg: 'bg-gray-100', text: 'text-gray-600' };
  return (
    <span className={cn(
      'inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold tracking-wide',
      style.bg, style.text,
    )}>
      {format}
    </span>
  );
}

// ─── Report Status Badge ──────────────────────────────────────────────────────

interface ReportStatusBadgeProps {
  status: string;
}

const REPORT_STATUS_STYLES: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  gerado:       { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500', label: 'Gerado' },
  agendado:     { bg: 'bg-blue-50',    text: 'text-blue-700',    dot: 'bg-blue-500',    label: 'Agendado' },
  processando:  { bg: 'bg-amber-50',   text: 'text-amber-700',   dot: 'bg-amber-500',   label: 'A processar' },
  erro:         { bg: 'bg-red-50',     text: 'text-red-700',     dot: 'bg-red-500',     label: 'Erro' },
};

export function ReportStatusBadge({ status }: ReportStatusBadgeProps) {
  const style = REPORT_STATUS_STYLES[status] || {
    bg: 'bg-gray-100', text: 'text-gray-600', dot: 'bg-gray-400', label: status,
  };
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
      style.bg, style.text,
    )}>
      <span className={cn('w-1.5 h-1.5 rounded-full shrink-0', style.dot)} />
      {style.label}
    </span>
  );
}

// ─── Audit Status Badge ───────────────────────────────────────────────────────

interface AuditStatusBadgeProps {
  status: string;
}

const AUDIT_STATUS: Record<string, { bg: string; text: string; label: string }> = {
  sucesso: { bg: 'bg-emerald-50', text: 'text-emerald-700', label: 'Sucesso' },
  falha:   { bg: 'bg-red-50',     text: 'text-red-700',     label: 'Falha' },
  aviso:   { bg: 'bg-amber-50',   text: 'text-amber-700',   label: 'Aviso' },
};

export function AuditStatusBadge({ status }: AuditStatusBadgeProps) {
  const style = AUDIT_STATUS[status] || { bg: 'bg-gray-100', text: 'text-gray-600', label: status };
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold',
      style.bg, style.text,
    )}>
      {style.label}
    </span>
  );
}
