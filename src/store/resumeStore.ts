import type { ResumeData } from '../types/resume';

const STORAGE_KEY = 'resumeBuilderData';

const emptyResume: ResumeData = {
  personal: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: [],
  links: { github: '', linkedin: '' },
};

const sampleResume: ResumeData = {
  personal: {
    name: 'Jordan Chen',
    email: 'jordan.chen@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
  },
  summary: 'Senior software engineer with 8+ years building scalable web applications. Passionate about clean architecture and developer experience.',
  education: [
    {
      id: 'edu-1',
      school: 'Stanford University',
      degree: 'B.S.',
      field: 'Computer Science',
      startDate: '2012',
      endDate: '2016',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Tech Corp',
      role: 'Senior Software Engineer',
      startDate: '2020',
      endDate: 'Present',
      description: 'Lead development of core platform. Mentored junior engineers.',
    },
    {
      id: 'exp-2',
      company: 'StartupXYZ',
      role: 'Software Engineer',
      startDate: '2016',
      endDate: '2020',
      description: 'Built features for B2B SaaS product. Improved performance by 40%.',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'Open Source Library',
      description: 'Maintained popular npm package with 10k+ weekly downloads.',
      techStack: ['TypeScript', 'Node.js'],
      githubUrl: 'https://github.com/example/lib',
    },
  ],
  skills: [],
  skillCategories: {
    technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    soft: ['Team Leadership'],
    tools: ['Git', 'AWS'],
  },
  links: {
    github: 'https://github.com/jordanchen',
    linkedin: 'https://linkedin.com/in/jordanchen',
  },
};

const LEGACY_KEY = 'ai_resume_builder_data';

function migrateResumeData(parsed: ResumeData): ResumeData {
  const result = { ...parsed };
  if (!result.skillCategories && result.skills?.length) {
    result.skillCategories = {
      technical: [...result.skills],
      soft: [],
      tools: [],
    };
  }
  if (!result.skillCategories) {
    result.skillCategories = { technical: [], soft: [], tools: [] };
  }
  result.projects = (result.projects || []).map((p) => ({
    ...p,
    techStack: Array.isArray(p.techStack) ? p.techStack : [],
    githubUrl: p.githubUrl ?? p.url ?? '',
    liveUrl: p.liveUrl ?? '',
  }));
  return result;
}

export function getResumeData(): ResumeData {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw && localStorage.getItem(LEGACY_KEY)) {
      raw = localStorage.getItem(LEGACY_KEY);
      if (raw) {
        localStorage.setItem(STORAGE_KEY, raw);
        localStorage.removeItem(LEGACY_KEY);
      }
    }
    if (raw) {
      const parsed = JSON.parse(raw) as ResumeData;
      return migrateResumeData(parsed);
    }
  } catch {
    // fallback
  }
  return migrateResumeData({ ...emptyResume });
}

export function setResumeData(data: ResumeData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function loadSampleData(): ResumeData {
  setResumeData(sampleResume);
  return sampleResume;
}

export { emptyResume, sampleResume };
