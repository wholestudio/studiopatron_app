"use client";

import { useEffect, useRef } from "react";
import {
  ClampToEdgeWrapping,
  LinearFilter,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from "three";

import type { InteractiveGridItemData } from "./interactive-grid-item";
import type { GridPlacement } from "./layout";

export type CardViewState = {
  viewWidth: number;
};

type SharedThreeGridProps = {
  items: InteractiveGridItemData[];
  placements: GridPlacement[];
  viewsRef: React.MutableRefObject<CardViewState[]>;
  expandedSpan: number;
  gridRef: React.RefObject<HTMLElement | null>;
};

/**
 * One WebGLRenderer for the whole gallery. Each card is a textured plane;
 * orthographic view width (driven by GSAP via `viewsRef`) extends the crop
 * without zooming the texture.
 */
export function SharedThreeGrid({
  items,
  placements,
  viewsRef,
  expandedSpan,
  gridRef,
}: SharedThreeGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvasEl = canvasRef.current;
    const gridEl = gridRef.current;
    if (!canvasEl || !gridEl) return;

    const renderer = new WebGLRenderer({
      canvas: canvasEl,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.autoClear = false;

    const loader = new TextureLoader();
    const cards = items.map((item, index) => {
      const scene = new Scene();
      const camera = new OrthographicCamera(0, 1, 0.5, -0.5, 0.1, 10);
      camera.position.z = 1;

      const geometry = new PlaneGeometry(expandedSpan, 1);
      const material = new MeshBasicMaterial({ transparent: true });
      const mesh = new Mesh(geometry, material);
      // Plane spans [0, expandedSpan] so home crop is [expandShift, expandShift + 1].
      mesh.position.x = expandedSpan / 2;
      scene.add(mesh);

      loader.load(item.src, (texture) => {
        texture.colorSpace = SRGBColorSpace;
        texture.minFilter = LinearFilter;
        texture.magFilter = LinearFilter;
        texture.wrapS = ClampToEdgeWrapping;
        texture.wrapT = ClampToEdgeWrapping;
        texture.needsUpdate = true;
        material.map = texture;
        material.needsUpdate = true;
      });

      return {
        scene,
        camera,
        geometry,
        material,
        placement: placements[index]!,
      };
    });

    let frame = 0;
    let disposed = false;

    const grid: HTMLElement = gridEl;
    const canvas: HTMLCanvasElement = canvasEl;

    function syncCanvasSize() {
      const rect = grid.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      renderer.setSize(width, height, false);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }

    function render() {
      if (disposed) return;
      syncCanvasSize();
      const gridRect = grid.getBoundingClientRect();
      renderer.setScissorTest(true);
      renderer.clear();

      const itemNodes = grid.querySelectorAll<HTMLElement>("[data-ig-card]");

      itemNodes.forEach((node, index) => {
        const card = cards[index];
        if (!card) return;

        const rect = node.getBoundingClientRect();
        const x = rect.left - gridRect.left;
        const y = gridRect.bottom - rect.bottom;
        const w = rect.width;
        const h = rect.height;
        if (w < 1 || h < 1) return;

        const view = viewsRef.current[index]?.viewWidth ?? 1;
        const shift = card.placement.expandShift;
        const left =
          expandedSpan > 1
            ? (shift * (expandedSpan - view)) / (expandedSpan - 1)
            : 0;

        card.camera.left = left;
        card.camera.right = left + view;
        card.camera.top = 0.5;
        card.camera.bottom = -0.5;
        card.camera.updateProjectionMatrix();

        renderer.setViewport(x, y, w, h);
        renderer.setScissor(x, y, w, h);
        renderer.render(card.scene, card.camera);
      });

      frame = requestAnimationFrame(render);
    }

    syncCanvasSize();
    render();

    const ro = new ResizeObserver(() => syncCanvasSize());
    ro.observe(grid);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
      cards.forEach((card) => {
        card.geometry.dispose();
        card.material.map?.dispose();
        card.material.dispose();
      });
      renderer.dispose();
    };
  }, [items, placements, viewsRef, expandedSpan, gridRef]);

  return (
    <canvas ref={canvasRef} className="sp-interactive-grid__canvas" aria-hidden />
  );
}
