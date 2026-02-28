export type RBStepId = '01-problem' | '02-market' | '03-architecture' | '04-hld' | '05-lld' | '06-build' | '07-test' | '08-ship';

export const RB_STEPS: RBStepId[] = [
  '01-problem',
  '02-market',
  '03-architecture',
  '04-hld',
  '05-lld',
  '06-build',
  '07-test',
  '08-ship',
];

export const RB_STEP_LABELS: Record<RBStepId, string> = {
  '01-problem': 'Problem',
  '02-market': 'Market',
  '03-architecture': 'Architecture',
  '04-hld': 'HLD',
  '05-lld': 'LLD',
  '06-build': 'Build',
  '07-test': 'Test',
  '08-ship': 'Ship',
};

export type BuildStatus = 'pending' | 'working' | 'success' | 'error';

export type ProofStatus = 'it-worked' | 'error' | 'screenshot';

export interface RBArtifacts {
  rb_step_01_problem_artifact?: string;
  rb_step_02_market_artifact?: string;
  rb_step_03_architecture_artifact?: string;
  rb_step_04_hld_artifact?: string;
  rb_step_05_lld_artifact?: string;
  rb_step_06_build_artifact?: string;
  rb_step_07_test_artifact?: string;
  rb_step_08_ship_artifact?: string;
}

export interface RBProofLinks {
  lovableLink?: string;
  githubLink?: string;
  deployLink?: string;
}

export const RB_ARTIFACT_KEYS: Record<RBStepId, keyof RBArtifacts> = {
  '01-problem': 'rb_step_01_problem_artifact',
  '02-market': 'rb_step_02_market_artifact',
  '03-architecture': 'rb_step_03_architecture_artifact',
  '04-hld': 'rb_step_04_hld_artifact',
  '05-lld': 'rb_step_05_lld_artifact',
  '06-build': 'rb_step_06_build_artifact',
  '07-test': 'rb_step_07_test_artifact',
  '08-ship': 'rb_step_08_ship_artifact',
};
