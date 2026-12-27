"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

export interface TimelineEntry {
  kind: "Experience" | "Education";
  period: string;
  title: string;
  subtitle: string;
  points?: readonly string[];
}

export function Timeline({ items }: { items: TimelineEntry[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.55"],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="relative pl-8 sm:pl-10">
      {/* Quiet full-height rail */}
      <span
        aria-hidden="true"
        className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-line-soft sm:left-[9px]"
      />

      {/* Scroll-drawn accent-blue line (transform only) */}
      <motion.span
        aria-hidden="true"
        className="timeline-progress-line absolute bottom-2 left-[7px] top-2 w-[2px] origin-top rounded-full bg-accent sm:left-[9px]"
        style={reduceMotion ? undefined : { scaleY }}
      />

      <ol className="space-y-10 md:space-y-12">
        {items.map((item) => (
          <TimelineRow key={`${item.kind}-${item.title}-${item.subtitle}`} item={item} />
        ))}
      </ol>
    </div>
  );
}

function TimelineRow({ item }: { item: TimelineEntry }): ReactNode {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[29px] top-[0.42rem] h-3 w-3 rounded-full bg-accent ring-4 ring-surface sm:-left-[35px]"
      />

      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="text-small tabular-nums text-muted">{item.period}</p>
        <span aria-hidden="true" className="text-small text-line">
          ·
        </span>
        <p className="text-small font-medium text-accent">{item.kind}</p>
      </div>

      <h4 className="mt-1.5 text-title font-semibold text-foreground">
        {item.title}
      </h4>
      <p className="mt-1 text-body text-muted">{item.subtitle}</p>

      {item.points && item.points.length > 0 && (
        <ul className="mt-4 max-w-[60ch] space-y-2 text-body text-foreground">
          {item.points.map((point) => (
            <li key={point} className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.62em] h-1.5 w-1.5 shrink-0 rounded-full bg-muted"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
