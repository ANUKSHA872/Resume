import type { ReactNode } from 'react';

interface MainWorkspaceProps {
  children: ReactNode;
}

export function MainWorkspace({ children }: MainWorkspaceProps) {
  return <main className="premium-main-workspace">{children}</main>;
}
