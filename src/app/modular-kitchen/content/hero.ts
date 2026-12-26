import type { MediaImage } from '@/shared/types/media';

export type ModularKitchenHeroContent = {
  titleLines: readonly [string, string];
  descriptionLines: readonly [string, string];
  featured: MediaImage;
  sideImages: readonly [MediaImage, MediaImage, MediaImage, MediaImage];
};

export const modularKitchenHeroContent: ModularKitchenHeroContent = {
  titleLines: ['A Kitchen Designed', 'Around the Way You Live.'],
  descriptionLines: [
    'Beautifully crafted modular kitchens that bring together smart storage, thoughtful layouts and timeless aesthetics.',
    'Every detail is designed to make your everyday cooking experience more comfortable and organised.',
  ],
  featured: {
    src: '/images/Individual/Hero/woman-making-food.gif',
    alt: 'Woman preparing fresh vegetables on a marble island in a bright modular kitchen',
    width: 480,
    height: 270,
  },
  sideImages: [
    {
      src: '/images/Individual/Hero/image-1.png',
      alt: 'Dark modular kitchen with wood ceiling panel and warm under-cabinet lighting',
      width: 736,
      height: 736,
    },
    {
      src: '/images/Individual/Hero/image-2.png',
      alt: 'Modular kitchen island with bar stools and pendant lights',
      width: 1024,
      height: 1536,
    },
    {
      src: '/images/Individual/Hero/image-3.png',
      alt: 'Kitchen island with black chimney hood and grey cabinetry',
      width: 1024,
      height: 1024,
    },
    {
      src: '/images/Individual/Hero/image-4.png',
      alt: 'Marble waterfall island with pendant lights and warm accent lighting',
      width: 896,
      height: 1200,
    },
  ],
};
