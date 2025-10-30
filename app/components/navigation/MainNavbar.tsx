'use client';

import { ReactNode, useMemo, useState } from 'react';

import { cn } from '@/lib/classNames';

import { BurgerButton } from '../ui/BurgerButton';
import { NavItemButton } from '../ui/NavItemButton';

type NavItem = {
  key: string;
  label: string;
  icon: string;
};

const NAV_ITEMS: NavItem[] = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'ingredients', label: 'Ingredients', icon: '🥕' },
  { key: 'recipes', label: 'Recipes', icon: '🍳' },
  { key: 'meal-plans', label: 'Meal Plans', icon: '🗓️' }
];

type MainAppShellProps = {
  children: ReactNode;
};

export function MainAppShell({ children }: MainAppShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeNav, setActiveNav] = useState<string>(NAV_ITEMS[0]?.key ?? '');

  const activeNavLabel = useMemo(
    () => NAV_ITEMS.find((item) => item.key === activeNav)?.label ?? 'Overview',
    [activeNav]
  );

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => !prev);
  };

  const handleNavClick = (item: NavItem) => {
    setActiveNav(item.key);
  };

  return (
    <div
      className={cn(
        'grid min-h-screen bg-[rgba(15,23,42,0.85)] text-slate-100 transition-[grid-template-columns] duration-300',
        sidebarCollapsed ? 'grid-cols-[80px_1fr]' : 'grid-cols-[280px_1fr]'
      )}
    >
      <aside
        className={cn(
          'relative flex min-h-screen flex-col gap-6 border-r border-slate-400/20 bg-[linear-gradient(165deg,rgba(30,41,59,0.75),rgba(15,23,42,0.85))] px-6 py-7 backdrop-blur-3xl transition-all duration-300',
          sidebarCollapsed ? 'px-3' : 'px-6'
        )}
      >
        <header className="flex flex-col items-justify justify-between gap-3">
          <BurgerButton
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            open={!sidebarCollapsed}
            onClick={toggleSidebar}
          />
          <div className="flex items-center gap-3 font-semibold uppercase tracking-[0.05em]">
            <span className="text-xl" role="img" aria-label="Meal planner icon">
              🍽️
            </span>
            {!sidebarCollapsed && <span>{process.env.npm_package_name}</span>}
          </div>
        </header>

        <nav className="flex flex-col gap-2" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavItemButton
              key={item.key}
              icon={item.icon}
              label={item.label}
              active={item.key === activeNav}
              collapsed={sidebarCollapsed}
              onClick={() => handleNavClick(item)}
            />
          ))}
        </nav>

        <footer className="mt-auto text-sm text-slate-300/80">
          {!sidebarCollapsed && (
            <p className="m-0">{process.env.npm_package_name} v{process.env.npm_package_version} — helping you prep smarter meals with less friction.</p>
          )}
        </footer>
      </aside>

      <section className="flex min-h-screen flex-col backdrop-blur-xl">
        <header className="flex items-center justify-between border-b border-slate-400/15 bg-slate-900/65 px-10 py-6">
          <div className="text-left">
            <p className="m-0 font-semibold text-slate-100">{activeNavLabel}</p>
            <span className="text-sm text-slate-300/80">{process.env.npm_package_name}</span>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 px-10 py-8">{children}</div>
      </section>
    </div>
  );
}
