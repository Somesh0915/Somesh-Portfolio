import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

let initialized = false;

export function MermaidDiagram({ chart, id }: { chart: string; id: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");

  useEffect(() => {
    if (!initialized) {
      mermaid.initialize({
        startOnLoad: false,
        theme: "dark",
        themeVariables: {
          background: "transparent",
          primaryColor: "#0b1220",
          primaryTextColor: "#e6f0ff",
          primaryBorderColor: "#3b82f6",
          lineColor: "#60a5fa",
          textColor: "#cbd5e1",
          fontFamily: "Inter, system-ui, sans-serif",
        },
        securityLevel: "loose",
      });
      initialized = true;
    }
    let cancelled = false;
    mermaid
      .render(`mmd-${id}`, chart)
      .then(({ svg }) => {
        if (!cancelled) setSvg(svg);
      })
      .catch(() => {
        if (!cancelled) setSvg('<div class="text-sm text-red-400">Diagram render failed</div>');
      });
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  return (
    <div
      ref={ref}
      className="w-full overflow-x-auto rounded-2xl glass-strong p-6"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
