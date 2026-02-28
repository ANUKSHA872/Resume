import { computeATSScore, getScoreZone, getScoreLabel, getImprovementSuggestions } from '../utils/atsScore';
import type { ResumeData } from '../types/resume';

interface ATSScorePreviewProps {
  data: ResumeData;
}

export function ATSScorePreview({ data }: ATSScorePreviewProps) {
  const score = computeATSScore(data);
  const zone = getScoreZone(score);
  const label = getScoreLabel(score);
  const suggestions = getImprovementSuggestions(data);

  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="ats-preview-panel">
      <h3 className="ats-preview-title">ATS Resume Score</h3>
      <div className={`ats-circular-score ats-zone-${zone}`}>
        <svg viewBox="0 0 100 100" className="ats-circle-svg">
          <circle
            className="ats-circle-bg"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
          />
          <circle
            className="ats-circle-fill"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="ats-circle-content">
          <span className="ats-circle-value">{score}</span>
          <span className="ats-circle-label">{label}</span>
        </div>
      </div>
      {suggestions.length > 0 && (
        <div className="ats-preview-suggestions">
          <h4>Improvements</h4>
          <ul>
            {suggestions.map((s) => (
              <li key={s.id}>{s.text} (+{s.points} points)</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
