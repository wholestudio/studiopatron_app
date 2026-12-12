import Link from 'next/link';

import { Card, CardBody } from '@/shared/components/ui/card';
import { routes } from '@/shared/constants/routes';
import type { Project } from '@/shared/types/content';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <div className="bg-linen aspect-[4/3]" aria-hidden="true" />
      <CardBody>
        <h3 className="font-display text-ink text-xl">
          <Link href={routes.project(project.slug)} className="hover:text-bronze">
            {project.title}
          </Link>
        </h3>
        {project.excerpt ? <p className="text-ink-muted text-sm">{project.excerpt}</p> : null}
      </CardBody>
    </Card>
  );
}
