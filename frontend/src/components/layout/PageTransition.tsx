import { ViewTransition, type ReactNode } from "react";

/** Cross-fades between pages. Browsers without view transitions simply switch. */
export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
