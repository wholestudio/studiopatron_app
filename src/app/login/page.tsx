import type { Metadata } from 'next';

import { createPageMetadata } from '@/infra/seo';
import { PlaceholderPage } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

export const metadata: Metadata = createPageMetadata({
  title: 'Sign in',
  description: 'Sign in to Studio Patron.',
  path: routes.login,
});

export default function SigninPage() {
  return <PlaceholderPage title="Sign in" headingId="login-heading" />;
}
