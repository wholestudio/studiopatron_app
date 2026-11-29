import type { MediaImage } from "@/shared/types/media";

export type ClosingCtaContent = {
  headline: string;
  ctaLabel: string;
  image: MediaImage;
};

/** Full-bleed consultation band (Figma ~1728×620) using CTA.jpg. */
export const closingCtaContent: ClosingCtaContent = {
  headline: "Thoughtfully designed spaces for modern living.",
  ctaLabel: "BOOK A CONSULTATION",
  image: {
    src: "/images/CTA.jpg",
    alt: "Minimal lounge chair with green cushion beside a pedestal table and vase",
    width: 1728,
    height: 620,
  },
};
