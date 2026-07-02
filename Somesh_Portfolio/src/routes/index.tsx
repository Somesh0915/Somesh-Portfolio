import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// Route-level code splitting: the Portfolio bundle (framer-motion, icons,
// mermaid-adjacent modules) is loaded on demand instead of blocking the
// initial paint of the homepage shell.
const Portfolio = lazy(() =>
  import("@/components/Portfolio").then((m) => ({ default: m.Portfolio })),
);

function HomeFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="h-8 w-8 rounded-full border-2 border-white/10 border-t-[color:var(--electric)] animate-spin" />
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: () => (
    <Suspense fallback={<HomeFallback />}>
      <Portfolio />
    </Suspense>
  ),
});
