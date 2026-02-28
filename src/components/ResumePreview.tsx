import type { ResumeData } from '../types/resume';
import type { ResumeTemplate } from '../types/template';
import { getSkillCategories } from '../utils/skillsHelpers';

interface ResumePreviewProps {
  data: ResumeData;
  variant?: 'builder' | 'preview';
  template?: ResumeTemplate;
  accentColor?: string;
}

function ResumeContent({ data, template }: { data: ResumeData; template: ResumeTemplate }) {
  const skills = getSkillCategories(data);
  const hasSkills = skills.technical.length || skills.soft.length || skills.tools.length;

  const contactLine = [data.personal.email, data.personal.phone, data.personal.location].filter(Boolean).join(' · ');
  const name = data.personal.name || 'Your Name';

  const mainContent = (
    <>
      {data.summary && (
        <section className="resume-section">
          <h2 className="resume-section-title">Summary</h2>
          <p>{data.summary}</p>
        </section>
      )}
      {data.education.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Education</h2>
          {data.education.map((e) => (
            <div key={e.id} className="resume-entry">
              <div className="resume-entry-header">
                <strong>{e.school}</strong>
                <span className="resume-date">{e.startDate} – {e.endDate}</span>
              </div>
              <div>{e.degree} {e.field}</div>
            </div>
          ))}
        </section>
      )}
      {data.experience.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Experience</h2>
          {data.experience.map((e) => (
            <div key={e.id} className="resume-entry">
              <div className="resume-entry-header">
                <strong>{e.role} at {e.company}</strong>
                <span className="resume-date">{e.startDate} – {e.endDate}</span>
              </div>
              {e.description && <p>{e.description}</p>}
            </div>
          ))}
        </section>
      )}
      {data.projects.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-title">Projects</h2>
          <div className="resume-projects-cards">
            {data.projects.map((p) => (
              <div key={p.id} className="resume-project-card">
                <strong className="resume-project-title">{p.name || 'Project'}</strong>
                {p.description && <p className="resume-project-desc">{p.description}</p>}
                {(p.techStack?.length ?? 0) > 0 && (
                  <div className="resume-project-tech">
                    {p.techStack!.map((t, i) => (
                      <span key={i} className="resume-tech-pill">{t}</span>
                    ))}
                  </div>
                )}
                <div className="resume-project-links">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="resume-link-icon" title="Live">↗</a>
                  )}
                  {(p.githubUrl || p.url) && (
                    <a href={p.githubUrl || p.url} target="_blank" rel="noopener noreferrer" className="resume-link-icon" title="GitHub">↗</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      {template !== 'modern' && hasSkills && (
        <section className="resume-section">
          <h2 className="resume-section-title">Skills</h2>
          <div className="resume-skills-grouped">
            {skills.technical.length > 0 && (
              <div className="resume-skills-group">
                <span className="resume-skills-label">Technical</span>
                <div className="resume-skills-pills">
                  {skills.technical.map((s, i) => <span key={i} className="resume-skill-pill">{s}</span>)}
                </div>
              </div>
            )}
            {skills.soft.length > 0 && (
              <div className="resume-skills-group">
                <span className="resume-skills-label">Soft</span>
                <div className="resume-skills-pills">
                  {skills.soft.map((s, i) => <span key={i} className="resume-skill-pill">{s}</span>)}
                </div>
              </div>
            )}
            {skills.tools.length > 0 && (
              <div className="resume-skills-group">
                <span className="resume-skills-label">Tools</span>
                <div className="resume-skills-pills">
                  {skills.tools.map((s, i) => <span key={i} className="resume-skill-pill">{s}</span>)}
                </div>
              </div>
            )}
          </div>
        </section>
      )}
      {template !== 'modern' && (data.links.github || data.links.linkedin) && (
        <section className="resume-section">
          <h2 className="resume-section-title">Links</h2>
          <div className="resume-links-list">
            {data.links.github && <a href={data.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
            {data.links.github && data.links.linkedin && <span className="resume-links-sep"> · </span>}
            {data.links.linkedin && <a href={data.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
          </div>
        </section>
      )}
    </>
  );

  const skillsSection = hasSkills && (
    <section className="resume-section">
      <h2 className="resume-section-title">Skills</h2>
      <div className="resume-skills-grouped">
        {skills.technical.length > 0 && (
          <div className="resume-skills-group">
            <span className="resume-skills-label">Technical</span>
            <div className="resume-skills-pills">
              {skills.technical.map((s, i) => <span key={i} className="resume-skill-pill">{s}</span>)}
            </div>
          </div>
        )}
        {skills.soft.length > 0 && (
          <div className="resume-skills-group">
            <span className="resume-skills-label">Soft</span>
            <div className="resume-skills-pills">
              {skills.soft.map((s, i) => <span key={i} className="resume-skill-pill">{s}</span>)}
            </div>
          </div>
        )}
        {skills.tools.length > 0 && (
          <div className="resume-skills-group">
            <span className="resume-skills-label">Tools</span>
            <div className="resume-skills-pills">
              {skills.tools.map((s, i) => <span key={i} className="resume-skill-pill">{s}</span>)}
            </div>
          </div>
        )}
      </div>
    </section>
  );

  if (template === 'modern') {
    return (
      <div className="resume-layout-modern">
        <aside className="resume-sidebar">
          <h1 className="resume-name">{name}</h1>
          {contactLine && <div className="resume-contact">{contactLine}</div>}
          {(data.links.github || data.links.linkedin) && (
            <div className="resume-links-list">
              {data.links.github && <a href={data.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
              {data.links.linkedin && <a href={data.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            </div>
          )}
          {skillsSection}
        </aside>
        <main className="resume-main">{mainContent}</main>
      </div>
    );
  }

  return (
    <div className="resume-layout-single">
      <header className="resume-header">
        <h1 className="resume-name">{name}</h1>
        {contactLine && <div className="resume-contact">{contactLine}</div>}
      </header>
      {mainContent}
    </div>
  );
}

export function ResumePreview({ data, variant = 'builder', template = 'classic', accentColor }: ResumePreviewProps) {
  const isMinimal = template === 'minimal';
  const hasContent = data.personal.name || data.summary || data.education.length > 0 || data.experience.length > 0 || data.projects.length > 0 || (getSkillCategories(data).technical.length || getSkillCategories(data).soft.length || getSkillCategories(data).tools.length);

  return (
    <div
      className={`resume-preview ${variant} template-${template}`}
      style={accentColor ? { '--resume-accent': accentColor } as React.CSSProperties : undefined}
    >
      <div className={`resume-preview-inner ${isMinimal ? 'font-sans' : ''}`}>
        {hasContent ? (
          <ResumeContent data={data} template={template} />
        ) : variant === 'builder' ? (
          <div className="resume-empty-hint">
            <p>Your resume will appear here as you fill the form.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
