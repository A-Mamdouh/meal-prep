'use client';

import { ButtonHTMLAttributes } from 'react';

import { cn } from '@/lib/classNames';

type BurgerButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  open?: boolean;
};

export function BurgerButton({
  open = false,
  className,
  type = 'button',
  ...props
}: BurgerButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex w-11 cursor-pointer flex-col gap-[6px] rounded-xl border border-transparent bg-transparent p-1 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300/60',
        className
      )}
      {...props}
    >
      <span
        className={cn(
          'h-[3px] rounded-full bg-slate-100 transition-transform duration-200',
          open && 'translate-y-[8px] rotate-45'
        )}
      />
      <span
        className={cn(
          'h-[3px] rounded-full bg-slate-100 transition-transform duration-200',
          open && 'scale-x-0'
        )}
      />
      <span
        className={cn(
          'h-[3px] rounded-full bg-slate-100 transition-transform duration-200',
          open && '-translate-y-[8px] -rotate-45'
        )}
      />
    </button>
  );
}
