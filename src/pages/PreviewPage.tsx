import { useState, useCallback } from 'react';
import { getResumeData } from '../store/resumeStore';
import { useTemplateAndColor } from '../hooks/useTemplateAndColor';
import { ResumePreview } from '../components/ResumePreview';
import { TemplatePicker } from '../components/TemplatePicker';
import { ColorThemePicker } from '../components/ColorThemePicker';
import { ATSScorePreview } from '../components/ATSScorePreview';
import { Toast } from '../components/Toast';
import { resumeToPlainText, checkExportWarning } from '../utils/resumeExport';
import { COLOR_THEMES } from '../types/template';

export function PreviewPage() {
  const data = getResumeData();
  const { template, setTemplate, color, setColor } = useTemplateAndColor();
  const [showWarning, setShowWarning] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const needsWarning = checkExportWarning(data);

  const handlePrint = useCallback(() => {
    if (needsWarning) setShowWarning(true);
    window.print();
    setShowToast(true);
  }, [needsWarning]);

  const handleCopyText = useCallback(async () => {
    if (needsWarning) setShowWarning(true);
    const text = resumeToPlainText(data);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
    }
  }, [data, needsWarning]);

  return (
    <div className="preview-page">
      <div className="preview-page-header no-print">
        <div className="preview-header-pickers">
          <TemplatePicker value={template} onChange={setTemplate} />
          <ColorThemePicker value={color} onChange={setColor} />
        </div>
        <div className="preview-export-actions">
          <button type="button" onClick={handlePrint} className="btn-export">
            Download PDF
          </button>
          <button type="button" onClick={handleCopyText} className="btn-export">
            Copy Resume as Text
          </button>
        </div>
      </div>
      {showWarning && needsWarning && (
        <div className="preview-export-warning no-print">
          Your resume may look incomplete.
        </div>
      )}
      <div className="preview-content-area">
        <div className="preview-score-section no-print">
          <ATSScorePreview data={data} />
        </div>
        <div className="preview-print-area">
          <ResumePreview data={data} variant="preview" template={template} accentColor={COLOR_THEMES[color]} />
        </div>
      </div>
      {showToast && (
        <Toast message="PDF export ready! Check your downloads." onClose={() => setShowToast(false)} />
      )}
    </div>
  );
}
