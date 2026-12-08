import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'AI Developer Society — Imagine. Innovate. Build the Future.',
  '/about': 'About Us · AI Developer Society',
  '/domains': 'Technical Guilds · AI Developer Society',
  '/events': 'Events & Hackathons · AI Developer Society',
  '/projects': 'Project Showcase · AI Developer Society',
  '/team': 'Our Team · AI Developer Society',
  '/resources': 'Resources & Learning Hub · AI Developer Society',
  '/recruitment': 'Recruitment Portal · AI Developer Society',
  '/community': 'Community Hub · AI Developer Society',
  '/gallery': 'Innovation Gallery · AI Developer Society',
  '/achievements': 'Achievements & Leaderboard · AI Developer Society',
  '/verify-certificate': 'Certificate Verification · AI Developer Society',
  '/contact': 'Contact · AI Developer Society',
  '/login': 'Sign In · AI Developer Society',
  '/register': 'Student Registration · AI Developer Society',
  '/dashboard/student': 'Student Dashboard · AI Developer Society',
  '/dashboard/admin': 'Admin Portal · AI Developer Society',
  '/dashboard/superadmin': 'Super Admin Console · AI Developer Society',
};

export function usePageTitle(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    if (ROUTE_TITLES[pathname]) {
      document.title = ROUTE_TITLES[pathname];
      return;
    }
    if (pathname.startsWith('/domains/')) {
      document.title = 'Domain Track · AI Developer Society';
    } else if (pathname.startsWith('/events/')) {
      document.title = 'Event Details · AI Developer Society';
    } else if (pathname.startsWith('/projects/')) {
      document.title = 'Project Case Study · AI Developer Society';
    } else {
      document.title = 'Page Not Found · AI Developer Society';
    }
  }, [pathname]);
}
