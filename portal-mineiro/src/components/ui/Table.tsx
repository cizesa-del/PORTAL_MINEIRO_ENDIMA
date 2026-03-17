'use client';
import React from 'react';
import { cn } from '@/lib/utils';
import { ChevronUp, ChevronDown, Inbox } from 'lucide-react';

interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (row: T, index: number) => React.ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  className?: string;
  loading?: boolean;
  emptyMessage?: string;
  emptyDescription?: string;
  onRowClick?: (row: T) => void;
  sortKey?: string;
  sortDir?: 'asc' | 'desc';
  onSort?: (key: string) => void;
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function Table<T extends { id?: string }>({
  data,
  columns,
  className,
  loading,
  emptyMessage = 'Sem dados disponíveis',
  emptyDescription,
  onRowClick,
  sortKey,
  sortDir,
  onSort,
  title,
  subtitle,
  action,
}: TableProps<T>) {
  const hasHeader = title || action;

  return (
    <div
      className={cn(
        'overflow-hidden rounded-2xl border border-[#e8f0e9] bg-white shadow-card',
        className,
      )}
    >
      {hasHeader && (
        <div className="flex items-start justify-between gap-4 border-b border-[#e8f0e9] px-6 py-5">
          <div className="min-w-0">
            {title && (
              <h3 className="text-[18px] font-semibold leading-tight text-[#1a2e1c]">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-1 text-sm leading-relaxed text-[#7a9b7e]">
                {subtitle}
              </p>
            )}
          </div>

          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[#e8f0e9] bg-[#f4f8f5]">
              {columns.map((col, colIdx) => (
                <th
                  key={String(col.key)}
                  className={cn(
                    'whitespace-nowrap px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4a7a50]',
                    col.align === 'center'
                      ? 'text-center'
                      : col.align === 'right'
                        ? 'text-right'
                        : 'text-left',
                    col.sortable && 'cursor-pointer select-none transition-colors hover:bg-[#d9eedd]',
                    col.width,
                  )}
                  style={colIdx === 0 ? { paddingLeft: '1.5rem' } : undefined}
                  onClick={() => col.sortable && onSort?.(String(col.key))}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {col.header}
                    {col.sortable && (
                      <span className="text-[#7a9b7e]">
                        {sortKey === String(col.key) ? (
                          sortDir === 'asc' ? (
                            <ChevronUp className="h-3 w-3" />
                          ) : (
                            <ChevronDown className="h-3 w-3" />
                          )
                        ) : (
                          <ChevronDown className="h-3 w-3 opacity-35" />
                        )}
                      </span>
                    )}
                  </span>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-[#f0f4f1]">
                  {columns.map((col, colIdx) => (
                    <td
                      key={String(col.key)}
                      className="px-5 py-4"
                      style={colIdx === 0 ? { paddingLeft: '1.5rem' } : undefined}
                    >
                      <div
                        className="skeleton-line h-3.5"
                        style={{
                          width: colIdx === 0 ? '60%' : `${50 + Math.random() * 30}%`,
                        }}
                      />
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>
                  <div className="flex flex-col items-center justify-center gap-3 px-6 py-14">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f0f7f1]">
                      <Inbox className="h-5 w-5 text-[#7a9b7e]" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-[#1a2e1c]">{emptyMessage}</p>
                      {emptyDescription && (
                        <p className="mt-1 text-xs leading-relaxed text-[#7a9b7e]">
                          {emptyDescription}
                        </p>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  className={cn(
                    'border-b border-[#f0f4f1] transition-colors duration-100',
                    onRowClick && 'cursor-pointer hover:bg-[#f7fbf7]',
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#fafcfa]',
                  )}
                  onClick={() => onRowClick?.(row)}
                >
                  {columns.map((col, colIdx) => (
                    <td
                      key={String(col.key)}
                      className={cn(
                        'px-5 py-4 align-middle text-[#1a2e1c]',
                        col.align === 'center'
                          ? 'text-center'
                          : col.align === 'right'
                            ? 'text-right'
                            : 'text-left',
                      )}
                      style={colIdx === 0 ? { paddingLeft: '1.5rem' } : undefined}
                    >
                      {col.render
                        ? col.render(row, idx)
                        : String((row as Record<string, unknown>)[String(col.key)] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}