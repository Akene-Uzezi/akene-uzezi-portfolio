import type { ReactNode } from "react";

export function StorySection({
  id,
  tag,
  title,
  children,
}: {
  id: string;
  tag: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 py-10 first:pt-0" >
      <p className="font-[family-name:var(--font-geist-mono)] text-sm text-muted-foreground" > {tag} </p>
      < h2 className="mt-1 font-[family-name:var(--font-instrument-serif)] italic font-normal text-4xl tracking-tight" > {title} </h2>
      < div className="mt-4 space-y-4 text-lg leading-relaxed [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:font-[family-name:var(--font-geist-mono)] [&_code]:text-[0.9em]" >
        {children}
      </div>
    </section>
  );
}
