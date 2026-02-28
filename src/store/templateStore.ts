import type { ResumeTemplate, ResumeColorTheme } from '../types/template';

const TEMPLATE_KEY = 'resumeBuilderTemplate';
const COLOR_KEY = 'resumeBuilderColor';

export function getTemplate(): ResumeTemplate {
  try {
    const raw = localStorage.getItem(TEMPLATE_KEY);
    if (raw === 'classic' || raw === 'modern' || raw === 'minimal') {
      return raw;
    }
  } catch {
    // fallback
  }
  return 'classic';
}

export function setTemplate(template: ResumeTemplate): void {
  localStorage.setItem(TEMPLATE_KEY, template);
}

export function getColorTheme(): ResumeColorTheme {
  try {
    const raw = localStorage.getItem(COLOR_KEY);
    if (raw === 'teal' || raw === 'navy' || raw === 'burgundy' || raw === 'forest' || raw === 'charcoal') {
      return raw;
    }
  } catch {
    // fallback
  }
  return 'teal';
}

export function setColorTheme(color: ResumeColorTheme): void {
  localStorage.setItem(COLOR_KEY, color);
}
