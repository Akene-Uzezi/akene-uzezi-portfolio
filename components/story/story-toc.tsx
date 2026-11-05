"use client";

import { useEffect, useState } from "react";

export type TocEntry = { id: string; tag: string; title: string };

// Numbered contents list that highlights the section currently in view.
export function StoryToc({ entries }: { entries: TocEntry[] }) {
  const [active, setActive] = useState(entries[0]?.id);

  useEffect(() => {
    const els = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (items) => {
        const top = items
          .filter((i) => i.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [entries]);

  return (
    <nav aria - label= "Contents" className = "lg:sticky lg:top-28 lg:self-start" >
      <ol className="list-inside list-decimal space-y-2 text-sm marker:font-[family-name:var(--font-geist-mono)] marker:text-muted-foreground" >
        {
          entries.map((e) => (
            <li key={e.id} >
              <a
                href={`#${e.id}`}
                aria - current={active === e.id ? "location" : undefined}
              className = {
                active === e.id
                  ? "font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }
            >
              <span className="font-[family-name:var(--font-geist-mono)] text-xs" > {e.tag} </span> {e.title}
            </a>
    </li>
        ))
}
</ol >
  </nav >
  );
}
