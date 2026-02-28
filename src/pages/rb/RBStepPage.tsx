import { useParams, Navigate } from 'react-router-dom';
import { RBStepLayout } from '../../components/RB/RBStepLayout';
import { RB_STEPS, RB_STEP_LABELS, type RBStepId } from '../../types/rb';

const STEP_CONTENT: Record<RBStepId, string> = {
  '01-problem': 'Define the problem statement and user pain points.',
  '02-market': 'Analyze market and competition.',
  '03-architecture': 'Outline system architecture.',
  '04-hld': 'High-level design diagrams and flows.',
  '05-lld': 'Low-level design and component specs.',
  '06-build': 'Build the application.',
  '07-test': 'Test the application.',
  '08-ship': 'Deploy and ship.',
};

const STEP_COPY_CONTENT: Record<RBStepId, string> = {
  '01-problem': 'Step 1: Problem — Copy this into Lovable to start.\n\nDefine the problem: Users need a way to build professional resumes with AI assistance.',
  '02-market': 'Step 2: Market — Copy this into Lovable.\n\nMarket analysis: Resume builders are a competitive space. Differentiate with AI.',
  '03-architecture': 'Step 3: Architecture — Copy this into Lovable.\n\nArchitecture: React frontend, optional backend for persistence.',
  '04-hld': 'Step 4: HLD — Copy this into Lovable.\n\nHigh-level design: Component hierarchy, data flow.',
  '05-lld': 'Step 5: LLD — Copy this into Lovable.\n\nLow-level design: Component specs, state management.',
  '06-build': 'Step 6: Build — Copy this into Lovable.\n\nBuild the application following the design.',
  '07-test': 'Step 7: Test — Copy this into Lovable.\n\nTest the application: unit tests, integration tests.',
  '08-ship': 'Step 8: Ship — Copy this into Lovable.\n\nDeploy to production. Configure hosting.',
};

export function RBStepPage() {
  const { stepId } = useParams<{ stepId: string }>();
  const valid = stepId && RB_STEPS.includes(stepId as RBStepId);

  if (!valid) {
    return <Navigate to="/rb/01-problem" replace />;
  }

  const id = stepId as RBStepId;
  const stepNum = RB_STEPS.indexOf(id) + 1;
  const title = RB_STEP_LABELS[id];

  return (
    <RBStepLayout
      contextTitle={`Step ${stepNum}: ${title}`}
      copyContent={STEP_COPY_CONTENT[id]}
    >
      <p>{STEP_CONTENT[id]}</p>
      <p className="step-placeholder">(Resume features will be built later. Route rail + gating only.)</p>
    </RBStepLayout>
  );
}
