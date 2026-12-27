"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LuMaximize2, LuX } from "react-icons/lu";
import type { ResolvedScreenshot } from "@/lib/screenshots";

type FlipDelta = {
  x: number;
  y: number;
  scale: number;
};

type ExpandableScreenshotProps = {
  screenshot: ResolvedScreenshot;
  sizes: string;
  frameClassName: string;
  imageClassName: string;
  buttonRadiusClassName: string;
};

function computeTargetRect(
  naturalWidth: number,
  naturalHeight: number,
): { width: number; height: number; left: number; top: number } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isPhone = vw < 640;

  const horizontalPadding = isPhone ? 24 : vw < 1024 ? 48 : 80;
  // Reserve vertical space for the top close button and bottom caption.
  const topReserve = isPhone ? 68 : 76;
  const bottomReserve = isPhone ? 96 : 88;

  const maxW = Math.max(200, vw - horizontalPadding);
  const maxH = Math.max(150, vh - topReserve - bottomReserve);
  const aspect = naturalWidth / naturalHeight;

  let width = maxW;
  let height = width / aspect;

  if (height > maxH) {
    height = maxH;
    width = height * aspect;
  }

  const left = (vw - width) / 2;
  const top = topReserve + (maxH - height) / 2;

  return { width, height, left, top };
}

function measureDelta(
  triggerEl: HTMLElement | null,
  naturalWidth: number,
  naturalHeight: number,
): FlipDelta {
  if (!triggerEl) {
    return { x: 0, y: 0, scale: 0.92 };
  }

  const thumb = triggerEl.getBoundingClientRect();
  const target = computeTargetRect(naturalWidth, naturalHeight);

  const thumbCenterX = thumb.left + thumb.width / 2;
  const thumbCenterY = thumb.top + thumb.height / 2;
  const targetCenterX = target.left + target.width / 2;
  const targetCenterY = target.top + target.height / 2;

  return {
    x: thumbCenterX - targetCenterX,
    y: thumbCenterY - targetCenterY,
    scale: Math.max(0.1, thumb.width / target.width),
  };
}

export function ExpandableScreenshot({
  screenshot,
  sizes,
  frameClassName,
  imageClassName,
  buttonRadiusClassName,
}: ExpandableScreenshotProps) {
  const reduceMotion = useReducedMotion();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [flip, setFlip] = useState<FlipDelta>({ x: 0, y: 0, scale: 0.9 });
  const [targetSize, setTargetSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  const openLightbox = useCallback(() => {
    const nextTarget = computeTargetRect(screenshot.width, screenshot.height);
    setTargetSize({ width: nextTarget.width, height: nextTarget.height });
    setFlip(
      measureDelta(triggerRef.current, screenshot.width, screenshot.height),
    );
    setIsOpen(true);
  }, [screenshot.width, screenshot.height]);

  const closeLightbox = useCallback(() => {
    setFlip(
      measureDelta(triggerRef.current, screenshot.width, screenshot.height),
    );
    setIsOpen(false);
  }, [screenshot.width, screenshot.height]);

  // Keep target dimensions responsive if the window resizes while open.
  useEffect(() => {
    if (!isOpen) return;

    function handleResize() {
      const next = computeTargetRect(screenshot.width, screenshot.height);
      setTargetSize({ width: next.width, height: next.height });
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isOpen, screenshot.width, screenshot.height]);

  // Lock body scroll, handle Escape & focus trap, and return focus on close.
  useEffect(() => {
    if (!isOpen) return;

    const triggerEl = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    // Move focus to the close button once mounted.
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      triggerEl?.focus({ preventScroll: true });
    };
  }, [isOpen, closeLightbox]);

  function handleBackdropClick(event: ReactMouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) {
      closeLightbox();
    }
  }

  const transition = reduceMotion
    ? { duration: 0.16, ease: "easeOut" as const }
    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
      <div className={frameClassName}>
        <button
          ref={triggerRef}
          type="button"
          onClick={openLightbox}
          aria-label={`Enlarge screenshot: ${screenshot.alt}`}
          aria-haspopup="dialog"
          data-cursor="view"
          className={`group relative block w-full cursor-zoom-in ${buttonRadiusClassName} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
        >
          <Image
            src={screenshot.src}
            alt={screenshot.alt}
            width={screenshot.width}
            height={screenshot.height}
            sizes={sizes}
            className={imageClassName}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white opacity-90 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:opacity-75"
          >
            <LuMaximize2 size={16} strokeWidth={2} />
          </span>
        </button>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                key="lightbox-dialog"
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={screenshot.caption}
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion ? 0.16 : 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="fixed inset-0 z-50 flex flex-col items-center justify-center"
              >
                {/* Dark backdrop */}
                <motion.div
                  aria-hidden="true"
                  data-cursor="close"
                  onClick={closeLightbox}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={
                    reduceMotion
                      ? { duration: 0.14 }
                      : { duration: 0.24, ease: "easeOut" }
                  }
                  className="absolute inset-0 bg-black/88"
                />

                {/* Close button */}
                <motion.button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close enlarged screenshot"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={
                    reduceMotion ? { duration: 0.12 } : { duration: 0.2 }
                  }
                  className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-6 sm:top-5"
                >
                  <LuX size={20} strokeWidth={2} aria-hidden="true" />
                </motion.button>

                {/* Centered clickable layer that closes on backdrop click */}
                <div
                  data-cursor="close"
                  onClick={handleBackdropClick}
                  className="relative z-10 flex h-full w-full flex-col items-center justify-center px-3 pb-6 pt-[68px] sm:px-6 sm:pt-[76px] lg:px-10"
                >
                  <motion.div
                    data-cursor="default"
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0.9,
                            x: flip.x,
                            y: flip.y,
                            scale: flip.scale,
                          }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, x: 0, y: 0, scale: 1 }
                    }
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : {
                            opacity: 0,
                            x: flip.x,
                            y: flip.y,
                            scale: flip.scale,
                          }
                    }
                    transition={transition}
                    style={{
                      width: targetSize ? `${targetSize.width}px` : "100%",
                      touchAction: "pinch-zoom pan-x pan-y",
                    }}
                    className="max-w-full origin-center"
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={screenshot.width}
                      height={screenshot.height}
                      unoptimized
                      className="block h-auto w-full rounded-xl bg-black ring-1 ring-white/15 sm:rounded-2xl"
                      style={{ touchAction: "pinch-zoom pan-x pan-y" }}
                    />
                  </motion.div>

                  {screenshot.caption && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0.12 }
                          : { duration: 0.2, delay: 0.08 }
                      }
                      className="mt-4 max-w-[60ch] text-center text-base leading-snug text-white/90"
                    >
                      {screenshot.caption}
                    </motion.p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
