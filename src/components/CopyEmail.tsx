"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

export default function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timeout);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-live="polite">{copied ? "Mail copiado" : "Copiar mail"}</span>
    </button>
  );
}
