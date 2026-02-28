const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved',
  'created', 'optimized', 'automated', 'managed', 'delivered', 'launched',
  'established', 'reduced', 'increased', 'achieved', 'coordinated',
];

const NUMBER_PATTERN = /[\d%$€£¥kKmMxX]|\d+\.?\d*/;

function parseBullets(text: string): string[] {
  if (!text?.trim()) return [];
  return text
    .split(/\n/)
    .map((s) => s.replace(/^[\s•\-*]+\s*/, '').trim())
    .filter(Boolean);
}

function startsWithActionVerb(bullet: string): boolean {
  const firstWord = bullet.trim().split(/\s+/)[0]?.toLowerCase();
  return !!firstWord && ACTION_VERBS.includes(firstWord);
}

function hasNumericIndicator(bullet: string): boolean {
  return NUMBER_PATTERN.test(bullet);
}

export interface BulletFeedback {
  bullet: string;
  needsActionVerb: boolean;
  needsNumbers: boolean;
}

export function analyzeBullets(text: string): BulletFeedback[] {
  const bullets = parseBullets(text);
  return bullets.map((bullet) => ({
    bullet,
    needsActionVerb: !startsWithActionVerb(bullet),
    needsNumbers: !hasNumericIndicator(bullet),
  }));
}
