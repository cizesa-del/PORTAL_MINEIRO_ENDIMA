'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

// ─── Base Card ────────────────────────────────────────────────────────────────

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddings = {
  none: '',
  sm: 'p-5',
  md: 'p-6',
  lg: 'p-7',
};

export function Card({
  children,
  className,
  hover = false,
  onClick,
  padding = 'md',
}: CardProps) {
  const Comp = hover || onClick ? motion.div : 'div';
  const motionProps =
    hover || onClick
      ? {
          whileHover: { y: -2, boxShadow: '0 10px 28px rgba(26,92,42,0.13)' },
          transition: { duration: 0.18 },
        }
      : {};

  return (
    <Comp
      className={cn(
        'rounded-2xl border border-[#e8f0e9] bg-white shadow-card',
        paddings[padding],
        (hover || onClick) && 'cursor-pointer',
        className,
      )}
      onClick={onClick}
      {...motionProps}
    >
      {children}
    </Comp>
  );
}

// ─── KPI Card (dashboard) ─────────────────────────────────────────────────────

interface KPICardProps {
  title: string;
  value: string | number;
  unit?: string;
  change: number;
  changeLabel: string;
  trend: 'up' | 'down' | 'stable';
  icon: React.ReactNode;
  color?: string;
  index?: number;
}

export function KPICard({
  title,
  value,
  unit,
  change,
  changeLabel,
  trend,
  icon,
  color = 'primary',
  index = 0,
}: KPICardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-emerald-600'
      : trend === 'down'
        ? 'text-red-500'
        : 'text-gray-500';

  const trendBg =
    trend === 'up'
      ? 'bg-emerald-50'
      : trend === 'down'
        ? 'bg-red-50'
        : 'bg-gray-50';

  const trendArrow = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
      whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(26,92,42,0.14)' }}
      className="cursor-default rounded-2xl border border-[#e8f0e9] bg-white px-6 py-5 shadow-card"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f0f7f1]">
          {icon}
        </div>

        <span
          className={cn(
            'inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold',
            trendBg,
            trendColor,
          )}
        >
          {trendArrow} {Math.abs(change)}%
        </span>
      </div>

      <div className="flex min-h-[92px] flex-col justify-between gap-3">
        <p className="truncate text-[15px] font-medium leading-snug text-[#4a6b4e]">
          {title}
        </p>

        <div className="flex items-end gap-2">
          <span className="text-[2.05rem] font-bold leading-none tracking-tight text-[#1a2e1c]">
            {value}
          </span>
          {unit && (
            <span className="pb-1 text-sm font-medium leading-none text-[#7a9b7e]">
              {unit}
            </span>
          )}
        </div>

        <p className="text-[13px] leading-relaxed text-[#7a9b7e]">
          {changeLabel}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Stats Card (compact, for stats rows) ────────────────────────────────────

interface StatsCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: React.ReactNode;
  iconBg?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  className?: string;
  index?: number;
}

export function StatsCard({
  label,
  value,
  unit,
  icon,
  iconBg = 'bg-[#f0f7f1]',
  trend,
  trendValue,
  className,
  index = 0,
}: StatsCardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-emerald-600'
      : trend === 'down'
        ? 'text-red-500'
        : 'text-[#7a9b7e]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className={cn(
        'flex items-center gap-4 rounded-2xl border border-[#e8f0e9] bg-white px-5 py-4 shadow-card',
        className,
      )}
    >
      {icon && (
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl',
            iconBg,
          )}
        >
          {icon}
        </div>
      )}

      <div className="min-w-0">
        <p className="mb-1.5 text-[13px] font-medium leading-snug text-[#4a6b4e]">
          {label}
        </p>

        <div className="flex items-end gap-1.5">
          <span className="tabular-nums text-xl font-bold leading-none tracking-tight text-[#1a2e1c]">
            {value}
          </span>
          {unit && (
            <span className="text-xs font-medium leading-none text-[#7a9b7e]">
              {unit}
            </span>
          )}
        </div>

        {trendValue && (
          <p className={cn('mt-1.5 text-[11px] font-medium leading-snug', trendColor)}>
            {trendValue}
          </p>
        )}
      </div>
    </motion.div>
  );
}

// ─── Section Card (card with header bar + content) ────────────────────────────

interface SectionCardProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function SectionCard({
  title,
  subtitle,
  action,
  children,
  className,
  noPadding = false,
}: SectionCardProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-[#e8f0e9] bg-white shadow-card',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[#e8f0e9] px-6 py-5">
        <div className="min-w-0">
          <h3 className="text-[18px] font-semibold leading-tight text-[#1a2e1c]">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1 text-sm leading-relaxed text-[#7a9b7e]">
              {subtitle}
            </p>
          )}
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>

      <div className={noPadding ? '' : 'px-6 py-5'}>
        {children}
      </div>
    </div>
  );
}

// ─── Skeleton Card ────────────────────────────────────────────────────────────

export function SkeletonCard({ lines = 3 }: { lines?: number }) {
  return (
    <div className="animate-pulse space-y-3.5 rounded-2xl border border-[#e8f0e9] bg-white px-6 py-5 shadow-card">
      <div className="skeleton-block h-10 w-10 rounded-xl" />
      <div className="skeleton-line w-2/3" />
      <div className="skeleton-block h-7 w-1/2 rounded-lg" />
      {lines > 2 && <div className="skeleton-line w-1/3" />}
    </div>
  );
}