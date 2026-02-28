import type { ReactNode } from 'react';
import { TopBar } from './TopBar';
import { ContextHeader } from './ContextHeader';
import { MainWorkspace } from './MainWorkspace';
import { ProofFooter } from './ProofFooter';

interface PremiumLayoutProps {
  topBarLeft: ReactNode;
  topBarCenter: ReactNode;
  topBarRight: ReactNode;
  contextHeader: ReactNode;
  mainContent: ReactNode;
  buildPanel?: ReactNode;
}

export function PremiumLayout({
  topBarLeft,
  topBarCenter,
  topBarRight,
  contextHeader,
  mainContent,
  buildPanel,
}: PremiumLayoutProps) {
  return (
    <div className="premium-layout">
      <TopBar left={topBarLeft} center={topBarCenter} right={topBarRight} />
      <ContextHeader>{contextHeader}</ContextHeader>
      <div className="premium-body">
        <MainWorkspace>{mainContent}</MainWorkspace>
        {buildPanel && <div className="premium-build-wrapper">{buildPanel}</div>}
      </div>
      <ProofFooter />
    </div>
  );
}
