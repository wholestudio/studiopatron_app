import Link from 'next/link';

import { Card, CardBody } from '@/shared/components/ui/card';
import { routes } from '@/shared/constants/routes';
import type { DesignIdea } from '@/shared/types/content';

export function DesignIdeaCard({ idea }: { idea: DesignIdea }) {
  return (
    <Card>
      <div className="bg-linen aspect-[4/3]" aria-hidden="true" />
      <CardBody>
        <h3 className="font-display text-ink text-xl">
          <Link href={routes.designIdea(idea.slug)} className="hover:text-bronze">
            {idea.title}
          </Link>
        </h3>
        {idea.excerpt ? <p className="text-ink-muted text-sm">{idea.excerpt}</p> : null}
      </CardBody>
    </Card>
  );
}
