"use client";

import { useEffect, useRef } from "react";

type CursorState =
  | "default"
  | "interactive"
  | "view"
  | "close"
  | "text"
  | "hidden";

const RING_LERP = 0.18;
const SNAP_EPSILON = 0.15;

function getCursorState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return "default";

  // Keep the native cursor over selectable text fields.
  if (
    target.closest(
      'input, textarea, select, [contenteditable=""], [contenteditable="true"]',
    )
  ) {
    return "text";
  }

  // Explicit screenshot / lightbox markers.
  if (target.closest('[data-cursor="view"]')) {
    return "view";
  }

  // Check interactive controls before the backdrop so the close button shows
  // the grown ring rather than the backdrop "Close" label.
  if (target.closest('a, button, [role="button"], summary')) {
    return "interactive";
  }

  if (target.closest('[data-cursor="default"]')) {
    return "default";
  }

  if (target.closest('[data-cursor="close"]')) {
    return "close";
  }

  return "default";
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let enabled = false;
    let activated = false;
    let rafId: number | null = null;
    let currentState: CursorState = "hidden";

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    function setState(next: CursorState) {
      if (next === currentState) return;
      currentState = next;
      dot!.dataset.state = next;
      ring!.dataset.state = next;

      if (next === "view") {
        label!.textContent = "View";
      } else if (next === "close") {
        label!.textContent = "Close";
      } else {
        label!.textContent = "";
      }
    }

    function updateTransforms() {
      dot!.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      ring!.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    }

    function tick() {
      const dx = mouseX - ringX;
      const dy = mouseY - ringY;

      if (Math.abs(dx) < SNAP_EPSILON && Math.abs(dy) < SNAP_EPSILON) {
        ringX = mouseX;
        ringY = mouseY;
        updateTransforms();
        rafId = null;
        return;
      }

      ringX += dx * RING_LERP;
      ringY += dy * RING_LERP;
      updateTransforms();
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function handleMouseMove(event: MouseEvent) {
      if (!enabled) return;

      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!activated) {
        activated = true;
        ringX = mouseX;
        ringY = mouseY;
        document.documentElement.classList.add("has-custom-cursor");
      }

      setState(getCursorState(event.target));
      dot!.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      startLoop();
    }

    function handleMouseOver(event: MouseEvent) {
      if (!enabled || !activated) return;
      setState(getCursorState(event.target));
    }

    function handleMouseLeave() {
      if (!enabled) return;
      setState("hidden");
    }

    function handlePointerDown(event: PointerEvent) {
      if (event.pointerType === "touch") {
        disable();
      }
    }

    function enable() {
      if (enabled) return;
      enabled = true;
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseover", handleMouseOver, { passive: true });
      document.documentElement.addEventListener("mouseleave", handleMouseLeave);
      window.addEventListener("blur", handleMouseLeave);
      window.addEventListener("pointerdown", handlePointerDown, {
        passive: true,
      });
    }

    function disable() {
      if (!enabled && !activated) return;
      enabled = false;
      activated = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      document.documentElement.classList.remove("has-custom-cursor");
      setState("hidden");
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );
      window.removeEventListener("blur", handleMouseLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
    }

    function sync() {
      if (pointerQuery.matches && !motionQuery.matches) {
        enable();
      } else {
        disable();
      }
    }

    sync();
    pointerQuery.addEventListener("change", sync);
    motionQuery.addEventListener("change", sync);

    return () => {
      pointerQuery.removeEventListener("change", sync);
      motionQuery.removeEventListener("change", sync);
      disable();
    };
  }, []);

  return (
    <div aria-hidden="true" className="custom-cursor-layer">
      <div ref={ringRef} data-state="hidden" className="custom-cursor-ring">
        <span ref={labelRef} className="custom-cursor-label" />
      </div>
      <div ref={dotRef} data-state="hidden" className="custom-cursor-dot" />
    </div>
  );
}
