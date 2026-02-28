import { computeATSScore, getImprovementSuggestions } from '../utils/atsScore';
import type { ResumeData } from '../types/resume';

interface ATSScoreProps {
  data: ResumeData;
}

export function ATSScore({ data }: ATSScoreProps) {
  const score = computeATSScore(data);
  const suggestions = getImprovementSuggestions(data);

  return (
    <div className="ats-score-panel">
      <h3 className="ats-score-label">ATS Readiness Score</h3>
      <div className="ats-score-meter">
        <div className="ats-score-track">
          <div
            className="ats-score-fill"
            style={{ width: `${score}%` }}
          />
        </div>
        <span className="ats-score-value">{score}</span>
      </div>
      {suggestions.length > 0 && (
        <>
          <h4 className="ats-improvements-label">Improvements</h4>
          <ul className="ats-suggestions">
            {suggestions.map((s) => (
              <li key={s.id}>{s.text} (+{s.points} points)</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
