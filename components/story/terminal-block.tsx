import type { ReactNode } from "react";

// Inverts with the theme: light text on dark in light mode, and the reverse in dark mode.
export function TerminalBlock({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <figure className="my-6" >
      {label && (
        <figcaption className="mb-1 font-[family-name:var(--font-geist-mono)] text-xs italic text-muted-foreground" > {label} </figcaption>
      )
      }
      <pre className="overflow-x-auto rounded-md bg-foreground p-4 font-[family-name:var(--font-geist-mono)] text-sm leading-relaxed text-background" >
        <code>{children} </code>
      </pre>
    </figure>
  );
}
