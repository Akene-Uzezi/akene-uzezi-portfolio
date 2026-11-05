import type { ReactNode } from "react";
import { ContactForm } from "@/components/story/contact-form";
import { SourceCard } from "@/components/story/source-card";
import { StorySection } from "@/components/story/story-section";
import { StoryToc } from "@/components/story/story-toc";
import { brandList } from "@/components/brands/brandlist";
import { TryIt } from "@/components/story/try-it";
import {
  about, contact, experience, hero, links, projects, sideProjects, type Project,
} from "@/lib/portfolio-content";

function ProjectCards({ items }: { items: Project[] }) {
  return (
    <>
      {items.map((p) => (
        <SourceCard key={p.href} title={p.name} href={p.href} tags={p.tags}>
          <p>{p.summary}</p>
          <ul className="list-disc space-y-1 pl-5">
            {p.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </SourceCard>
      ))}
    </>
  );
}

const Para = ({ children }: { children: ReactNode }) => <p>{children}</p>;

const toc = [
  { id: "about", tag: "01", title: about.heading },
  { id: "projects", tag: "02", title: projects.heading },
  { id: "sideprojects", tag: "03", title: sideProjects.heading },
  { id: "experience", tag: "04", title: experience.heading },
  { id: "contact", tag: "05", title: contact.heading },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 pb-24 pt-12">
      <header className="max-w-2xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={links.photo} alt={hero.name} width={96} height={96} className="mb-6 size-24 rounded-full object-cover" />
        <p className="font-[family-name:var(--font-geist-mono)] text-sm text-muted-foreground">{hero.badge}</p>
        <h1 className="mt-2 font-[family-name:var(--font-instrument-serif)] text-5xl font-normal italic tracking-tight sm:text-6xl">
          {hero.headline}
        </h1>
        <p className="mt-6 text-xl leading-relaxed">{hero.text}</p>
        <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-base">
          <a className="underline underline-offset-4" href="#projects">View Projects</a>
          <a className="underline underline-offset-4" href="#contact">Get in Touch</a>
          <a className="underline underline-offset-4" href={links.resume}>Resume</a>
          <a className="underline underline-offset-4" href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="underline underline-offset-4" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <StoryToc entries={toc} />

        <article className="max-w-2xl divide-y divide-border">
          <StorySection id="about" tag={about.eyebrow} title={about.heading}>
            {about.paragraphs.map((t) => (
              <Para key={t}>{t}</Para>
            ))}
            <h3 className="pt-2 font-[family-name:var(--font-instrument-serif)] text-2xl font-normal italic">{about.stackHeading}</h3>
            <ul className="flex flex-wrap gap-2 text-sm">
              {brandList.map((brand) => (
                <li key={brand.name} className="flex items-center gap-2 rounded-md border border-border px-2 py-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={brand.image} alt="" className="h-5 w-auto dark:brightness-200" />
                  {brand.name}
                </li>
              ))}
            </ul>
          </StorySection>

          <StorySection id="projects" tag={projects.eyebrow} title={projects.heading}>
            <Para>{projects.intro}</Para>
            <ProjectCards items={projects.items} />
          </StorySection>

          <StorySection id="sideprojects" tag={sideProjects.eyebrow} title={sideProjects.heading}>
            <Para>{sideProjects.intro}</Para>
            <ProjectCards items={sideProjects.items} />
          </StorySection>

          <StorySection id="experience" tag={experience.eyebrow} title={experience.heading}>
            <Para>{experience.intro}</Para>
            {experience.items.map((x) => (
              <div key={x.role} className="space-y-2">
                <h3 className="font-[family-name:var(--font-instrument-serif)] text-2xl font-normal italic">{x.role}</h3>
                <p className="font-[family-name:var(--font-geist-mono)] text-sm text-muted-foreground">
                  {x.org}, {x.period}
                </p>
                <ul className="list-disc space-y-1 pl-6">
                  {x.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </StorySection>

          <StorySection id="contact" tag={contact.eyebrow} title={contact.heading}>
            <Para>{contact.text}</Para>
            <ContactForm />
          </StorySection>

          <section id="try-it" className="scroll-mt-28 py-10">
            <h2 className="font-[family-name:var(--font-instrument-serif)] text-4xl font-normal italic tracking-tight">try it</h2>
            <TryIt />
          </section>
        </article>
      </div>
    </main>
  );
}
