import { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PremiumLayout } from '../../components/PremiumLayout';
import { RB_STEPS, RB_STEP_LABELS } from '../../types/rb';
import { hasArtifact, getProofLinks, setProofLinks } from '../../store/rbStore';
import {
  isValidUrl,
  getChecklistVerified,
  setChecklistVerified,
  isShipped,
  buildFinalSubmissionText,
} from '../../utils/rbProofUtils';

export function ProofPage() {
  const links = getProofLinks();
  const [lovable, setLovable] = useState(links.lovableLink ?? '');
  const [github, setGithub] = useState(links.githubLink ?? '');
  const [deploy, setDeploy] = useState(links.deployLink ?? '');
  const [checklistVerified, setChecklistVerifiedState] = useState(getChecklistVerified());
  const [lovableError, setLovableError] = useState('');
  const [githubError, setGithubError] = useState('');
  const [deployError, setDeployError] = useState('');

  const shipped = isShipped();

  const validateAndSave = useCallback(() => {
    const l = lovable.trim();
    const g = github.trim();
    const d = deploy.trim();

    setLovableError(l && !isValidUrl(l) ? 'Enter a valid URL' : '');
    setGithubError(g && !isValidUrl(g) ? 'Enter a valid URL' : '');
    setDeployError(d && !isValidUrl(d) ? 'Enter a valid URL' : '');

    setProofLinks({
      lovableLink: l || undefined,
      githubLink: g || undefined,
      deployLink: d || undefined,
    });
  }, [lovable, github, deploy]);

  useEffect(() => {
    validateAndSave();
  }, [validateAndSave]);

  const handleChecklistChange = (checked: boolean) => {
    setChecklistVerifiedState(checked);
    setChecklistVerified(checked);
  };

  const handleCopyFinal = async () => {
    validateAndSave();
    const updated = getProofLinks();
    const text = buildFinalSubmissionText(updated);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
    }
  };

  const statusLabel = shipped ? 'Shipped' : 'In Progress';

  return (
    <PremiumLayout
      topBarLeft={<span className="topbar-brand">AI Resume Builder</span>}
      topBarCenter={<span className="topbar-step">Project 3 — Proof & Submit</span>}
      topBarRight={
        <span className={`status-badge ${shipped ? 'status-shipped' : 'status-in-progress'}`}>
          {statusLabel}
        </span>
      }
      contextHeader={
        <div className="context-header-content">
          <h2>Proof & Final Submission</h2>
          <nav className="step-nav">
            {RB_STEPS.map((s, i) => (
              <Link key={s} to={`/rb/${s}`} className="step-nav-item">
                {i + 1}. {RB_STEP_LABELS[s]}
              </Link>
            ))}
            <Link to="/rb/proof" className="step-nav-item active">
              Proof
            </Link>
          </nav>
        </div>
      }
      mainContent={
        <div className="proof-content">
          {shipped && (
            <div className="proof-shipped-message">
              Project 3 Shipped Successfully.
            </div>
          )}

          <section className="proof-section">
            <h3>Step Completion Overview</h3>
            <ul className="step-status-list">
              {RB_STEPS.map((s, i) => (
                <li key={s} className={hasArtifact(s) ? 'complete' : 'pending'}>
                  {i + 1}. {RB_STEP_LABELS[s]}: {hasArtifact(s) ? '✓ Complete' : '○ Pending'}
                </li>
              ))}
            </ul>
          </section>

          <section className="proof-section">
            <h3>Artifact Collection (Required to mark Shipped)</h3>
            <p className="proof-section-hint">All 3 links required. URL validation applied.</p>
            <div className="proof-inputs">
              <label>
                Lovable Project Link
                <input
                  type="url"
                  value={lovable}
                  onChange={(e) => setLovable(e.target.value)}
                  onBlur={validateAndSave}
                  placeholder="https://lovable.dev/..."
                  className={lovableError ? 'input-error' : ''}
                />
                {lovableError && <span className="input-error-msg">{lovableError}</span>}
              </label>
              <label>
                GitHub Repository Link
                <input
                  type="url"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  onBlur={validateAndSave}
                  placeholder="https://github.com/..."
                  className={githubError ? 'input-error' : ''}
                />
                {githubError && <span className="input-error-msg">{githubError}</span>}
              </label>
              <label>
                Deployed URL
                <input
                  type="url"
                  value={deploy}
                  onChange={(e) => setDeploy(e.target.value)}
                  onBlur={validateAndSave}
                  placeholder="https://..."
                  className={deployError ? 'input-error' : ''}
                />
                {deployError && <span className="input-error-msg">{deployError}</span>}
              </label>
            </div>
          </section>

          <section className="proof-section">
            <h3>Checklist Verification</h3>
            <p className="proof-section-hint">
              Required for Shipped: All 8 steps complete, all 3 links valid, and checklist verified.
            </p>
            <label className="proof-checkbox-label">
              <input
                type="checkbox"
                checked={checklistVerified}
                onChange={(e) => handleChecklistChange(e.target.checked)}
              />
              I have verified all 10 checklist tests passed (form save, live preview, template, color, ATS score, export, empty states, mobile, no console errors).
            </label>
          </section>

          <div className="proof-actions">
            <button type="button" onClick={handleCopyFinal} className="btn-copy-final">
              Copy Final Submission
            </button>
          </div>
        </div>
      }
    />
  );
}
