import { ReactNode } from 'react';

import { MainAppShell } from '@/app/components/navigation/MainNavbar';

export default function AppLayout({ children }: { children: ReactNode }) {
  return <MainAppShell>{children}</MainAppShell>;
}
