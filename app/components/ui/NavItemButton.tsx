'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';

import { cn } from '@/lib/classNames';

type NavItemButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
};

export function NavItemButton({
  icon,
  label,
  active,
  collapsed,
  className,
  children,
  type = 'button',
  ...props
}: NavItemButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex items-center gap-3 rounded-xl border border-transparent px-4 py-3 text-slate-100 transition-colors duration-200 hover:bg-sky-500/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300/60',
        active && 'bg-sky-500/25 border-sky-500/45',
        collapsed && 'justify-center px-3',
        className
      )}
      aria-current={active ? 'page' : undefined}
      aria-label={collapsed ? label : undefined}
      {...props}
    >
      {icon && (
        <span className="text-xl" aria-hidden="true">
          {icon}
        </span>
      )}
      <span className={cn('font-medium', collapsed && 'hidden')}>{label}</span>
      {children}
    </button>
  );
}
