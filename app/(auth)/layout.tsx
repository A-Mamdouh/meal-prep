import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: '3rem 1.5rem'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: 'rgba(15, 23, 42, 0.65)',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          borderRadius: 18,
          padding: '2.5rem 2rem',
          boxShadow: '0 25px 45px rgba(15, 23, 42, 0.45)'
        }}
      >
        {children}
      </div>
    </div>
  );
}
