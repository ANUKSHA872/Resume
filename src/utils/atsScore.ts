import type { ResumeData } from '../types/resume';
import { getTotalSkillsCount } from './skillsHelpers';

const ACTION_VERBS = [
  'built', 'led', 'designed', 'improved', 'developed', 'created',
  'implemented', 'optimized', 'automated', 'managed', 'delivered',
  'launched', 'established', 'reduced', 'increased', 'achieved',
];

function summaryHasActionVerbs(text: string): boolean {
  const lower = text.toLowerCase();
  return ACTION_VERBS.some((v) => lower.includes(v));
}

function hasExperienceWithBullets(data: ResumeData): boolean {
  return data.experience.some((e) => (e.description || '').trim().length > 0);
}

export function computeATSScore(data: ResumeData): number {
  let score = 0;

  if (data.personal.name?.trim()) score += 10;
  if (data.personal.email?.trim()) score += 10;
  if ((data.summary || '').length > 50) score += 10;
  if (hasExperienceWithBullets(data)) score += 15;
  if (data.education.length >= 1) score += 10;
  if (getTotalSkillsCount(data) >= 5) score += 10;
  if (data.projects.length >= 1) score += 10;
  if (data.personal.phone?.trim()) score += 5;
  if (data.links.linkedin?.trim()) score += 5;
  if (data.links.github?.trim()) score += 5;
  if (summaryHasActionVerbs(data.summary || '')) score += 10;

  return Math.min(score, 100);
}

export type ScoreZone = 'needs-work' | 'getting-there' | 'strong';

export function getScoreZone(score: number): ScoreZone {
  if (score <= 40) return 'needs-work';
  if (score <= 70) return 'getting-there';
  return 'strong';
}

export function getScoreLabel(score: number): string {
  const zone = getScoreZone(score);
  if (zone === 'needs-work') return 'Needs Work';
  if (zone === 'getting-there') return 'Getting There';
  return 'Strong Resume';
}

export interface ImprovementSuggestion {
  id: string;
  text: string;
  points: number;
}

export function getImprovementSuggestions(data: ResumeData): ImprovementSuggestion[] {
  const suggestions: ImprovementSuggestion[] = [];

  if (!data.personal.name?.trim()) {
    suggestions.push({ id: 'name', text: 'Add your name', points: 10 });
  }
  if (!data.personal.email?.trim()) {
    suggestions.push({ id: 'email', text: 'Add your email', points: 10 });
  }
  if ((data.summary || '').length <= 50) {
    suggestions.push({ id: 'summary', text: 'Add a professional summary (50+ chars)', points: 10 });
  }
  if (!hasExperienceWithBullets(data)) {
    suggestions.push({ id: 'experience', text: 'Add at least 1 experience entry with bullets', points: 15 });
  }
  if (data.education.length < 1) {
    suggestions.push({ id: 'education', text: 'Add at least 1 education entry', points: 10 });
  }
  if (getTotalSkillsCount(data) < 5) {
    suggestions.push({ id: 'skills', text: 'Add at least 5 skills', points: 10 });
  }
  if (data.projects.length < 1) {
    suggestions.push({ id: 'projects', text: 'Add at least 1 project', points: 10 });
  }
  if (!data.personal.phone?.trim()) {
    suggestions.push({ id: 'phone', text: 'Add your phone number', points: 5 });
  }
  if (!data.links.linkedin?.trim()) {
    suggestions.push({ id: 'linkedin', text: 'Add LinkedIn link', points: 5 });
  }
  if (!data.links.github?.trim()) {
    suggestions.push({ id: 'github', text: 'Add GitHub link', points: 5 });
  }
  if (!summaryHasActionVerbs(data.summary || '')) {
    suggestions.push({ id: 'action-verbs', text: 'Add action verbs to summary (built, led, designed, etc.)', points: 10 });
  }

  return suggestions;
}
