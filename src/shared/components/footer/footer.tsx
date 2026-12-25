import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { footerContent, type FooterSeoBlock } from '@/shared/content/footer';
import { Container, Panel, Section } from '@/shared/components/layout';
import { routes } from '@/shared/constants/routes';

import '@/shared/styles/footer.css';

function linkifyParagraph(text: string, links: FooterSeoBlock['links']): ReactNode {
  if (!links?.length) return text;

  const patterns = links.map((link) => link.label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const regex = new RegExp(`(${patterns})`, 'gi');
  const parts = text.split(regex);

  return parts.map((part, index) => {
    const match = links.find((link) => link.label.toLowerCase() === part.toLowerCase());
    if (!match) return <span key={`${part}-${index}`}>{part}</span>;
    return (
      <Link
        key={`${match.href}-${index}`}
        href={match.href}
        className="focus-visible:outline-focus-ring underline underline-offset-2 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {part}
      </Link>
    );
  });
}

export function Footer() {
  const content = footerContent;

  return (
    <footer className="bg-black text-text-inverse mt-auto">
      <div
        className="sp-footer-band relative w-full overflow-hidden bg-black"
        style={{ minHeight: 'var(--marketing-footer-height)' }}
      >
        <Image
          src={content.background.src}
          alt={content.background.alt || 'Footer background'}
          fill
          className="object-cover object-center"
          sizes="100vw"
          loading="lazy"
          priority={false}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-transparent"
          aria-hidden
        />

        <Section className="sp-footer-band__section relative z-10">
          <Container>
            <Panel
              className="flex w-full flex-col"
              style={{
                paddingTop: 'var(--marketing-footer-pad-top)',
                paddingBottom: 'var(--space-10)',
              }}
            >
              <div className="desktop:flex-row desktop:items-start desktop:justify-between desktop:gap-[var(--marketing-footer-column-gap)] flex flex-col gap-[var(--space-10)]">
                <div className="desktop:w-[var(--marketing-footer-logo-width)] flex w-full shrink-0 flex-col items-center gap-[var(--space-5)]">
                  <Link
                    href={routes.home}
                    aria-label="Studio Patron home"
                    className="focus-visible:outline-focus-ring inline-flex justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <Image
                      src={content.logo.src}
                      alt={content.logo.alt}
                      width={content.logo.width}
                      height={content.logo.height}
                      className="h-auto w-[min(100%,var(--marketing-footer-logo-width))] brightness-0 invert"
                    />
                  </Link>

                  <ul className="m-0 flex w-full list-none items-center justify-center gap-[var(--space-4)] p-0">
                    {content.social.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.label}
                          className="text-text-inverse focus-visible:outline-focus-ring inline-flex transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                          <Image
                            src={item.icon}
                            alt=""
                            width={24}
                            height={24}
                            className="size-6 object-contain"
                            aria-hidden
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <nav
                  aria-label="Footer"
                  className="tablet:grid-cols-4 grid w-full grid-cols-2 gap-x-[var(--space-8)] gap-y-[var(--space-8)]"
                  style={{ maxWidth: 'var(--marketing-footer-columns-width)' }}
                >
                  {content.columns.map((column) => (
                    <div key={column.title} className="flex flex-col gap-[var(--space-4)]">
                      <p className="text-text-inverse m-0 font-sans text-[length:var(--type-body-size)] font-[var(--font-weight-regular)]">
                        {column.title}
                      </p>
                      <ul className="m-0 flex list-none flex-col gap-[var(--space-4)] p-0">
                        {column.links.map((link) => (
                          <li key={`${column.title}-${link.label}`}>
                            <Link
                              href={link.href}
                              className="text-text-inverse focus-visible:outline-focus-ring font-sans text-[length:var(--type-body-s-size)] font-[var(--font-weight-regular)] transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </nav>
              </div>

              <p
                className="text-text-inverse m-0 text-center font-sans font-[var(--font-weight-regular)]"
                style={{
                  marginTop: 'var(--marketing-footer-copyright-gap)',
                  fontSize: 'var(--marketing-footer-copyright-size)',
                  lineHeight: 1.5,
                }}
              >
                {content.copyright}
              </p>
            </Panel>
          </Container>
        </Section>
      </div>

      <Section className="sp-footer-seo border-t border-white/10 bg-black">
        <Container>
          <Panel
            className="flex w-full flex-col"
            style={{ gap: 'calc(var(--layout-gap-y) / 2)' }}
          >
            {content.seo.flatMap((block) =>
              block.paragraphs.map((paragraph, index) => (
                <p
                  key={`${block.heading ?? 'seo'}-${index}-${paragraph.slice(0, 24)}`}
                  className="text-text-inverse m-0 w-full font-sans font-[var(--font-weight-regular)]"
                  style={{
                    fontSize: 'var(--marketing-seo-body-size)',
                    lineHeight: 'var(--marketing-seo-body-line)',
                  }}
                >
                  {linkifyParagraph(paragraph, block.links)}
                </p>
              )),
            )}
          </Panel>
        </Container>
      </Section>
    </footer>
  );
}
