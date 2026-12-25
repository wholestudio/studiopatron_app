export type CalculatorOption = {
  id: string;
  label: string;
  subtitle: string;
  thumb: string;
  hero: string;
  thumbAlt: string;
  heroAlt: string;
};

export type CalculatorContent = {
  title: string;
  estimateTitle: string;
  categoryPrompt: string;
  ctaLabel: string;
  ctaHint: string;
  previewBrand: string;
  previewSheet: string;
  options: CalculatorOption[];
};
