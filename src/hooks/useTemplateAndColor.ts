import { useState, useCallback } from 'react';
import type { ResumeTemplate, ResumeColorTheme } from '../types/template';
import { getTemplate, setTemplate, getColorTheme, setColorTheme } from '../store/templateStore';

export function useTemplateAndColor() {
  const [template, setTemplateState] = useState<ResumeTemplate>(getTemplate);
  const [color, setColorState] = useState<ResumeColorTheme>(getColorTheme);

  const setTemplateValue = useCallback((t: ResumeTemplate) => {
    setTemplateState(t);
    setTemplate(t);
  }, []);

  const setColorValue = useCallback((c: ResumeColorTheme) => {
    setColorState(c);
    setColorTheme(c);
  }, []);

  return { template, setTemplate: setTemplateValue, color, setColor: setColorValue };
}
