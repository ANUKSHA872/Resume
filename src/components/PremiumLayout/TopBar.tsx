import type { ReactNode } from 'react';

interface TopBarProps {
  left: ReactNode;
  center: ReactNode;
  right: ReactNode;
}

export function TopBar({ left, center, right }: TopBarProps) {
  return (
    <header className="premium-topbar">
      <div className="premium-topbar-left">{left}</div>
      <div className="premium-topbar-center">{center}</div>
      <div className="premium-topbar-right">{right}</div>
    </header>
  );
}
