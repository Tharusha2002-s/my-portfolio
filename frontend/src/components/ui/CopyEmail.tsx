"use client";

import { useState } from "react";
import { useSiteContent } from "@/components/SiteContentProvider";

export default function CopyEmail({ label, className = "" }: { label: string; className?: string }) {
  const { email } = useSiteContent();
  const [result, setResult] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setResult("Copied");
    } catch {
      setResult("Copying is blocked");
    }
    setTimeout(() => setResult(""), 2000);
  };

  return (
    <button type="button" onClick={copy} className={`btn btn-light ${className}`}>
      <span aria-live="polite">{result || label}</span>
    </button>
  );
}
