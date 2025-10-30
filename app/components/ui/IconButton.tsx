'use client';

import { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/classNames';

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function IconButton({ className, type = 'button', children, ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-xl border border-slate-400/25 bg-sky-500/15 px-3 py-2 text-slate-100 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-500/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300/60',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
