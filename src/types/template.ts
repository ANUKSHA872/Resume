export type ResumeTemplate = 'classic' | 'modern' | 'minimal';

export type ResumeColorTheme = 'teal' | 'navy' | 'burgundy' | 'forest' | 'charcoal';

export const TEMPLATE_OPTIONS: ResumeTemplate[] = ['classic', 'modern', 'minimal'];

export const TEMPLATE_LABELS: Record<ResumeTemplate, string> = {
  classic: 'Classic',
  modern: 'Modern',
  minimal: 'Minimal',
};

export const COLOR_THEMES: Record<ResumeColorTheme, string> = {
  teal: 'hsl(168, 60%, 40%)',
  navy: 'hsl(220, 60%, 35%)',
  burgundy: 'hsl(345, 60%, 35%)',
  forest: 'hsl(150, 50%, 30%)',
  charcoal: 'hsl(0, 0%, 25%)',
};

export const COLOR_LABELS: Record<ResumeColorTheme, string> = {
  teal: 'Teal',
  navy: 'Navy',
  burgundy: 'Burgundy',
  forest: 'Forest',
  charcoal: 'Charcoal',
};
