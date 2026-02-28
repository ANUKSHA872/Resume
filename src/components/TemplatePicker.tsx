import type { ResumeTemplate } from '../types/template';
import { TEMPLATE_OPTIONS, TEMPLATE_LABELS } from '../types/template';

interface TemplatePickerProps {
  value: ResumeTemplate;
  onChange: (template: ResumeTemplate) => void;
}

function TemplateThumbnail({ id, label, isActive, onClick }: { id: ResumeTemplate; label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className={`template-thumbnail ${isActive ? 'active' : ''}`}
      onClick={onClick}
      title={label}
    >
      <div className={`template-thumbnail-sketch template-sketch-${id}`}>
        {id === 'classic' && (
          <>
            <div className="sketch-line" />
            <div className="sketch-line short" />
            <div className="sketch-line" />
            <div className="sketch-line short" />
          </>
        )}
        {id === 'modern' && (
          <>
            <div className="sketch-sidebar" />
            <div className="sketch-main">
              <div className="sketch-line" />
              <div className="sketch-line" />
            </div>
          </>
        )}
        {id === 'minimal' && (
          <>
            <div className="sketch-line thin" />
            <div className="sketch-gap" />
            <div className="sketch-line thin" />
            <div className="sketch-gap" />
            <div className="sketch-line thin" />
          </>
        )}
      </div>
      <span className="template-thumbnail-label">{label}</span>
      {isActive && <span className="template-thumbnail-check">✓</span>}
    </button>
  );
}

export function TemplatePicker({ value, onChange }: TemplatePickerProps) {
  return (
    <div className="template-picker">
      <h4 className="template-picker-title">Template</h4>
      <div className="template-picker-thumbnails">
        {TEMPLATE_OPTIONS.map((t) => (
          <TemplateThumbnail
            key={t}
            id={t}
            label={TEMPLATE_LABELS[t]}
            isActive={t === value}
            onClick={() => onChange(t)}
          />
        ))}
      </div>
    </div>
  );
}
