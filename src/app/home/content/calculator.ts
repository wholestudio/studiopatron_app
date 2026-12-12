export type CalculatorCategory = {
  id: string;
  label: string;
  description?: string;
  imageSrc: string;
  imageAlt: string;
};

export type CalculatorContent = {
  title: string;
  subtitle: string;
  estimateTitle: string;
  categoryPrompt: string;
  ctaLabel: string;
  previewBrand: string;
  previewSheet: string;
  previewTitle: string;
  previewCaptionLead: string;
  previewCaptionEmphasis: string;
  previewImageSrc: string;
  previewImageAlt: string;
  categories: CalculatorCategory[];
};

export const calculatorContent: CalculatorContent = {
  title: 'Calculator',
  subtitle: 'Select Your Category',
  estimateTitle: 'Estimate the cost of your interiors',
  categoryPrompt: 'What are we designing?',
  ctaLabel: 'Calculate Estimate',
  previewBrand: 'STUDIO PATRON',
  previewSheet: 'SHEET 01 - PLAN',
  previewTitle: '2 BHK',
  previewCaptionLead: 'Estimate the cost of your ',
  previewCaptionEmphasis: 'interiors',
  previewImageSrc: '/images/Calculator/2BHK.jpg',
  previewImageAlt: '2 BHK floor plan',
  categories: [
    {
      id: 'full-home',
      label: 'Full Home',
      description: '1 to 5+ BHK',
      imageSrc: '/images/Calculator/Full_Home.jpg',
      imageAlt: '',
    },
    {
      id: 'bedroom',
      label: 'Bedroom',
      description: '4 Sizes',
      imageSrc: '/images/Calculator/Bedroom.jpg',
      imageAlt: '',
    },
    {
      id: 'kitchen',
      label: 'Kitchen',
      description: '4 Layouts',
      imageSrc: '/images/Calculator/kitchen.jpg',
      imageAlt: '',
    },
    {
      id: 'wardrobe',
      label: 'Wardrobe',
      description: '4 widths',
      imageSrc: '/images/Calculator/Wardrobe.jpg',
      imageAlt: '',
    },
  ],
};
