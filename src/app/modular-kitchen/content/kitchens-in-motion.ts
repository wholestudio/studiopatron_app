export type KitchenMotionSlide = {
  tag: string;
  title: string;
  description: string;
  poster: string;
  video: string;
};

export type KitchensInMotionContent = {
  eyebrow: string;
  title: string;
  titleItalic: string;
  subtitle: string;
  slides: readonly KitchenMotionSlide[];
};

export const kitchensInMotionContent: KitchensInMotionContent = {
  eyebrow: 'WATCH',
  title: 'Kitchens,',
  titleItalic: 'in motion',
  subtitle: 'Short walkthroughs of kitchens we have designed and built.',
  slides: [
    {
      tag: 'L-shaped',
      title: 'Warm beige L-shaped kitchen',
      description: 'A warm L-shaped layout with soft-close storage and an open breakfast counter.',
      poster: '/images/Individual/Hero/image-1.png',
      video: '/videos/Modular-Kitchen/vid-1.mp4',
    },
    {
      tag: 'Island',
      title: 'Navy and white island kitchen',
      description: 'A statement island with a stone top that doubles as prep space and dining.',
      poster: '/images/Individual/Hero/image-3.png',
      video: '/videos/Modular-Kitchen/center.mp4',
    },
    {
      tag: 'Walkthrough',
      title: 'Full kitchen tour',
      description: 'A complete walkthrough, from tall units to the last drawer organiser.',
      poster: '/images/Individual/Hero/image-2.png',
      video: '/videos/Modular-Kitchen/tour.mp4',
    },
    {
      tag: 'Storage',
      title: 'Smart cupboard storage',
      description: 'Pull-outs, corner carousels and tall pantry units that keep every shelf in reach.',
      poster: '/images/Individual/Hero/image-4.png',
      video: '/videos/Modular-Kitchen/cupboard.mp4',
    },
    {
      tag: 'Parallel',
      title: 'Sage green parallel kitchen',
      description: 'Two facing counters that keep cooking, washing and storage a single step apart.',
      poster: '/videos/img-1.jpg',
      video: '/videos/Modular-Kitchen/final.mp4',
    },
    {
      tag: 'U-shaped',
      title: 'Open U-shaped kitchen',
      description: 'Counter space on three sides for families who cook together.',
      poster: '/videos/img-2.jpg',
      video: '/videos/Modular-Kitchen/tour.mp4',
    },
    {
      tag: 'Peninsula',
      title: 'Compact peninsula kitchen',
      description: 'A peninsula counter that opens the kitchen to the living space without losing storage.',
      poster: '/videos/img-3.png',
      video: '/videos/Modular-Kitchen/vid-1.mp4',
    },
  ],
};
