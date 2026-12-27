import Image from "next/image";
import type { ResolvedScreenshot } from "@/lib/screenshots";

/*
 * Image sizes below match .page-container (1120px max width, 40px side padding
 * from 768px, 24px below) minus the 8px matte around each screenshot.
 */
const MAIN_SIZES =
  "(min-width: 1120px) 1024px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 64px)";
const SECONDARY_SIZES =
  "(min-width: 1120px) 488px, (min-width: 768px) calc(50vw - 72px), (min-width: 640px) calc(50vw - 52px), calc(100vw - 64px)";

const MAIN_FRAME =
  "rounded-3xl border border-line-soft bg-surface p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-24px_rgba(0,0,0,0.22)]";
const SECONDARY_FRAME =
  "rounded-2xl border border-line-soft bg-surface p-2 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_24px_-16px_rgba(0,0,0,0.16)]";

/** Main screenshot (1.png), shown uncropped at its natural 16:9 ratio. */
export function MainScreenshot({ screenshot }: { screenshot: ResolvedScreenshot }) {
  return (
    <div className={MAIN_FRAME}>
      <Image
        src={screenshot.src}
        alt={screenshot.alt}
        width={screenshot.width}
        height={screenshot.height}
        sizes={MAIN_SIZES}
        className="h-auto w-full rounded-2xl ring-1 ring-line-soft"
      />
    </div>
  );
}

/** Plain labelled fallback when a project has no 1.png. */
export function MainScreenshotPlaceholder({
  projectName,
}: {
  projectName: string;
}) {
  return (
    <div className="flex aspect-video w-full flex-col justify-end rounded-3xl border border-dashed border-line bg-surface p-6 md:p-8">
      <p className="text-eyebrow text-foreground">{projectName}</p>
      <p className="mt-2 text-small text-muted">
        Main screenshot not available.
      </p>
    </div>
  );
}

/** Smaller static screenshot (2.png or 3.png) with its short caption. */
export function SecondaryScreenshot({
  screenshot,
}: {
  screenshot: ResolvedScreenshot;
}) {
  return (
    <figure>
      <div className={SECONDARY_FRAME}>
        <Image
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          sizes={SECONDARY_SIZES}
          className="h-auto w-full rounded-lg ring-1 ring-line-soft"
        />
      </div>
      <figcaption className="mt-4 max-w-[46ch] text-small text-muted">
        {screenshot.caption}
      </figcaption>
    </figure>
  );
}
