'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'subtle' | 'danger' | 'success';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'icon';
  loading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const variants = {
  primary:   'bg-[#1a5c2a] hover:bg-[#163f1e] text-white shadow-sm hover:shadow-md active:bg-[#0f3d1c]',
  secondary: 'bg-[#4caf50] hover:bg-[#388e3c] text-white shadow-sm hover:shadow-md',
  outline:   'border border-[#c8deca] text-[#1a5c2a] hover:bg-[#f0f7f1] hover:border-[#1a5c2a] bg-white',
  ghost:     'text-[#1a5c2a] hover:bg-[#f0f7f1] active:bg-[#d9eedd]',
  subtle:    'bg-[#f0f7f1] text-[#1a5c2a] hover:bg-[#d9eedd] border border-[#d9eedd] hover:border-[#b8d4bc]',
  danger:    'bg-red-600 hover:bg-red-700 text-white shadow-sm active:bg-red-800',
  success:   'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm',
};

const sizes = {
  xs:   'h-7 px-2.5 text-xs rounded-lg gap-1',
  sm:   'h-8 px-3.5 text-xs rounded-lg gap-1.5',
  md:   'h-9 px-4 text-sm rounded-xl gap-2',
  lg:   'h-11 px-6 text-sm rounded-xl gap-2',
  icon: 'h-9 w-9 rounded-xl',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: loading || disabled ? 1 : 0.97 }}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a5c2a]/50 focus-visible:ring-offset-1',
        'disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap',
        variants[variant],
        sizes[size],
        className,
      )}
      disabled={disabled || loading}
      {...(props as React.ComponentProps<typeof motion.button>)}
    >
      {/* Icon / spinner — always left */}
      {loading
        ? <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
        : icon
          ? <span className="shrink-0 inline-flex">{icon}</span>
          : null}

      {/* Label */}
      {children && <span className="leading-none">{children}</span>}

      {/* Right icon — hidden during load */}
      {iconRight && !loading && (
        <span className="shrink-0 inline-flex">{iconRight}</span>
      )}
    </motion.button>
  );
}
