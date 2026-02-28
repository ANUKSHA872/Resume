import type { ResumeData } from '../types/resume';
import { getSkillCategories } from './skillsHelpers';

export function resumeToPlainText(data: ResumeData): string {
  const lines: string[] = [];

  lines.push(data.personal.name || 'Your Name');
  const contact = [data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join(' · ');
  if (contact) lines.push(contact);
  lines.push('');

  if (data.summary) {
    lines.push('Summary');
    lines.push(data.summary);
    lines.push('');
  }

  if (data.education.length > 0) {
    lines.push('Education');
    data.education.forEach((e) => {
      lines.push(`${e.school} — ${e.degree} ${e.field} (${e.startDate} – ${e.endDate})`);
    });
    lines.push('');
  }

  if (data.experience.length > 0) {
    lines.push('Experience');
    data.experience.forEach((e) => {
      lines.push(`${e.role} at ${e.company} (${e.startDate} – ${e.endDate})`);
      if (e.description) lines.push(e.description);
    });
    lines.push('');
  }

  if (data.projects.length > 0) {
    lines.push('Projects');
    data.projects.forEach((p) => {
      lines.push(p.name);
      if (p.description) lines.push(p.description);
      if (p.techStack?.length) lines.push(`Tech: ${p.techStack.join(', ')}`);
    });
    lines.push('');
  }

  const skills = getSkillCategories(data);
  const allSkills = [...skills.technical, ...skills.soft, ...skills.tools];
  if (allSkills.length > 0) {
    lines.push('Skills');
    if (skills.technical.length) lines.push(`Technical: ${skills.technical.join(', ')}`);
    if (skills.soft.length) lines.push(`Soft: ${skills.soft.join(', ')}`);
    if (skills.tools.length) lines.push(`Tools: ${skills.tools.join(', ')}`);
    lines.push('');
  }

  if (data.links.github || data.links.linkedin) {
    lines.push('Links');
    if (data.links.github) lines.push(`GitHub: ${data.links.github}`);
    if (data.links.linkedin) lines.push(`LinkedIn: ${data.links.linkedin}`);
  }

  return lines.join('\n');
}

export function checkExportWarning(data: ResumeData): boolean {
  const missingName = !data.personal.name?.trim();
  const hasProjectsOrExperience = data.projects.length > 0 || data.experience.length > 0;
  return missingName || !hasProjectsOrExperience;
}
