import type { ResumeData, SkillCategories } from '../types/resume';

const DEFAULT_SKILL_CATEGORIES: SkillCategories = {
  technical: [],
  soft: [],
  tools: [],
};

export function getSkillCategories(data: ResumeData): SkillCategories {
  if (data.skillCategories) {
    return {
      technical: data.skillCategories.technical ?? [],
      soft: data.skillCategories.soft ?? [],
      tools: data.skillCategories.tools ?? [],
    };
  }
  if (data.skills?.length) {
    return { ...DEFAULT_SKILL_CATEGORIES, technical: [...data.skills] };
  }
  return { ...DEFAULT_SKILL_CATEGORIES };
}

export function getTotalSkillsCount(data: ResumeData): number {
  const cat = getSkillCategories(data);
  return cat.technical.length + cat.soft.length + cat.tools.length;
}

export function getAllSkillsFlat(data: ResumeData): string[] {
  const cat = getSkillCategories(data);
  return [...cat.technical, ...cat.soft, ...cat.tools];
}
