import { RB_STEPS } from '../types/rb';
import { hasArtifact, getProofLinks } from '../store/rbStore';

const URL_PATTERN = /^https?:\/\/.+\..+/;

export function isValidUrl(value: string): boolean {
  const trimmed = value?.trim();
  if (!trimmed) return false;
  try {
    new URL(trimmed);
    return URL_PATTERN.test(trimmed);
  } catch {
    return false;
  }
}

export function allStepsComplete(): boolean {
  return RB_STEPS.every((s) => hasArtifact(s));
}

export function allProofLinksValid(): boolean {
  const links = getProofLinks();
  return (
    isValidUrl(links.lovableLink || '') &&
    isValidUrl(links.githubLink || '') &&
    isValidUrl(links.deployLink || '')
  );
}

const CHECKLIST_KEY = 'rb_checklist_verified';

export function getChecklistVerified(): boolean {
  try {
    return localStorage.getItem(CHECKLIST_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setChecklistVerified(verified: boolean): void {
  localStorage.setItem(CHECKLIST_KEY, String(verified));
}

export function isShipped(): boolean {
  return allStepsComplete() && allProofLinksValid() && getChecklistVerified();
}

export function buildFinalSubmissionText(links: {
  lovableLink?: string;
  githubLink?: string;
  deployLink?: string;
}): string {
  const lovable = links.lovableLink?.trim() || '(not set)';
  const github = links.githubLink?.trim() || '(not set)';
  const deploy = links.deployLink?.trim() || '(not set)';

  return `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${lovable}
GitHub Repository: ${github}
Live Deployment: ${deploy}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;
}
