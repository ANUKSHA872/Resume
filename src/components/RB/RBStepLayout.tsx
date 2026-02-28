import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PremiumLayout } from '../PremiumLayout';
import { BuildPanel } from '../PremiumLayout/BuildPanel';
import {
  RB_STEPS,
  RB_STEP_LABELS,
  type RBStepId,
} from '../../types/rb';
import { hasArtifact, canProceedToStep } from '../../store/rbStore';

interface RBStepLayoutProps {
  contextTitle: string;
  copyContent: string;
  children: React.ReactNode;
}

function getStepIdFromParam(param: string | undefined): RBStepId | null {
  if (!param) return null;
  const valid = RB_STEPS.includes(param as RBStepId);
  return valid ? (param as RBStepId) : null;
}

export function RBStepLayout({
  contextTitle,
  copyContent,
  children,
}: RBStepLayoutProps) {
  const [, setArtifactVersion] = useState(0);
  const { stepId } = useParams<{ stepId: string }>();
  const currentStepId = getStepIdFromParam(stepId);

  const onArtifactUploaded = () => setArtifactVersion((v) => v + 1);
  const currentIdx = currentStepId ? RB_STEPS.indexOf(currentStepId) : -1;

  const prevStep = currentIdx > 0 ? RB_STEPS[currentIdx - 1] : null;
  const nextStep = currentIdx >= 0 && currentIdx < RB_STEPS.length - 1 ? RB_STEPS[currentIdx + 1] : null;

  const nextDisabled = nextStep ? !hasArtifact(currentStepId!) : true;

  const statusLabel = hasArtifact(currentStepId!) ? 'Complete' : 'In Progress';

  return (
    <PremiumLayout
      topBarLeft={<span className="topbar-brand">AI Resume Builder</span>}
      topBarCenter={
        <span className="topbar-step">
          Project 3 — Step {currentIdx + 1} of 8
        </span>
      }
      topBarRight={
        <span className={`status-badge status-${statusLabel.toLowerCase().replace(' ', '-')}`}>
          {statusLabel}
        </span>
      }
      contextHeader={
        <div className="context-header-content">
          <h2>{contextTitle}</h2>
          <nav className="step-nav">
            {RB_STEPS.map((s, i) => {
              const canGo = canProceedToStep(s);
              return canGo ? (
                <Link
                  key={s}
                  to={`/rb/${s}`}
                  className={`step-nav-item ${s === currentStepId ? 'active' : ''}`}
                >
                  {i + 1}. {RB_STEP_LABELS[s]}
                </Link>
              ) : (
                <span
                  key={s}
                  className="step-nav-item disabled"
                >
                  {i + 1}. {RB_STEP_LABELS[s]}
                </span>
              );
            })}
          </nav>
        </div>
      }
      mainContent={
        <div className="step-content">
          {children}
          <div className="step-nav-buttons">
            {prevStep ? (
              <Link to={`/rb/${prevStep}`} className="btn-prev">
                ← Previous
              </Link>
            ) : (
              <span />
            )}
            {nextStep ? (
              <Link
                to={nextDisabled ? '#' : `/rb/${nextStep}`}
                className={`btn-next ${nextDisabled ? 'disabled' : ''}`}
                onClick={(e) => nextDisabled && e.preventDefault()}
              >
                Next →
              </Link>
            ) : (
              <Link
                to={nextDisabled ? '#' : '/rb/proof'}
                className={`btn-next ${nextDisabled ? 'disabled' : ''}`}
                onClick={(e) => nextDisabled && e.preventDefault()}
              >
                Go to Proof →
              </Link>
            )}
          </div>
        </div>
      }
      buildPanel={
        <BuildPanel
          stepId={currentStepId!}
          copyContent={copyContent}
          onProofStatus={(s) => s === 'it-worked' && onArtifactUploaded()}
        />
      }
    />
  );
}
