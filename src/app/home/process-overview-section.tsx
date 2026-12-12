import { processOverviewContent } from './content/process-overview';
import { Container, Panel, Section } from '@/shared/components/layout';

type ProcessOverviewSectionProps = {
  content?: typeof processOverviewContent;
};

export function ProcessOverviewSection({
  content = processOverviewContent,
}: ProcessOverviewSectionProps) {
  return (
    <Section aria-labelledby="process-overview-heading" className="bg-surface-alt">
      <Container>
        <Panel>
          <h2 id="process-overview-heading" className="sr-only">
            {content.heading}
          </h2>
          <ol className="tablet:grid-cols-2 desktop:grid-cols-5 desktop:gap-[var(--space-4)] m-0 grid w-full list-none grid-cols-1 gap-[var(--space-6)] p-0">
            {content.steps.map((step) => (
              <li
                key={step.id}
                className="flex flex-col items-center gap-[var(--space-2)] text-center"
              >
                <span className="font-display text-text-secondary text-[length:var(--type-numeral-size)] leading-none font-[var(--font-weight-regular)]">
                  {step.index}
                </span>
                <h3 className="font-display text-text-primary text-[length:var(--type-heading-4-size)] leading-[var(--type-heading-4-line-height)] font-[var(--font-weight-regular)]">
                  {step.title}
                </h3>
                <p className="text-text-secondary max-w-[220px] font-sans text-[length:var(--type-body-s-size)] leading-[var(--type-body-s-line-height)] font-[var(--font-weight-regular)]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Panel>
      </Container>
    </Section>
  );
}
