"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

type LenisProviderProps = {
  children: ReactNode;
};

/**
 * Single app-wide Lenis instance for the App Router tree.
 * `respectReducedMotion` disables smoothing when the user prefers reduced motion.
 */
export function LenisProvider({ children }: LenisProviderProps) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        anchors: true,
        syncTouch: false,
        touchMultiplier: 1.5,
        wheelMultiplier: 1,
        respectReducedMotion: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
