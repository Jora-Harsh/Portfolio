"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Profile } from "@/content/profile";

type CopyLabels = Profile["contact"]["copy"];
type CopyStatus = "idle" | "copied" | "error";

const COPIED_RESET_MS = 2000;
const ERROR_RESET_MS = 3000;

/*
 * Copy text with the Clipboard API, falling back to a temporary selected
 * textarea when the API is unavailable or blocked. The fallback keeps the
 * element focus on whatever the visitor was using.
 */
async function copyText(text: string): Promise<boolean> {
  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to the selection method below.
    }
  }

  const previouslyFocused =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.setAttribute("aria-hidden", "true");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);

  try {
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
    previouslyFocused?.focus({ preventScroll: true });
  }
}

type CopyEmailButtonProps = {
  email: string;
  labels: CopyLabels;
};

export function CopyEmailButton({ email, labels }: CopyEmailButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }

    const didCopy = await copyText(email);
    setStatus(didCopy ? "copied" : "error");

    resetTimer.current = window.setTimeout(
      () => {
        setStatus("idle");
        resetTimer.current = null;
      },
      didCopy ? COPIED_RESET_MS : ERROR_RESET_MS,
    );
  }

  const announcement =
    status === "copied"
      ? labels.copiedStatus
      : status === "error"
        ? labels.errorStatus
        : "";

  return (
    <>
      <Button type="button" onClick={handleCopy} variant="primary">
        {/* Both labels share one grid cell so the button width stays stable. */}
        <span className="inline-grid place-items-center">
          <span
            aria-hidden={status === "idle" ? undefined : true}
            className={
              status === "idle"
                ? "col-start-1 row-start-1"
                : "invisible col-start-1 row-start-1"
            }
          >
            {labels.idle}
          </span>
          {status !== "idle" && (
            <span className="col-start-1 row-start-1">
              {status === "copied" ? labels.copied : labels.failed}
            </span>
          )}
        </span>
      </Button>

      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </>
  );
}
