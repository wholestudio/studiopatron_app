import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { footerContent, type FooterSeoBlock } from "@/shared/content/footer";
import { routes } from "@/shared/constants/routes";

function SocialIcon({ id }: { id: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    "aria-hidden": true as const,
  };

  if (id === "facebook") {
    return (
      <svg {...common}>
        <path d="M14 8h2V5h-2c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.2l.8-3H13V9c0-.6.4-1 1-1Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg {...common}>
        <path d="M6.5 9.5H4V20h2.5V9.5ZM5.25 4a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM20 20h-2.5v-5.6c0-1.8-.6-3-2.2-3-1.2 0-1.9.8-2.2 1.6-.1.3-.1.7-.1 1.1V20H10.5s.05-9.3 0-10.5H13v1.5c.3-.6 1.7-1.8 3.9-1.8 2.8 0 4.1 1.8 4.1 5.4V20Z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function linkifyParagraph(text: string, links: FooterSeoBlock["links"]): ReactNode {
  if (!links?.length) return text;

  const patterns = links
    .map((link) => link.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");
  const regex = new RegExp(`(${patterns})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) => {
    const match = links.find((link) => link.label.toLowerCase() === part.toLowerCase());
    if (!match) return <span key={`${part}-${index}`}>{part}</span>;
    return (
      <Link
        key={`${match.href}-${index}`}
        href={match.href}
        className="underline underline-offset-2 hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        {part}
      </Link>
    );
  });
}

export function Footer() {
  const content = footerContent;

  return (
    <footer className="mt-auto bg-surface-inverse text-text-inverse">
      <div
        className="relative w-full overflow-hidden bg-black"
        style={{ minHeight: "var(--marketing-footer-height)" }}
      >
        <Image
          src={content.background.src}
          alt={content.background.alt || "Footer background"}
          fill
          className="object-cover object-center"
          sizes="100vw"
          loading="lazy"
          priority={false}
        />
        {/* Soft top scrim only — keeps links readable while footer-1.png stays visible */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-transparent"
          aria-hidden
        />

        <div
          className="relative z-10 mx-auto flex w-full max-w-[1728px] flex-col px-[var(--layout-gap-x)]"
          style={{
            paddingTop: "var(--marketing-footer-pad-top)",
            paddingBottom: "var(--space-10)",
          }}
        >
          <div className="flex flex-col gap-[var(--space-10)] desktop:flex-row desktop:items-start desktop:justify-between desktop:gap-[var(--marketing-footer-column-gap)]">
            <div className="flex shrink-0 flex-col gap-[var(--space-5)]">
              <Link
                href={routes.home}
                aria-label="Studio Patron home"
                className="inline-flex flex-col gap-[var(--space-2)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                <Image
                  src={content.logo.src}
                  alt={content.logo.alt}
                  width={content.logo.width}
                  height={content.logo.height}
                  className="h-auto w-[min(100%,var(--marketing-footer-logo-width))] brightness-0 invert"
                />
                <span className="font-sans text-[length:var(--type-caption-size)] font-[var(--font-weight-regular)] uppercase tracking-[0.18em] text-text-inverse">
                  {content.tagline}
                </span>
              </Link>

              <ul className="m-0 flex list-none items-center gap-[var(--space-4)] p-0">
                {content.social.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="inline-flex text-text-inverse transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                    >
                      <SocialIcon id={item.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <nav
              aria-label="Footer"
              className="grid w-full grid-cols-2 gap-x-[var(--space-8)] gap-y-[var(--space-8)] tablet:grid-cols-4"
              style={{ maxWidth: "var(--marketing-footer-columns-width)" }}
            >
              {content.columns.map((column) => (
                <div
                  key={column.title}
                  className="flex flex-col gap-[var(--space-4)]"
                  style={{ gap: "var(--space-4)" }}
                >
                  <p className="m-0 font-sans text-[length:var(--type-body-size)] font-[var(--font-weight-medium)] text-text-inverse">
                    {column.title}
                  </p>
                  <ul className="m-0 flex list-none flex-col gap-[var(--space-4)] p-0">
                    {column.links.map((link) => (
                      <li key={`${column.title}-${link.label}`}>
                        <Link
                          href={link.href}
                          className="font-sans text-[length:var(--type-body-s-size)] font-[var(--font-weight-regular)] text-text-inverse transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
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
            className="m-0 text-center font-sans font-[var(--font-weight-regular)] text-text-inverse"
            style={{
              marginTop: "var(--marketing-footer-copyright-gap)",
              fontSize: "var(--marketing-footer-copyright-size)",
              lineHeight: 1.5,
            }}
          >
            {content.copyright}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 bg-black">
        <div
          className="mx-auto flex w-full flex-col px-[var(--layout-gap-x)] py-[var(--space-10)]"
          style={{
            maxWidth: "var(--marketing-seo-width)",
            gap: "var(--marketing-seo-gap)",
          }}
        >
          {content.seo.map((block) => (
            <section key={block.heading} className="flex flex-col gap-[var(--space-4)]">
              <h2 className="m-0 font-sans text-[length:var(--type-heading-4-size)] font-[var(--font-weight-medium)] leading-[var(--type-heading-4-line-height)] text-text-inverse">
                {block.heading}
              </h2>
              {block.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 40)}
                  className="m-0 font-sans font-[var(--font-weight-regular)] text-text-inverse"
                  style={{
                    fontSize: "var(--marketing-seo-body-size)",
                    lineHeight: "var(--marketing-seo-body-line)",
                  }}
                >
                  {linkifyParagraph(paragraph, block.links)}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </footer>
  );
}
