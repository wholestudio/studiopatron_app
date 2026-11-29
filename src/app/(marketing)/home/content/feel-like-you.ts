import type { MediaImage } from "@/shared/types/media";

export type FeelLikeYouContent = {
  lineOne: string;
  lineTwo: string;
  ctaLabel: string;
  image: MediaImage;
};

export const feelLikeYouContent: FeelLikeYouContent = {
  lineOne: "INTERIORS THAT",
  lineTwo: "Feel Like You",
  ctaLabel: "BOOK A CONSULTATION",
  image: {
    src: "/images/FLY.png",
    alt: "Modern living room with charcoal sofa, purple accent chair, and glass tables",
    width: 1441,
    height: 839,
  },
};
