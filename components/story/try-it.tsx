"use client";

import { useRef, useState } from "react";
import { brandList } from "@/components/brands/brandlist";
import { hero, links, projects, sideProjects } from "@/lib/portfolio-content";

type Line = { kind: "in" | "out"; text: string };

const COMMANDS: Record<string, string[]> = {
  help: ["about  projects  stack  contact  clear"],
  about: [hero.badge, hero.headline, hero.text],
  projects: [...projects.items, ...sideProjects.items].map((p) => `${p.name}  ${p.href.replace("https://", "")}`),
  stack: [brandList.map((b) => b.name).join(", ")],
  contact: [links.github, links.linkedin, links.resume],
};

const CHIPS = ["about", "projects", "stack", "contact"];

export function TryIt() {
  const [lines, setLines] = useState<Line[]>([{ kind: "out", text: "type help, or tap a command." }]);
  const [value, setValue] = useState("");
  const logRef = useRef<HTMLDivElement>(null);

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    const out = COMMANDS[cmd] ?? [`${cmd}: command not found. try help`];
    setLines((prev) => [
      ...prev,
      { kind: "in", text: cmd },
      ...out.map((text) => ({ kind: "out" as const, text })),
    ]);
    requestAnimationFrame(() => {
      const el = logRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }

  return (
    <div className="my-6 overflow-hidden rounded-md border border-border font-[family-name:var(--font-geist-mono)] text-sm">
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted px-3 py-2">
        {CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => run(c)}
            className="rounded border border-border bg-background px-2 py-0.5 text-xs hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-ring"
          >
            {c}
          </button>
        ))}
        <button
          type="button"
          onClick={() => run("clear")}
          className="ml-auto text-xs text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          clear
        </button>
      </div>
      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        className="h-56 overflow-y-auto bg-foreground p-3 leading-relaxed text-background"
      >
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre-wrap break-words">
            {l.kind === "in" ? <span className="opacity-60">$ </span> : null}
            {l.text}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
        className="flex items-center gap-2 border-t border-border bg-foreground px-3 py-2 text-background"
      >
        <label htmlFor="try-it-input" className="opacity-60">
          $
        </label>
        <input
          id="try-it-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          className="w-full bg-transparent outline-none placeholder:opacity-40"
          placeholder="help"
        />
      </form>
    </div>
  );
}
