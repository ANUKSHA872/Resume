import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ResumeProvider } from './context/ResumeContext';
import { AppLayout } from './components/AppLayout';
import { HomePage } from './pages/HomePage';
import { BuilderPage } from './pages/BuilderPage';
import { PreviewPage } from './pages/PreviewPage';
import { ProofPageResume } from './pages/ProofPageResume';
import { RBIndex } from './pages/rb';
import { RBStepPage } from './pages/rb/RBStepPage';
import { ProofPage } from './pages/rb/ProofPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <ResumeProvider>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="builder" element={<BuilderPage />} />
            <Route path="preview" element={<PreviewPage />} />
            <Route path="proof" element={<ProofPageResume />} />
          </Route>
          <Route path="/rb" element={<RBIndex />} />
          <Route path="/rb/proof" element={<ProofPage />} />
          <Route path="/rb/:stepId" element={<RBStepPage />} />
        </Routes>
      </ResumeProvider>
    </BrowserRouter>
  );
}

export default App;
