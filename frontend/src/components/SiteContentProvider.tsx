"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_CONTENT, type SiteContent } from "@/lib/content";

const SiteContentContext = createContext<SiteContent>(DEFAULT_CONTENT);

/** The editable texts and links, for components that run in the browser. */
export const useSiteContent = () => useContext(SiteContentContext);

export default function SiteContentProvider({ content, children }: { content: SiteContent; children: ReactNode }) {
  return <SiteContentContext value={content}>{children}</SiteContentContext>;
}
