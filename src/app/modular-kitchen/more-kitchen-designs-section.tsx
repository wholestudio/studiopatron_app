import { moreKitchenDesignsContent } from './content/more-kitchen-designs';
import { KitchenDesignCard } from './kitchen-design-card';
import { Container, Grid, Panel, Section } from '@/shared/components/layout';

import '@/shared/styles/kitchen-designs-section.css';

type MoreKitchenDesignsSectionProps = {
  content?: typeof moreKitchenDesignsContent;
};

export function MoreKitchenDesignsSection({
  content = moreKitchenDesignsContent,
}: MoreKitchenDesignsSectionProps) {
  return (
    <Section
      id="more-kitchen-designs"
      aria-label="More kitchen designs"
      className="sp-kitchen-designs"
    >
      <Container>
        <Panel>
          <Grid columns={3} className="sp-kitchen-designs__grid">
            {content.items.map((item) => (
              <KitchenDesignCard key={item.id} item={item} />
            ))}
          </Grid>
        </Panel>
      </Container>
    </Section>
  );
}
