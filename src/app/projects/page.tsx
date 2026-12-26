import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Projects',
  description: 'Completed Studio Patron projects.',
  path: routes.projects,
});

export default function ProjectsPage() {
  return <PlaceholderPage title="Projects" headingId="projects-heading" />;
}
