import { Fragment } from 'react';
import type { CvData } from '../types';

interface Props {
  data: CvData;
}

/**
 * Blocks enter in reading order on load. The delay is per block, not per line:
 * the page is read once, so the motion introduces the structure and then gets
 * out of the way. Printing ignores all of it (see styles.css).
 */
const STAGGER_MS = 50;

function revealAt(index: number) {
  return { '--reveal-delay': `${index * STAGGER_MS}ms` } as React.CSSProperties;
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-[3mm] border-b border-rule pb-[1.2mm] text-(length:--fs-section) font-semibold tracking-[0.14em] text-ink uppercase">
      {children}
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-(--sp-bullet)">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-[3.2mm] text-(length:--fs-body) leading-(--lh-body) text-body"
        >
          <span className="absolute top-[0.45em] left-0 size-[1.05mm] rounded-full bg-subtle" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CV({ data }: Props) {
  const { header, summary, sections, experience, projects, skills, education, languages } = data;

  return (
    <main className="sheet mx-auto px-(--sp-page-x) py-(--sp-page-y) shadow-lg print:shadow-none">
      {/* ---------------- Header ---------------- */}
      <header className="reveal" style={revealAt(0)}>
        <h1 className="text-(length:--fs-name) leading-none font-semibold tracking-[-0.02em] text-ink">
          {header.name}
        </h1>
        <p className="mt-[2mm] text-(length:--fs-title) font-medium text-body">{header.title}</p>
        <div className="mt-[2mm] flex flex-wrap items-baseline gap-x-[1.6mm] text-(length:--fs-meta) text-subtle">
          <span>{header.location}</span>
          {header.contacts.map((c) => (
            <Fragment key={c.label}>
              <span className="text-divider" aria-hidden>
                ·
              </span>
              {c.href ? (
                <a href={c.href} className="link text-subtle no-underline">
                  {c.label}
                </a>
              ) : (
                <span>{c.label}</span>
              )}
            </Fragment>
          ))}
        </div>
      </header>

      {/* ---------------- Summary ---------------- */}
      <p
        className="reveal mt-[4mm] border-t border-rule pt-[4mm] text-(length:--fs-body) leading-[1.5] text-body"
        style={revealAt(1)}
      >
        {summary}
      </p>

      {/* ---------------- Experience ---------------- */}
      <section className="reveal mt-(--sp-section)" style={revealAt(2)}>
        <SectionTitle>{sections.experience}</SectionTitle>

        {experience.map((job) => (
          <article key={job.company}>
            <div className="company-head flex items-baseline justify-between gap-[4mm]">
              <h3 className="text-(length:--fs-company) font-semibold text-ink">
                {job.company}
                <span className="ml-[2mm] text-(length:--fs-meta) font-normal text-subtle">
                  {job.context}
                </span>
              </h3>
              <span className="shrink-0 text-(length:--fs-meta) text-subtle">{job.location}</span>
            </div>

            <div className="mt-[1.2mm] mb-[2.8mm] space-y-[0.6mm]">
              {job.roles.map((role) => (
                <div key={role.title} className="flex items-baseline justify-between gap-[4mm]">
                  <span className="text-(length:--fs-body) font-medium text-body">{role.title}</span>
                  <span className="shrink-0 text-(length:--fs-meta) text-subtle">{role.period}</span>
                </div>
              ))}
            </div>

            <div className="space-y-(--sp-group)">
              {job.groups.map((group) => (
                <div key={group.label ?? 'default'}>
                  {group.label && (
                    <p className="mb-[1.4mm] text-(length:--fs-group) font-semibold tracking-[0.08em] text-ink uppercase">
                      {group.label}
                    </p>
                  )}
                  <Bullets items={group.items} />
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* ---------------- Projects ---------------- */}
      <section className="reveal mt-(--sp-section)" style={revealAt(3)}>
        <SectionTitle>{sections.projects}</SectionTitle>
        <div className="space-y-(--sp-group)">
          {projects.map((project) => (
            <article key={project.name}>
              <div className="project-head flex items-baseline justify-between gap-x-[4mm] gap-y-[1mm]">
                <h3 className="flex items-baseline gap-[2mm] text-(length:--fs-project) font-semibold text-ink">
                  {project.name}
                  <span className="rounded-full bg-panel px-[2mm] py-[0.5mm] text-(length:--fs-tag) font-medium tracking-[0.04em] text-subtle">
                    {project.tagline}
                  </span>
                </h3>
                {project.links.length > 0 && (
                  <span className="shrink-0 text-(length:--fs-meta) text-subtle">
                    {project.links.map((link, i) => (
                      <span key={link.label}>
                        {i > 0 && <span className="mx-[1.6mm] text-divider">·</span>}
                        <a href={link.href} className="link text-subtle no-underline">
                          {link.label}
                        </a>
                      </span>
                    ))}
                  </span>
                )}
              </div>
              <p className="mt-[1.4mm] text-(length:--fs-body) leading-(--lh-body) text-body">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- Skills ---------------- */}
      <section className="reveal mt-(--sp-section)" style={revealAt(4)}>
        <SectionTitle>{sections.skills}</SectionTitle>
        <dl className="responsive-cols grid grid-cols-2 gap-x-[7mm] gap-y-[2mm] rounded-xl bg-panel px-[4mm] py-[2mm]">
          {skills.map((group) => (
            <div key={group.label}>
              <dt className="text-(length:--fs-skill-label) font-semibold tracking-[0.08em] text-ink uppercase">
                {group.label}
              </dt>
              <dd className="mt-[0.6mm] text-(length:--fs-skill) leading-(--lh-body) text-body">
                {group.items.join(' · ')}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------- Education + Languages ---------------- */}
      <div
        className="reveal responsive-cols mt-(--sp-section) grid grid-cols-[1.75fr_1fr] gap-x-(--sp-col-gap) gap-y-(--sp-section)"
        style={revealAt(5)}
      >
        <section>
          <SectionTitle>{sections.education}</SectionTitle>
          <div className="space-y-[1.8mm]">
            {education.map((item) => (
              <div key={item.degree}>
                <p className="text-(length:--fs-body) leading-(--lh-body) font-medium text-ink">
                  {item.degree}
                </p>
                <p className="text-(length:--fs-meta) text-subtle">
                  {item.school} <span className="mx-[1mm] text-divider">·</span> {item.period}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>{sections.languages}</SectionTitle>
          <div className="space-y-[1.8mm]">
            {languages.map((lang) => (
              <div key={lang.name}>
                <p className="text-(length:--fs-body) font-medium text-ink">{lang.name}</p>
                <p className="text-(length:--fs-meta) text-subtle">{lang.level}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
