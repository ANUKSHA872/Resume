import { useResume } from '../context/ResumeContext';
import { useTemplateAndColor } from '../hooks/useTemplateAndColor';
import { ResumePreview } from '../components/ResumePreview';
import { ATSScore } from '../components/ATSScore';
import { TemplatePicker } from '../components/TemplatePicker';
import { ColorThemePicker } from '../components/ColorThemePicker';
import { BulletGuidance } from '../components/BulletGuidance';
import { SkillsAccordion } from '../components/SkillsAccordion';
import { ProjectsAccordion } from '../components/ProjectsAccordion';
import { getSkillCategories } from '../utils/skillsHelpers';
import { COLOR_THEMES } from '../types/template';
import type { ResumeData, EducationEntry, ExperienceEntry, ProjectEntry } from '../types/resume';

function genId() {
  return Math.random().toString(36).slice(2, 11);
}

export function BuilderPage() {
  const { data, update, loadSample } = useResume();
  const { template, setTemplate, color, setColor } = useTemplateAndColor();

  const setPersonal = (field: keyof ResumeData['personal'], value: string) => {
    update({ ...data, personal: { ...data.personal, [field]: value } });
  };

  const setSummary = (value: string) => update({ ...data, summary: value });

  const setEducation = (entries: EducationEntry[]) => update({ ...data, education: entries });
  const addEducation = () => setEducation([...data.education, { id: genId(), school: '', degree: '', field: '', startDate: '', endDate: '' }]);
  const removeEducation = (id: string) => setEducation(data.education.filter((e) => e.id !== id));
  const updateEducation = (id: string, field: keyof EducationEntry, value: string) => {
    setEducation(data.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const setExperience = (entries: ExperienceEntry[]) => update({ ...data, experience: entries });
  const addExperience = () => setExperience([...data.experience, { id: genId(), company: '', role: '', startDate: '', endDate: '', description: '' }]);
  const removeExperience = (id: string) => setExperience(data.experience.filter((e) => e.id !== id));
  const updateExperience = (id: string, field: keyof ExperienceEntry, value: string) => {
    setExperience(data.experience.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const setProjects = (entries: ProjectEntry[]) => update({ ...data, projects: entries });
  const addProject = () =>
    setProjects([
      ...data.projects,
      { id: genId(), name: '', description: '', techStack: [], liveUrl: '', githubUrl: '' },
    ]);
  const removeProject = (id: string) => setProjects(data.projects.filter((p) => p.id !== id));
  const updateProject = (id: string, updates: Partial<ProjectEntry>) => {
    setProjects(
      data.projects.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const setSkillCategories = (skillCategories: ResumeData['skillCategories']) =>
    update({ ...data, skillCategories: skillCategories! });

  const setLinks = (field: 'github' | 'linkedin', value: string) => {
    update({ ...data, links: { ...data.links, [field]: value } });
  };

  return (
    <div className="builder-page">
      <div className="builder-form-column">
        <div className="builder-form">
          <button type="button" onClick={loadSample} className="btn-load-sample">
            Load Sample Data
          </button>

          <section className="form-section">
            <h3>Personal Info</h3>
            <label>Name <input value={data.personal.name} onChange={(e) => setPersonal('name', e.target.value)} /></label>
            <label>Email <input type="email" value={data.personal.email} onChange={(e) => setPersonal('email', e.target.value)} /></label>
            <label>Phone <input value={data.personal.phone} onChange={(e) => setPersonal('phone', e.target.value)} /></label>
            <label>Location <input value={data.personal.location} onChange={(e) => setPersonal('location', e.target.value)} /></label>
          </section>

          <section className="form-section">
            <h3>Summary</h3>
            <textarea value={data.summary} onChange={(e) => setSummary(e.target.value)} rows={4} />
          </section>

          <section className="form-section">
            <h3>Education</h3>
            {data.education.map((e) => (
              <div key={e.id} className="form-entry">
                <label>School <input value={e.school} onChange={(ev) => updateEducation(e.id, 'school', ev.target.value)} /></label>
                <label>Degree <input value={e.degree} onChange={(ev) => updateEducation(e.id, 'degree', ev.target.value)} /></label>
                <label>Field <input value={e.field} onChange={(ev) => updateEducation(e.id, 'field', ev.target.value)} /></label>
                <label>Start <input value={e.startDate} onChange={(ev) => updateEducation(e.id, 'startDate', ev.target.value)} placeholder="e.g. 2016" /></label>
                <label>End <input value={e.endDate} onChange={(ev) => updateEducation(e.id, 'endDate', ev.target.value)} placeholder="e.g. 2020" /></label>
                <button type="button" onClick={() => removeEducation(e.id)} className="btn-remove">Remove</button>
              </div>
            ))}
            <button type="button" onClick={addEducation} className="btn-add">+ Add Education</button>
          </section>

          <section className="form-section">
            <h3>Experience</h3>
            {data.experience.map((e) => (
              <div key={e.id} className="form-entry">
                <label>Company <input value={e.company} onChange={(ev) => updateExperience(e.id, 'company', ev.target.value)} /></label>
                <label>Role <input value={e.role} onChange={(ev) => updateExperience(e.id, 'role', ev.target.value)} /></label>
                <label>Start <input value={e.startDate} onChange={(ev) => updateExperience(e.id, 'startDate', ev.target.value)} /></label>
                <label>End <input value={e.endDate} onChange={(ev) => updateExperience(e.id, 'endDate', ev.target.value)} /></label>
                <label>Description <textarea value={e.description} onChange={(ev) => updateExperience(e.id, 'description', ev.target.value)} rows={2} placeholder="One bullet per line" /></label>
                <BulletGuidance text={e.description || ''} />
                <button type="button" onClick={() => removeExperience(e.id)} className="btn-remove">Remove</button>
              </div>
            ))}
            <button type="button" onClick={addExperience} className="btn-add">+ Add Experience</button>
          </section>

          <section className="form-section">
            <ProjectsAccordion
              projects={data.projects}
              onAdd={addProject}
              onRemove={removeProject}
              onUpdate={updateProject}
            />
          </section>

          <section className="form-section">
            <SkillsAccordion
              categories={getSkillCategories(data)}
              onChange={setSkillCategories}
            />
          </section>

          <section className="form-section">
            <h3>Links</h3>
            <label>GitHub <input value={data.links.github} onChange={(e) => setLinks('github', e.target.value)} placeholder="https://github.com/..." /></label>
            <label>LinkedIn <input value={data.links.linkedin} onChange={(e) => setLinks('linkedin', e.target.value)} placeholder="https://linkedin.com/in/..." /></label>
          </section>
        </div>
      </div>

      <div className="builder-preview-column">
        <TemplatePicker value={template} onChange={setTemplate} />
        <ColorThemePicker value={color} onChange={setColor} />
        <ATSScore data={data} />
        <ResumePreview data={data} variant="builder" template={template} accentColor={COLOR_THEMES[color]} />
      </div>
    </div>
  );
}
