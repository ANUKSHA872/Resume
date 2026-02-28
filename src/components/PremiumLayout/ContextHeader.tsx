import type { ReactNode } from 'react';

interface ContextHeaderProps {
  children: ReactNode;
}

export function ContextHeader({ children }: ContextHeaderProps) {
  return <div className="premium-context-header">{children}</div>;
}
