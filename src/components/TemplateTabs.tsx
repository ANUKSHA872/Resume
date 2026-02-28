import { TEMPLATE_OPTIONS, TEMPLATE_LABELS, type ResumeTemplate } from '../types/template';

interface TemplateTabsProps {
  value: ResumeTemplate;
  onChange: (template: ResumeTemplate) => void;
}

export function TemplateTabs({ value, onChange }: TemplateTabsProps) {
  return (
    <div className="template-tabs">
      {TEMPLATE_OPTIONS.map((t) => (
        <button
          key={t}
          type="button"
          className={`template-tab ${t === value ? 'active' : ''}`}
          onClick={() => onChange(t)}
        >
          {TEMPLATE_LABELS[t]}
        </button>
      ))}
    </div>
  );
}
