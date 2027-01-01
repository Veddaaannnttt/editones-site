import { PointerEvent, useCallback } from 'react';

const MAX_SHIFT = 6;
const MAX_TILT = 1.4;

interface MagneticHandlers<T extends HTMLElement> {
  onPointerMove: (event: PointerEvent<T>) => void;
  onPointerLeave: (event: PointerEvent<T>) => void;
}

/**
 * Lightweight magnetic hover: pulls the tile toward the pointer with a tiny
 * 3D tilt. Values are written to CSS custom properties so the snappy
 * transition stays in CSS (<200ms). Touch and reduced-motion are ignored.
 */
export function useMagnetic<T extends HTMLElement>(): MagneticHandlers<T> {
  const onPointerMove = useCallback((event: PointerEvent<T>) => {
    if (event.pointerType === 'touch') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dx = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const dy = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    el.style.setProperty('--mag-x', `${(dx * MAX_SHIFT).toFixed(2)}px`);
    el.style.setProperty('--mag-y', `${(dy * MAX_SHIFT * 0.8).toFixed(2)}px`);
    el.style.setProperty('--mag-ry', `${(dx * MAX_TILT).toFixed(2)}deg`);
    el.style.setProperty('--mag-rx', `${(-dy * MAX_TILT).toFixed(2)}deg`);
  }, []);

  const onPointerLeave = useCallback((event: PointerEvent<T>) => {
    const el = event.currentTarget;
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
    el.style.setProperty('--mag-rx', '0deg');
    el.style.setProperty('--mag-ry', '0deg');
  }, []);

  return { onPointerMove, onPointerLeave };
}
