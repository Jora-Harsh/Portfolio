"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

/*
 * The one signature scroll moment: each project's main screenshot (1.png)
 * starts slightly small and tilted, then flattens and grows to its full width
 * as it travels into view. Progress is tied directly to scroll position, so
 * the visitor stays in control.
 *
 * Only transforms are animated. On phones a CSS rule drops the rotation layer,
 * leaving a scale-only effect. With reduced motion the gate in globals.css
 * keeps the image in its final, static state.
 */
export function ProjectShowcase({ children }: { children: ReactNode }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: targetRef,
    // 0 when the image's top touches the bottom of the viewport,
    // 1 when it has risen to 35% from the top of the viewport.
    offset: ["start end", "start 0.35"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 0]);

  return (
    <div ref={targetRef} className="project-showcase">
      <motion.div
        className="project-shot-scale"
        style={reduceMotion ? undefined : { scale }}
      >
        <motion.div
          className="project-shot-tilt"
          style={reduceMotion ? undefined : { rotate }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
