import type { MediaImage } from '@/shared/types/media';

export type InspirationSlide = {
  id: string;
  roomLabel: string;
  title: string;
  subtitle: string;
  image: MediaImage;
  focal?: string;
};

export type HomeInteriorsShowcaseContent = {
  title: string;
  eyebrow: string;
  ariaLabel: string;
  initialIndex?: number;
  slides: InspirationSlide[];
};

export const homeInteriorsShowcaseContent: HomeInteriorsShowcaseContent = {
  title: 'Inspiration For Home Interior Designs.',
  eyebrow: 'RECENT PROJECTS',
  ariaLabel: 'Inspiration for home interior designs — recent projects gallery',
  initialIndex: 1,
  slides: [
    {
      id: 'kitchen',
      roomLabel: 'Kitchen',
      title: 'Kitchen',
      subtitle: 'Crafted For Daily Rituals',
      image: {
        src: '/images/inspiration/kitchen.png',
        alt: 'Modern kitchen with dark cabinetry, marble backsplash, and warm under-cabinet lighting',
        width: 732,
        height: 900,
      },
    },
    {
      id: 'bedroom',
      roomLabel: 'Bedroom',
      title: 'Living Room',
      subtitle: 'The Place Where You Belong',
      image: {
        src: '/images/inspiration/bedroom.png',
        alt: 'Neutral bedroom with upholstered bed, fluted wall panelling, and pendant lights',
        width: 732,
        height: 900,
      },
    },
    {
      id: 'living-room',
      roomLabel: 'Living Room',
      title: 'Living Room',
      subtitle: 'Quiet Evenings, Soft Light',
      focal: '50% 58%',
      image: {
        src: '/images/inspiration/living-room-sectional-sofa.png',
        alt: 'Modern living room with a black sectional sofa, pendant lights, and white wall panelling',
        width: 732,
        height: 900,
      },
    },
    {
      id: 'kitchen-island',
      roomLabel: 'Kitchen',
      title: 'Kitchen',
      subtitle: 'Warm Light, Clean Lines',
      image: {
        src: '/images/inspiration/kitchen-island.png',
        alt: 'Glossy black kitchen with marble island, glass pendants, and under-cabinet lighting',
        width: 732,
        height: 900,
      },
    },
    {
      id: 'bedroom-suite',
      roomLabel: 'Bedroom',
      title: 'Bedroom',
      subtitle: 'Soft Tones, Quiet Mornings',
      image: {
        src: '/images/inspiration/bedroom-suite.png',
        alt: 'Cream bedroom with herringbone flooring, glass wardrobe, and wood-slat accent wall',
        width: 732,
        height: 900,
      },
    },
  ],
};
