import { useState, useCallback } from 'react';
import type { ResumeTemplate } from '../types/template';
import { getTemplate, setTemplate } from '../store/templateStore';

export function useTemplate() {
  const [template, setTemplateState] = useState<ResumeTemplate>(getTemplate);

  const setTemplateValue = useCallback((t: ResumeTemplate) => {
    setTemplateState(t);
    setTemplate(t);
  }, []);

  return [template, setTemplateValue] as const;
}
