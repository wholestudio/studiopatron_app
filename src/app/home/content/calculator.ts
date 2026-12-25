import type { CalculatorContent } from '@/shared/components/calculator/types';

export type { CalculatorContent, CalculatorOption } from '@/shared/components/calculator/types';

export const calculatorContent: CalculatorContent = {
  title: 'Calculator',
  estimateTitle: 'Estimate the cost of your interiors',
  categoryPrompt: 'What are we designing?',
  ctaLabel: 'Calculate Estimate',
  ctaHint: 'Takes about 60 seconds · No signup required',
  previewBrand: 'STUDIO PATRON',
  previewSheet: 'SHEET 01 — PLAN',
  options: [
    {
      id: 'full-home',
      label: 'Full Home',
      subtitle: '1 to 5+ BHK',
      thumb: '/images/Calculator/Full_Home.jpg',
      hero: '/images/Calculator/Full_Home.jpg',
      thumbAlt: 'Full home interior preview',
      heroAlt: 'Full home floor plan sheet',
    },
    {
      id: 'bedroom',
      label: 'Bedroom',
      subtitle: '4 Sizes',
      thumb: '/images/Calculator/Bedroom.jpg',
      hero: '/images/Calculator/Bedroom.jpg',
      thumbAlt: 'Bedroom interior preview',
      heroAlt: 'Bedroom plan sheet',
    },
    {
      id: 'kitchen',
      label: 'Kitchen',
      subtitle: '4 Layouts',
      thumb: '/images/Calculator/kitchen.jpg',
      hero: '/images/Calculator/kitchen.jpg',
      thumbAlt: 'Kitchen interior preview',
      heroAlt: 'Kitchen plan sheet',
    },
    {
      id: 'wardrobe',
      label: 'Wardrobe',
      subtitle: '4 widths',
      thumb: '/images/Calculator/Wardrobe.jpg',
      hero: '/images/Calculator/Wardrobe.jpg',
      thumbAlt: 'Wardrobe interior preview',
      heroAlt: 'Wardrobe plan sheet',
    },
  ],
};
