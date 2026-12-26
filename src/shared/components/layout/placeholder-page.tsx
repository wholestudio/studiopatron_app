import { Container, Panel, Section } from '@/shared/components/layout';

type PlaceholderPageProps = {
  title: string;
  headingId: string;
};

export function PlaceholderPage({ title, headingId }: PlaceholderPageProps) {
  return (
    <Section aria-labelledby={headingId}>
      <Container>
        <Panel>
          <div className="flex min-h-[50vh] w-full flex-col items-center justify-center gap-[var(--space-4)] text-center">
            <h1
              id={headingId}
              className="font-display text-text-primary text-[length:var(--type-heading-1-size)] leading-[var(--type-heading-1-line-height)] font-[var(--font-weight-regular)]"
            >
              {title}
            </h1>
            <p className="font-sans text-text-secondary max-w-[40rem] text-[length:var(--type-body-size)] leading-[var(--type-body-line-height)] font-[var(--font-weight-light)]">
              Static placeholder — sections will be built here one by one.
            </p>
          </div>
        </Panel>
      </Container>
    </Section>
  );
}
