'use client';

import { useCallback, useMemo, useState } from 'react';

import type { CalculatorOption } from '@/shared/components/calculator/types';
import { routes } from '@/shared/constants/routes';

export type UseEstimatorArgs = {
  options: readonly CalculatorOption[];
  /** When true, start with no selection (CTA disabled). Default: first option. */
  requireExplicitSelection?: boolean;
};

export function useEstimator({
  options,
  requireExplicitSelection = false,
}: UseEstimatorArgs) {
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    requireExplicitSelection ? null : (options[0]?.id ?? null),
  );

  const selected = useMemo(
    () => options.find((option) => option.id === selectedId) ?? null,
    [options, selectedId],
  );

  const select = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const estimateHref = useMemo(() => {
    if (!selectedId) return routes.calculator;
    return `${routes.calculator}?category=${encodeURIComponent(selectedId)}`;
  }, [selectedId]);

  const canSubmit = selectedId !== null;

  return {
    selectedId,
    selected,
    select,
    estimateHref,
    canSubmit,
  };
}

export type EstimatorState = ReturnType<typeof useEstimator>;
