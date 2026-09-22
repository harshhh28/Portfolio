"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

// Literal HSL values mirroring the tokens in globals.css. Mermaid's internal
// color math (khroma) needs real, parseable colors — CSS var() references
// don't survive that, so the two palettes below are kept in sync with
// globals.css by hand rather than reading the custom properties live.
const LIGHT_VARS = {
  background: "hsl(60, 20%, 97%)",
  primaryColor: "hsl(53, 18%, 93%)",
  primaryTextColor: "hsl(60, 6%, 10%)",
  primaryBorderColor: "hsl(53, 14%, 89%)",
  secondaryColor: "hsl(180, 8%, 93%)",
  tertiaryColor: "hsl(53, 18%, 93%)",
  lineColor: "hsl(60, 3%, 36%)",
  textColor: "hsl(60, 6%, 10%)",
  mainBkg: "hsl(53, 18%, 93%)",
  nodeBorder: "hsl(53, 14%, 89%)",
  clusterBkg: "hsl(53, 18%, 93%)",
  clusterBorder: "hsl(53, 14%, 89%)",
  edgeLabelBackground: "hsl(60, 20%, 97%)",
  fontFamily: "var(--font-sans)",
};

const DARK_VARS = {
  background: "hsl(225, 10%, 8%)",
  primaryColor: "hsl(228, 8%, 14%)",
  primaryTextColor: "hsl(60, 14%, 92%)",
  primaryBorderColor: "hsl(228, 6%, 17%)",
  secondaryColor: "hsl(220, 12%, 15%)",
  tertiaryColor: "hsl(228, 8%, 14%)",
  lineColor: "hsl(67, 4%, 56%)",
  textColor: "hsl(60, 14%, 92%)",
  mainBkg: "hsl(228, 8%, 14%)",
  nodeBorder: "hsl(228, 6%, 17%)",
  clusterBkg: "hsl(228, 8%, 14%)",
  clusterBorder: "hsl(228, 6%, 17%)",
  edgeLabelBackground: "hsl(225, 10%, 8%)",
  fontFamily: "var(--font-sans)",
};

export function Mermaid({ chart }: { chart: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { default: mermaid } = await import("mermaid");

      mermaid.initialize({
        startOnLoad: false,
        theme: "base",
        themeVariables: isDark ? DARK_VARS : LIGHT_VARS,
        securityLevel: "strict",
        fontFamily: "var(--font-sans)",
      });

      try {
        const id = `mermaid-${Math.random().toString(36).slice(2)}`;
        const { svg } = await mermaid.render(id, chart.trim());
        if (cancelled || !containerRef.current) return;

        containerRef.current.innerHTML = svg;
        const svgEl = containerRef.current.querySelector("svg");
        if (svgEl) {
          svgEl.removeAttribute("height");
          svgEl.style.maxWidth = "100%";
          svgEl.style.height = "auto";
        }
        setError(null);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to render diagram");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [chart, isDark]);

  if (error) {
    return (
      <pre className="my-6 overflow-x-auto rounded-sm border border-destructive/40 bg-muted p-4 text-xs text-destructive">
        Failed to render diagram: {error}
      </pre>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Diagram"
      className="my-6 flex justify-center overflow-x-auto rounded-sm border border-border bg-muted p-4 [&_svg]:mx-auto"
    />
  );
}
