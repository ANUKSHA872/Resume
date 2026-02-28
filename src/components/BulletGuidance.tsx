import { analyzeBullets } from '../utils/bulletGuidance';

interface BulletGuidanceProps {
  text: string;
}

export function BulletGuidance({ text }: BulletGuidanceProps) {
  const feedback = analyzeBullets(text);
  if (feedback.length === 0) return null;

  const hints: string[] = [];
  const hasActionVerbIssue = feedback.some((f) => f.needsActionVerb);
  const hasNumbersIssue = feedback.some((f) => f.needsNumbers);

  if (hasActionVerbIssue) hints.push('Start with a strong action verb.');
  if (hasNumbersIssue) hints.push('Add measurable impact (numbers).');

  if (hints.length === 0) return null;

  return (
    <div className="bullet-guidance">
      {hints.map((h) => (
        <span key={h} className="bullet-guidance-hint">{h}</span>
      ))}
    </div>
  );
}
