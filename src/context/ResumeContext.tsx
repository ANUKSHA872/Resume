import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { ResumeData } from '../types/resume';
import { getResumeData, setResumeData, loadSampleData } from '../store/resumeStore';

interface ResumeContextValue {
  data: ResumeData;
  update: (data: ResumeData) => void;
  loadSample: () => void;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<ResumeData>(getResumeData);

  const update = useCallback((next: ResumeData) => {
    setData(next);
    setResumeData(next);
  }, []);

  const loadSample = useCallback(() => {
    const sample = loadSampleData();
    setData(sample);
  }, []);

  return (
    <ResumeContext.Provider value={{ data, update, loadSample }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}
