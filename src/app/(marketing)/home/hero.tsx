import Image from "next/image";
import Link from "next/link";

import { Section } from "@/shared/components/layout";
import { routes } from "@/shared/constants/routes";
import type { MediaImage } from "@/shared/types/media";

type HeroProps = {
  title?: string;
  description?: string;
  image?: MediaImage;
};

const defaultTitle = "Not Just Interiors. A Complete Home Transformation";
const defaultDescription =
  "From design and material selection to execution, installation and final detailing, we take care of the entire journey—and keep you informed along the way.";

const defaultImage: MediaImage = {
  src: "/images/hero/hero.png",
  alt: "",
};

export function Hero({
  title = defaultTitle,
  description = defaultDescription,
  image = defaultImage,
}: HeroProps) {
  return (
    <Section className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden bg-surface-inverse px-[var(--space-4)] py-[var(--space-8)] tablet:min-h-[800px] tablet:px-[var(--space-6)] desktop:min-h-[1021px] desktop:py-[var(--space-12)]">
      <Image src={image.src} alt={image.alt} fill priority className="object-cover" />
      <div className="relative z-10 flex w-full max-w-[1015px] flex-col items-center gap-[var(--space-5)] text-center desktop:gap-[var(--space-6)]">
        <h1 className="w-full font-display text-[32px] font-medium leading-[1.01] tracking-[-0.015em] text-text-inverse tablet:text-[40px] desktop:text-[78px]">
          {title}
        </h1>
        <p className="w-full max-w-[751px] font-sans text-[16px] font-normal leading-[1.5] tracking-normal text-text-inverse tablet:text-[20px]">
          {description}
        </p>
        <Link href={routes.contact} className="sp-button sp-button--primary sp-button--md">
          Book a consultation
        </Link>
      </div>
    </Section>
  );
}
