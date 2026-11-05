import type { ReactNode } from "react";

// A link styled like a browser "address" card: title bar, address row, body, tags.
export function SourceCard({
  title,
  href,
  tags,
  children,
}: {
  title: string;
  href: string;
  tags?: string[];
  children: ReactNode;
}) {
  const address = href.replace(/^https?:\/\//, "");
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group my-6 block overflow-hidden rounded-md border border-border bg-card text-base transition-colors hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span className="block truncate border-b border-border bg-muted px-3 py-2 font-[family-name:var(--font-geist-mono)] text-xs text-muted-foreground" >
        {title}
      </span>
      < span className="flex gap-3 border-b border-border px-3 py-1.5 font-[family-name:var(--font-geist-mono)] text-xs" >
        <span className="font-semibold" > Address </span>
        < span className="truncate underline-offset-2 group-hover:underline" > {address} </span>
      </span>
      < div className="space-y-3 px-3 py-3 leading-relaxed" > {children} </div>
      {
        tags && tags.length > 0 && (
          <span className="block border-t border-border px-3 py-2 font-[family-name:var(--font-geist-mono)] text-xs text-muted-foreground" >
            {tags.join(", ")}
          </span>
        )
      }
    </a>
  );
}
