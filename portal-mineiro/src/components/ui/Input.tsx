import React from 'react';
import { cn } from '@/lib/utils';
import { Search, X } from 'lucide-react';

// ─── Text Input ───────────────────────────────────────────────────────────────

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export function Input({ label, error, hint, icon, iconRight, className, ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="data-label block">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a9b7e] pointer-events-none">
            {icon}
          </div>
        )}
        <input
          className={cn(
            'w-full h-10 rounded-xl border border-[#d1e4d3] bg-white px-4 text-sm text-[#1a2e1c]',
            'placeholder:text-[#7a9b7e] placeholder:font-normal',
            'focus:outline-none focus:ring-2 focus:ring-[#1a5c2a]/15 focus:border-[#1a5c2a]',
            'transition-all duration-200',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            'leading-normal',
            error && 'border-red-400 focus:ring-red-400/20 focus:border-red-400',
            icon && 'pl-10',
            iconRight && 'pr-10',
            className,
          )}
          {...props}
        />
        {iconRight && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a9b7e]">
            {iconRight}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
      {hint && !error && <p className="text-xs text-[#7a9b7e]">{hint}</p>}
    </div>
  );
}

// ─── Search Input ─────────────────────────────────────────────────────────────

interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onClear?: () => void;
  containerClassName?: string;
}

export function SearchInput({ onClear, className, containerClassName, ...props }: SearchInputProps) {
  const hasValue = Boolean(props.value);

  return (
    <div className={cn('relative', containerClassName)}>
      <Search
        className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a9b7e] pointer-events-none"
        aria-hidden
      />
      <input
        type="text"
        className={cn(
          'w-full h-9 rounded-lg border border-[#e8f0e9] bg-[#f9fcf9]',
          'pl-10 text-sm text-[#1a2e1c] leading-normal',
          'placeholder:text-[#7a9b7e] placeholder:font-normal',
          'focus:outline-none focus:border-[#1a5c2a] focus:ring-2 focus:ring-[#1a5c2a]/10',
          'transition-colors duration-200',
          hasValue && onClear ? 'pr-8' : 'pr-4',
          className,
        )}
        {...props}
      />
      {hasValue && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-[#7a9b7e] hover:text-[#1a2e1c] transition-colors"
          tabIndex={-1}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

// ─── Select ───────────────────────────────────────────────────────────────────

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function Select({ label, error, hint, options, placeholder, className, ...props }: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="data-label block">
          {label}
        </label>
      )}
      <select
        className={cn(
          'w-full h-10 rounded-xl border border-[#d1e4d3] bg-white px-4 text-sm text-[#1a2e1c]',
          'focus:outline-none focus:ring-2 focus:ring-[#1a5c2a]/15 focus:border-[#1a5c2a]',
          'transition-all duration-200 cursor-pointer',
          'select-arrow',           /* adds chevron via CSS background-image */
          error && 'border-red-400',
          className,
        )}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="text-xs text-red-600">{error}</p>}
      {hint && !error && <p className="text-xs text-[#7a9b7e]">{hint}</p>}
    </div>
  );
}
