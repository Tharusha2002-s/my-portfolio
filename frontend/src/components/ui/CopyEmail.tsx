"use client";

import { useState } from "react";
import { EMAIL } from "@/lib/site";

export default function CopyEmail({ label, className = "" }: { label: string; className?: string }) {
  const [result, setResult] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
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
