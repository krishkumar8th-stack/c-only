import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { SimulationProvider } from './contexts/SimulationContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

// Performance Optimization (⚡ Bolt): Route-based code splitting using React.lazy()
// Reduces initial JavaScript payload size by deferring non-critical route chunks
// (such as Three.js 3D canvas, Monaco editor, and secondary learning views) until needed.
const LandingPage = React.lazy(() => import('./pages/LandingPage').then(m => ({ default: m.LandingPage })));
const Lab3DPage = React.lazy(() => import('./pages/Lab3DPage').then(m => ({ default: m.Lab3DPage })));
const AICodeGeneratorPage = React.lazy(() => import('./pages/AICodeGeneratorPage').then(m => ({ default: m.AICodeGeneratorPage })));
const AITutorPage = React.lazy(() => import('./pages/AITutorPage').then(m => ({ default: m.AITutorPage })));
const ComponentsPage = React.lazy(() => import('./pages/ComponentsPage').then(m => ({ default: m.ComponentsPage })));
const ComponentDetailPage = React.lazy(() => import('./pages/ComponentDetailPage').then(m => ({ default: m.ComponentDetailPage })));
const RoboticsPage = React.lazy(() => import('./pages/RoboticsPage').then(m => ({ default: m.RoboticsPage })));
const LessonDetailPage = React.lazy(() => import('./pages/LessonDetailPage').then(m => ({ default: m.LessonDetailPage })));
const ProgrammingPage = React.lazy(() => import('./pages/ProgrammingPage').then(m => ({ default: m.ProgrammingPage })));
const ChallengesPage = React.lazy(() => import('./pages/ChallengesPage').then(m => ({ default: m.ChallengesPage })));
const ProjectsPage = React.lazy(() => import('./pages/ProjectsPage').then(m => ({ default: m.ProjectsPage })));
const DashboardPage = React.lazy(() => import('./pages/DashboardPage').then(m => ({ default: m.DashboardPage })));
const AchievementsPage = React.lazy(() => import('./pages/AchievementsPage').then(m => ({ default: m.AchievementsPage })));
const LoginPage = React.lazy(() => import('./pages/AuthPages').then(m => ({ default: m.LoginPage })));
const RegisterPage = React.lazy(() => import('./pages/AuthPages').then(m => ({ default: m.RegisterPage })));

const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
      <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Loading module...</span>
    </div>
  </div>
);

// Root Route Handler
const RootRoute: React.FC = () => {
  const { user } = useAuth();
  return user ? <DashboardPage /> : <LandingPage />;
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeProvider>
          <LanguageProvider>
            <SimulationProvider>
              <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 dark:bg-[#070b14] dark:text-slate-100 selection:bg-cyan-500/20 selection:text-cyan-700 dark:selection:text-cyan-300 transition-colors duration-200">
                <Navbar />
                <main className="flex-1">
                  <React.Suspense fallback={<PageLoader />}>
                    <Routes>
                      <Route path="/" element={<RootRoute />} />
                      <Route path="/landing" element={<LandingPage />} />
                      <Route path="/lab3d" element={<Lab3DPage />} />
                      <Route path="/ai-code" element={<AICodeGeneratorPage />} />
                      <Route path="/ai-tutor" element={<AITutorPage />} />
                      <Route path="/components" element={<ComponentsPage />} />
                      <Route path="/components/:id" element={<ComponentDetailPage />} />
                      <Route path="/learn" element={<RoboticsPage />} />
                      <Route path="/learn/:courseId/:lessonId" element={<LessonDetailPage />} />
                      <Route path="/programming" element={<ProgrammingPage />} />
                      <Route path="/challenges" element={<ChallengesPage />} />
                      <Route path="/projects" element={<ProjectsPage />} />
                      <Route path="/dashboard" element={<DashboardPage />} />
                      <Route path="/achievements" element={<AchievementsPage />} />
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/register" element={<RegisterPage />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </React.Suspense>
                </main>
                <Footer />
              </div>
              <Analytics />
            </SimulationProvider>
          </LanguageProvider>
        </ThemeProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
