import { useState } from 'react';
import type { RBStepId } from '../../types/rb';
import { setArtifact } from '../../store/rbStore';

const LOVABLE_URL = 'https://lovable.dev';

interface BuildPanelProps {
  stepId: RBStepId;
  copyContent: string;
  onProofStatus?: (status: 'it-worked' | 'error' | 'screenshot') => void;
}

export function BuildPanel({ stepId, copyContent, onProofStatus }: BuildPanelProps) {
  const [proofStatus, setProofStatus] = useState<'it-worked' | 'error' | 'screenshot' | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyContent);
    } catch {
      // fallback
    }
  };

  const handleProof = (status: 'it-worked' | 'error' | 'screenshot') => {
    setProofStatus(status);
    onProofStatus?.(status);
    if (status === 'it-worked') {
      setArtifact(stepId, 'uploaded');
    }
  };

  return (
    <aside className="premium-build-panel">
      <h3 className="build-panel-title">Build Panel</h3>
      <label className="build-panel-label">Copy This Into Lovable</label>
      <textarea
        className="build-panel-textarea"
        value={copyContent}
        readOnly
        rows={8}
      />
      <div className="build-panel-actions">
        <button type="button" onClick={handleCopy} className="btn-copy">
          Copy
        </button>
        <a
          href={LOVABLE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-lovable"
        >
          Build in Lovable
        </a>
      </div>
      <div className="build-panel-proof">
        <span className="proof-label">Proof:</span>
        <div className="proof-buttons">
          <button
            type="button"
            className={proofStatus === 'it-worked' ? 'active' : ''}
            onClick={() => handleProof('it-worked')}
          >
            It Worked
          </button>
          <button
            type="button"
            className={proofStatus === 'error' ? 'active' : ''}
            onClick={() => handleProof('error')}
          >
            Error
          </button>
          <button
            type="button"
            className={proofStatus === 'screenshot' ? 'active' : ''}
            onClick={() => handleProof('screenshot')}
          >
            Add Screenshot
          </button>
        </div>
      </div>
    </aside>
  );
}
