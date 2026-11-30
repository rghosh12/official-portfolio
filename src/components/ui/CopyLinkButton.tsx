"use client";

import { useState } from "react";
import { Check, Link2 } from "lucide-react";

/** Copies an absolute URL for a site path (e.g. a poster PDF) to the clipboard. */
export function CopyLinkButton({ path, label = "Copy link" }: { path: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const url = new URL(path, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Clipboard blocked (e.g. insecure context): fall back to a prompt the user can copy from.
      window.prompt("Copy this link:", url);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button type="button" onClick={copy} className="box-btn" aria-live="polite">
      {copied ? <Check size={15} aria-hidden="true" /> : <Link2 size={15} aria-hidden="true" />}
      {copied ? "Copied" : label}
    </button>
  );
}
