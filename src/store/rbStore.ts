import type { RBArtifacts, RBProofLinks, RBStepId } from '../types/rb';
import { RB_ARTIFACT_KEYS } from '../types/rb';

const STORAGE_KEY = 'rb_artifacts';
const PROOF_KEY = 'rb_final_submission';

export function getArtifacts(): RBArtifacts {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function setArtifact(stepId: RBStepId, value: string): void {
  const artifacts = getArtifacts();
  const key = RB_ARTIFACT_KEYS[stepId];
  artifacts[key] = value;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(artifacts));
}

export function getArtifact(stepId: RBStepId): string | undefined {
  const artifacts = getArtifacts();
  const key = RB_ARTIFACT_KEYS[stepId];
  return artifacts[key];
}

export function hasArtifact(stepId: RBStepId): boolean {
  const val = getArtifact(stepId);
  return !!val && val.trim().length > 0;
}

export function canProceedToStep(stepId: RBStepId): boolean {
  const idx = ['01-problem', '02-market', '03-architecture', '04-hld', '05-lld', '06-build', '07-test', '08-ship'].indexOf(stepId);
  if (idx <= 0) return true;
  const prevStep = ['01-problem', '02-market', '03-architecture', '04-hld', '05-lld', '06-build', '07-test', '08-ship'][idx - 1] as RBStepId;
  return hasArtifact(prevStep);
}

const LEGACY_PROOF_KEY = 'rb_proof_links';

export function getProofLinks(): RBProofLinks {
  try {
    let raw = localStorage.getItem(PROOF_KEY);
    if (!raw && localStorage.getItem(LEGACY_PROOF_KEY)) {
      raw = localStorage.getItem(LEGACY_PROOF_KEY);
      if (raw) {
        localStorage.setItem(PROOF_KEY, raw);
        localStorage.removeItem(LEGACY_PROOF_KEY);
      }
    }
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>;
      return {
        lovableLink: parsed.lovableLink ?? parsed.lovable ?? '',
        githubLink: parsed.githubLink ?? parsed.github ?? '',
        deployLink: parsed.deployLink ?? parsed.deploy ?? '',
      };
    }
  } catch {
    // fallback
  }
  return {};
}

export function setProofLinks(links: RBProofLinks): void {
  const toStore = {
    lovableLink: links.lovableLink?.trim() || '',
    githubLink: links.githubLink?.trim() || '',
    deployLink: links.deployLink?.trim() || '',
  };
  localStorage.setItem(PROOF_KEY, JSON.stringify(toStore));
}
