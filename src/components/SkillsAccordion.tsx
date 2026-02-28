import { useState, useCallback } from 'react';
import { TagInput } from './TagInput';
import type { SkillCategories } from '../types/resume';

const SUGGESTED_SKILLS: SkillCategories = {
  technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
  soft: ['Team Leadership', 'Problem Solving'],
  tools: ['Git', 'Docker', 'AWS'],
};

const CATEGORY_LABELS: Record<keyof SkillCategories, string> = {
  technical: 'Technical Skills',
  soft: 'Soft Skills',
  tools: 'Tools & Technologies',
};

interface SkillsAccordionProps {
  categories: SkillCategories;
  onChange: (categories: SkillCategories) => void;
}

export function SkillsAccordion({ categories, onChange }: SkillsAccordionProps) {
  const [suggesting, setSuggesting] = useState(false);

  const updateCategory = useCallback(
    (key: keyof SkillCategories, tags: string[]) => {
      onChange({ ...categories, [key]: tags });
    },
    [categories, onChange]
  );

  const handleSuggest = useCallback(() => {
    setSuggesting(true);
    setTimeout(() => {
      const merged: SkillCategories = {
        technical: [...new Set([...categories.technical, ...SUGGESTED_SKILLS.technical])],
        soft: [...new Set([...categories.soft, ...SUGGESTED_SKILLS.soft])],
        tools: [...new Set([...categories.tools, ...SUGGESTED_SKILLS.tools])],
      };
      onChange(merged);
      setSuggesting(false);
    }, 1000);
  }, [categories, onChange]);

  return (
    <div className="skills-accordion">
      <div className="skills-accordion-header">
        <h3>Skills</h3>
        <button
          type="button"
          onClick={handleSuggest}
          disabled={suggesting}
          className="btn-suggest-skills"
        >
          {suggesting ? 'Adding...' : '✨ Suggest Skills'}
        </button>
      </div>
      {(['technical', 'soft', 'tools'] as const).map((key) => (
        <div key={key} className="skills-category">
          <h4 className="skills-category-title">
            {CATEGORY_LABELS[key]} ({categories[key].length})
          </h4>
          <TagInput
            tags={categories[key]}
            onChange={(tags) => updateCategory(key, tags)}
            placeholder={`Add ${CATEGORY_LABELS[key].toLowerCase()}...`}
          />
        </div>
      ))}
    </div>
  );
}
