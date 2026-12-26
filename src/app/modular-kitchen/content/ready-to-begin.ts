import type { MediaImage } from '@/shared/types/media';

export type ReadyToBeginContent = {
  eyebrow: string;
  headline: string;
  description: string;
  ctaLabel: string;
  image: MediaImage;
};

export const readyToBeginContent: ReadyToBeginContent = {
  eyebrow: 'READY TO BEGIN',
  headline: "Let's Design Your Space",
  description:
    'Share your requirements & get custom plan, and take the next step toward your dream space.',
  ctaLabel: 'Book a consultation',
  image: {
    src: '/images/Individual/RDB/Ready-to-begin.png',
    alt: 'Warm modern modular kitchen with sage green cabinetry, wooden fluted island, and pendant lights',
  },
};
