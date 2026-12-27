import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ProjectScreenshot } from "@/content/profile";

/*
 * Screenshot lookup for the Projects section (server only).
 *
 * Files live in public/projects/<slug>/ and must be named exactly 1.png,
 * 2.png or 3.png. Lookups use those exact names: no other extension or
 * double extension is tried, and 2.png / 3.png are never promoted to the main
 * slot. A missing file is skipped. The page is prerendered, so changing a
 * screenshot file shows up after a rebuild (or immediately in `next dev`).
 */

/** Intrinsic size of the current screenshots (all are 1366 × 768). */
export const SCREENSHOT_WIDTH = 1366;
export const SCREENSHOT_HEIGHT = 768;

export type ResolvedScreenshot = ProjectScreenshot & {
  /** Public URL, e.g. /projects/quickshow/1.png */
  src: string;
  width: number;
  height: number;
};

export type ProjectScreenshots = {
  /** 1.png: the large, scroll-animated image. Null when the file is missing. */
  main: ResolvedScreenshot | null;
  /** 2.png, 3.png: the smaller static images, in order. Missing files are omitted. */
  secondary: ResolvedScreenshot[];
};

type ProjectWithScreenshots = {
  slug: string;
  screenshots: readonly ProjectScreenshot[];
};

function resolveScreenshot(
  slug: string,
  screenshot: ProjectScreenshot,
): ResolvedScreenshot | null {
  const filePath = join(
    process.cwd(),
    "public",
    "projects",
    slug,
    screenshot.file,
  );

  if (!existsSync(filePath)) {
    return null;
  }

  return {
    ...screenshot,
    src: `/projects/${slug}/${screenshot.file}`,
    width: SCREENSHOT_WIDTH,
    height: SCREENSHOT_HEIGHT,
  };
}

const MAIN_FILE = "1.png";
const SECONDARY_FILES: ReadonlySet<string> = new Set(["2.png", "3.png"]);

export function getProjectScreenshots(
  project: ProjectWithScreenshots,
): ProjectScreenshots {
  const mainCandidate =
    project.screenshots.find((screenshot) => screenshot.file === MAIN_FILE) ??
    null;

  return {
    main: mainCandidate ? resolveScreenshot(project.slug, mainCandidate) : null,
    secondary: project.screenshots
      .filter((screenshot) => SECONDARY_FILES.has(screenshot.file))
      .map((screenshot) => resolveScreenshot(project.slug, screenshot))
      .filter(
        (screenshot): screenshot is ResolvedScreenshot => screenshot !== null,
      ),
  };
}
