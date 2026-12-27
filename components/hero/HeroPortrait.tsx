"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type PointerEvent } from "react";
import type { IconType } from "react-icons";
import {
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import { profile } from "@/content/profile";

type TechName = (typeof profile.hero.tech)[number];

/*
 * Badge positions and motion offsets live with the presentation in
 * app/globals.css. The order in profile.hero.tech also sets the stagger.
 */
const techMeta: Record<TechName, { Icon: IconType; className: string }> = {
  React: { Icon: SiReact, className: "tech-badge--react" },
  "Next.js": { Icon: SiNextdotjs, className: "tech-badge--nextjs" },
  TypeScript: { Icon: SiTypescript, className: "tech-badge--typescript" },
  "Node.js": { Icon: SiNodedotjs, className: "tech-badge--nodejs" },
  MongoDB: { Icon: SiMongodb, className: "tech-badge--mongodb" },
};

const MAX_PARALLAX_PX = 8;

export function HeroPortrait() {
  const stageRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stage = stageRef.current;
    if (!stage) return;

    const rect = stage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const normX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    stage.style.setProperty(
      "--parallax-x",
      `${(normX * MAX_PARALLAX_PX).toFixed(2)}px`,
    );
    stage.style.setProperty(
      "--parallax-y",
      `${(normY * MAX_PARALLAX_PX).toFixed(2)}px`,
    );
  }

  function handlePointerLeave() {
    const stage = stageRef.current;
    if (!stage) return;

    stage.style.setProperty("--parallax-x", "0px");
    stage.style.setProperty("--parallax-y", "0px");
  }

  return (
    <div className="hero-portrait mx-auto w-60 sm:w-64 md:w-72 lg:mx-0 lg:w-80 xl:w-[22.5rem]">
      <div
        ref={stageRef}
        className="hero-portrait-stage"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div aria-hidden="true" className="hero-portrait-shape-wrap">
          <div className="hero-portrait-shape" />
        </div>

        <div className="hero-portrait-photo">
          <Image
            src="/harsh_portrait.png"
            alt={profile.name}
            width={1087}
            height={1447}
            preload
            sizes="(min-width: 1280px) 360px, (min-width: 1024px) 320px, (min-width: 768px) 288px, (min-width: 640px) 256px, 240px"
            className="h-auto w-full rounded-3xl ring-1 ring-line-soft"
          />
        </div>
      </div>

      <ul aria-label="Technologies" role="list" className="tech-badges">
        {profile.hero.tech.map((name, index) => {
          const { Icon, className } = techMeta[name];

          return (
            <li
              key={name}
              tabIndex={0}
              className={`tech-badge ${className}`}
              style={{ "--badge-order": index } as CSSProperties}
            >
              <span className="tech-badge-circle">
                <Icon aria-hidden="true" focusable="false" size={20} />
              </span>
              <span className="tech-badge-label">{name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
