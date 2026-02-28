import { useState, useEffect } from 'react';
import { TagInput } from './TagInput';
import { BulletGuidance } from './BulletGuidance';
import type { ProjectEntry } from '../types/resume';

const DESC_MAX = 200;

interface ProjectsAccordionProps {
  projects: ProjectEntry[];
  onAdd: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, updates: Partial<ProjectEntry>) => void;
}

export function ProjectsAccordion({ projects, onAdd, onRemove, onUpdate }: ProjectsAccordionProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(projects.map((p) => p.id)));

  useEffect(() => {
    setExpanded((prev) => {
      const next = new Set(prev);
      projects.forEach((p) => next.add(p.id));
      return next;
    });
  }, [projects]);

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="projects-accordion">
      <div className="projects-accordion-header">
        <h3>Projects</h3>
        <button type="button" onClick={onAdd} className="btn-add">
          Add Project
        </button>
      </div>
      {projects.map((p) => {
        const isOpen = expanded.has(p.id);
        const desc = p.description || '';
        const descLen = desc.length;

        return (
          <div key={p.id} className="project-entry-accordion">
            <button
              type="button"
              className="project-entry-header"
              onClick={() => toggle(p.id)}
            >
              <span className="project-entry-title">
                {p.name || 'Untitled Project'}
              </span>
              <span className="project-entry-toggle">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="project-entry-body">
                <label>
                  Project Title
                  <input
                    value={p.name}
                    onChange={(e) => onUpdate(p.id, { name: e.target.value })}
                    placeholder="Project name"
                  />
                </label>
                <label>
                  Description
                  <textarea
                    value={p.description || ''}
                    onChange={(e) => onUpdate(p.id, { description: e.target.value.slice(0, DESC_MAX) })}
                    rows={3}
                    placeholder="Brief description"
                    maxLength={DESC_MAX}
                  />
                  <span className="char-counter">{descLen}/{DESC_MAX}</span>
                </label>
                <BulletGuidance text={p.description || ''} />
                <label>
                  Tech Stack
                  <TagInput
                    tags={p.techStack || []}
                    onChange={(tags) => onUpdate(p.id, { techStack: tags })}
                    placeholder="Add tech..."
                  />
                </label>
                <label>
                  Live URL
                  <input
                    type="url"
                    value={p.liveUrl || ''}
                    onChange={(e) => onUpdate(p.id, { liveUrl: e.target.value })}
                    placeholder="https://..."
                  />
                </label>
                <label>
                  GitHub URL
                  <input
                    type="url"
                    value={p.githubUrl || p.url || ''}
                    onChange={(e) => onUpdate(p.id, { githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                  />
                </label>
                <button type="button" onClick={() => onRemove(p.id)} className="btn-remove">
                  Delete
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
