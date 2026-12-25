'use client';

import { Squircle } from 'corner-smoothing';
import {
  useCallback,
  useState,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type ReactHTML,
} from 'react';

export type SmoothCornersProps = ComponentPropsWithoutRef<'div'> & {
  /** Intrinsic element name, or a component (e.g. `motion.label`) that forwards its ref. */
  as?: keyof ReactHTML | ComponentType<any>;
  /** Extra props forwarded to `as` (e.g. framer-motion props). */
  [prop: string]: unknown;
  /** Corner radius in px. Defaults to the element's computed `border-radius`. */
  cornerRadius?: number;
  /** 0 = plain `border-radius`, 1 = maximal (Figma-style) smoothing. */
  cornerSmoothing?: number;
  /**
   * Enables squircle border mode: the element's `background` becomes the border
   * colour and its `::before` background (e.g. `before:bg-surface`) the surface.
   */
  borderWidth?: number;
};

/**
 * Continuous (squircle) corners via `clip-path`. Keep usage minimal and avoid
 * wrapping `<video>`, animated `clip-path` children, or elements that rely on
 * `box-shadow` or outside focus outlines (which `clip-path` clips).
 */
export function SmoothCorners({
  as = 'div',
  cornerRadius: cornerRadiusProp,
  cornerSmoothing = 1,
  borderWidth,
  children,
  ...props
}: SmoothCornersProps) {
  const [measuredRadius, setMeasuredRadius] = useState(0);

  const measureRef = useCallback(
    (el: HTMLElement | null) => {
      if (!el || cornerRadiusProp !== undefined) return;
      const radius = Number.parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      setMeasuredRadius((prev) => (prev === radius ? prev : radius));
    },
    [cornerRadiusProp],
  );

  return (
    <Squircle
      ref={measureRef}
      as={as}
      cornerRadius={cornerRadiusProp ?? measuredRadius}
      cornerSmoothing={cornerSmoothing}
      borderWidth={borderWidth}
      {...props}
    >
      {children}
    </Squircle>
  );
}
