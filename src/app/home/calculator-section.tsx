'use client';

import { calculatorContent, type CalculatorContent } from './content/calculator';
import { EstimatorSection } from '@/shared/components/calculator/estimator-section';

type CalculatorSectionProps = {
  content?: CalculatorContent;
};

/** Homepage calculator — editorial estimator sheet. */
export function CalculatorSection({ content = calculatorContent }: CalculatorSectionProps) {
  return <EstimatorSection content={content} />;
}
