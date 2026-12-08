import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { EcosystemProvider } from '@/context/EcosystemContext';
import { PublicLayout } from '@/layouts/PublicLayout';
import { ToastContainer } from '@/components/ui/ToastContainer';
import { CommandPalette } from '@/components/Overlays/CommandPalette';
import { LoadingState, ErrorState } from '@/components/ui/StateViews';
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';
import { usePageTitle } from '@/hooks/usePageTitle';

const TitleUpdater: React.FC = () => {
  usePageTitle();
  return null;
};

// Lazy-loaded routes for fast first load & clean bundle splitting
const HomePage = lazy(() =>
  import('@/pages/Home/HomePage').then((m) => ({ default: m.HomePage }))
);
const AboutPage = lazy(() =>
  import('@/pages/About/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const DomainsPage = lazy(() =>
  import('@/pages/Domains/DomainsPage').then((m) => ({ default: m.DomainsPage }))
);
const DomainDetailPage = lazy(() =>
  import('@/pages/Domains/DomainDetailPage').then((m) => ({ default: m.DomainDetailPage }))
);
const EventsPage = lazy(() =>
  import('@/pages/Events/EventsPage').then((m) => ({ default: m.EventsPage }))
);
const EventDetailPage = lazy(() =>
  import('@/pages/Events/EventDetailPage').then((m) => ({ default: m.EventDetailPage }))
);
const ProjectsPage = lazy(() =>
  import('@/pages/Projects/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const ProjectDetailPage = lazy(() =>
  import('@/pages/Projects/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const TeamPage = lazy(() =>
  import('@/pages/Team/TeamPage').then((m) => ({ default: m.TeamPage }))
);
const ResourcesPage = lazy(() =>
  import('@/pages/Resources/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
const RecruitmentPage = lazy(() =>
  import('@/pages/Recruitment/RecruitmentPage').then((m) => ({ default: m.RecruitmentPage }))
);
const CommunityPage = lazy(() =>
  import('@/pages/Community/CommunityPage').then((m) => ({ default: m.CommunityPage }))
);
const GalleryPage = lazy(() =>
  import('@/pages/Gallery/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const AchievementsPage = lazy(() =>
  import('@/pages/Achievements/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const VerifyCertificatePage = lazy(() =>
  import('@/pages/VerifyCertificate/VerifyCertificatePage').then((m) => ({
    default: m.VerifyCertificatePage,
  }))
);
const ContactPage = lazy(() =>
  import('@/pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const LoginPage = lazy(() =>
  import('@/pages/Auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('@/pages/Auth/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const StudentDashboard = lazy(() =>
  import('@/dashboards/student/StudentDashboard').then((m) => ({
    default: m.StudentDashboard,
  }))
);
const AdminDashboard = lazy(() =>
  import('@/dashboards/admin/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const SuperAdminDashboard = lazy(() =>
  import('@/dashboards/superadmin/SuperAdminDashboard').then((m) => ({
    default: m.SuperAdminDashboard,
  }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

class RouteErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-xl px-4 py-20">
          <ErrorState
            description="An unexpected rendering error occurred in this module."
            onRetry={() => this.setState({ hasError: false })}
          />
        </div>
      );
    }
    return this.props.children;
  }
}

export const App: React.FC = () => {
  return (
    <EcosystemProvider>
      <BrowserRouter>
        <TitleUpdater />
        <RouteErrorBoundary>
          <Suspense
            fallback={
              <div className="mx-auto max-w-5xl px-4 py-24">
                <LoadingState label="Loading AI Developer Society module..." />
              </div>
            }
          >
            <Routes>
              {/* Public Ecosystem Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/domains" element={<DomainsPage />} />
                <Route path="/domains/:slug" element={<DomainDetailPage />} />
                <Route path="/events" element={<EventsPage />} />
                <Route path="/events/:slug" element={<EventDetailPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                <Route path="/team" element={<TeamPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/recruitment" element={<RecruitmentPage />} />
                <Route path="/community" element={<CommunityPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
                <Route path="/verify-certificate" element={<VerifyCertificatePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Auth Routes */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Role-Protected Demo Dashboards */}
              <Route
                path="/dashboard/student"
                element={
                  <ProtectedRoute allowedRoles={['student', 'admin', 'superadmin']}>
                    <StudentDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/admin"
                element={
                  <ProtectedRoute allowedRoles={['admin', 'superadmin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/superadmin"
                element={
                  <ProtectedRoute allowedRoles={['superadmin']}>
                    <SuperAdminDashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </Suspense>
        </RouteErrorBoundary>
        <CommandPalette />
        <ToastContainer />
      </BrowserRouter>
    </EcosystemProvider>
  );
};

export default App;
