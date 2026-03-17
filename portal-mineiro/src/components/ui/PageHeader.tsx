'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

// ─── Page Header ──────────────────────────────────────────────────────────────

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
  icon,
  className,
}: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28 }}
      className={cn('mb-8 px-1', className)}
    >
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav className="mb-4 flex items-center gap-1.5 text-xs text-[#7a9b7e]">
          {breadcrumbs.map((crumb, i) => (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight className="h-3 w-3 opacity-60" />}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="font-medium transition-colors hover:text-[#1a5c2a]"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#1a5c2a]">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      )}

      <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          {icon && (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f0f7f1] text-[#1a5c2a]">
              {icon}
            </div>
          )}

          <div className="min-w-0">
            <h1 className="text-[2rem] font-bold leading-tight tracking-tight text-[#1a2e1c]">
              {title}
            </h1>

            {subtitle && (
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-[#4a6b4e]">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {actions && (
          <div className="flex shrink-0 items-center gap-2 self-start pt-1">
            {actions}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Section Title (inline within page) ──────────────────────────────────────

interface SectionTitleProps {
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export function SectionTitle({ children, className, action }: SectionTitleProps) {
  return (
    <div className={cn('mb-4 flex items-center justify-between gap-4 px-1', className)}>
      <div className="mb-0">
        <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] leading-none text-[#1a5c2a]">
          {children}
        </h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// ─── Filter Bar ───────────────────────────────────────────────────────────────

interface FilterBarProps {
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}

export function FilterBar({ children, className, compact = false }: FilterBarProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-3 rounded-2xl border border-[#e8f0e9] bg-white shadow-card',
        compact ? 'px-4 py-3.5' : 'px-5 py-4',
        className,
      )}
    >
      {children}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('flex flex-col items-center justify-center px-6 py-16 text-center', className)}
    >
      {icon && (
        <div className="mb-4 rounded-2xl bg-[#f0f7f1] p-4 text-[#7a9b7e]">
          {icon}
        </div>
      )}

      <h3 className="mb-1 text-[16px] font-semibold leading-tight text-[#1a2e1c]">
        {title}
      </h3>

      {description && (
        <p className="max-w-sm text-sm leading-relaxed text-[#7a9b7e]">
          {description}
        </p>
      )}

      {action && <div className="mt-5">{action}</div>}
    </motion.div>
  );
}