import type { ResumeColorTheme } from '../types/template';
import { COLOR_THEMES } from '../types/template';

const COLOR_OPTIONS: ResumeColorTheme[] = ['teal', 'navy', 'burgundy', 'forest', 'charcoal'];

interface ColorThemePickerProps {
  value: ResumeColorTheme;
  onChange: (color: ResumeColorTheme) => void;
}

export function ColorThemePicker({ value, onChange }: ColorThemePickerProps) {
  return (
    <div className="color-theme-picker">
      <h4 className="color-theme-picker-title">Color Theme</h4>
      <div className="color-theme-circles">
        {COLOR_OPTIONS.map((c) => (
          <button
            key={c}
            type="button"
            className={`color-circle ${c === value ? 'active' : ''}`}
            style={{ backgroundColor: COLOR_THEMES[c] }}
            onClick={() => onChange(c)}
            title={c}
            aria-label={`Select ${c} theme`}
          />
        ))}
      </div>
    </div>
  );
}
