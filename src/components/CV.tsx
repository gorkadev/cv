import type { CvData } from '../types';

interface Props {
  data: CvData;
}

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-[3mm] border-b border-rule pb-[1.2mm] text-[9.5px] font-semibold tracking-[0.14em] text-ink uppercase">
      {children}
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-[1.4mm]">
      {items.map((item) => (
        <li key={item} className="relative pl-[3.2mm] text-[10px] leading-[1.42] text-body">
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
    <main className="sheet mx-auto px-[14mm] py-[11mm] shadow-lg print:shadow-none">
      {/* ---------------- Header ---------------- */}
      <header>
        <h1 className="text-[25px] leading-none font-semibold tracking-[-0.02em] text-ink">{header.name}</h1>
        <p className="mt-[2mm] text-[10.5px] font-medium text-body">{header.title}</p>
        <p className="mt-[2mm] text-[9.2px] text-subtle">
          {header.location}
          {header.contacts.map((c) => (
            <span key={c.label}>
              <span className="mx-[1.6mm] text-neutral-300">·</span>
              {c.href ? (
                <a href={c.href} className="text-subtle no-underline">
                  {c.label}
                </a>
              ) : (
                c.label
              )}
            </span>
          ))}
        </p>
      </header>

      {/* ---------------- Summary ---------------- */}
      <p className="mt-[4mm] border-t border-rule pt-[4mm] text-[10px] leading-[1.5] text-body">{summary}</p>

      {/* ---------------- Experience ---------------- */}
      <section className="mt-[5.5mm]">
        <SectionTitle>{sections.experience}</SectionTitle>

        {experience.map((job) => (
          <article key={job.company}>
            <div className="flex items-baseline justify-between gap-[4mm]">
              <h3 className="text-[11.5px] font-semibold text-ink">
                {job.company}
                <span className="ml-[2mm] text-[9.2px] font-normal text-subtle">{job.context}</span>
              </h3>
              <span className="shrink-0 text-[9.2px] text-subtle">{job.location}</span>
            </div>

            <div className="mt-[1.2mm] mb-[2.8mm] space-y-[0.6mm]">
              {job.roles.map((role) => (
                <div key={role.title} className="flex items-baseline justify-between gap-[4mm]">
                  <span className="text-[10px] font-medium text-body">{role.title}</span>
                  <span className="shrink-0 text-[9.2px] text-subtle">{role.period}</span>
                </div>
              ))}
            </div>

            <div className="space-y-[3mm]">
              {job.groups.map((group) => (
                <div key={group.label ?? 'default'}>
                  {group.label && (
                    <p className="mb-[1.4mm] text-[9px] font-semibold tracking-[0.08em] text-ink uppercase">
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
      <section className="mt-[5.5mm]">
        <SectionTitle>{sections.projects}</SectionTitle>
        {projects.map((project) => (
          <article key={project.name}>
            <div className="flex items-baseline justify-between gap-[4mm]">
              <h3 className="text-[11px] font-semibold text-ink">
                {project.name}
                <span className="ml-[2mm] text-[9.2px] font-normal text-subtle">{project.tagline}</span>
              </h3>
              <span className="shrink-0 text-[9.2px] text-subtle">{project.links.join(' · ')}</span>
            </div>
            <p className="mt-[1.4mm] text-[10px] leading-[1.42] text-body">{project.description}</p>
          </article>
        ))}
      </section>

      {/* ---------------- Skills ---------------- */}
      <section className="mt-[5.5mm]">
        <SectionTitle>{sections.skills}</SectionTitle>
        <dl className="grid grid-cols-2 gap-x-[8mm] gap-y-[2.2mm]">
          {skills.map((group) => (
            <div key={group.label}>
              <dt className="text-[8.8px] font-semibold tracking-[0.08em] text-ink uppercase">{group.label}</dt>
              <dd className="mt-[0.6mm] text-[9.8px] leading-[1.38] text-body">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------------- Education + Languages ---------------- */}
      <div className="mt-[5.5mm] grid grid-cols-[1.75fr_1fr] gap-x-[8mm]">
        <section>
          <SectionTitle>{sections.education}</SectionTitle>
          <div className="space-y-[2.2mm]">
            {education.map((item) => (
              <div key={item.degree}>
                <p className="text-[10px] leading-[1.35] font-medium text-ink">{item.degree}</p>
                <p className="text-[9.2px] text-subtle">
                  {item.school} <span className="mx-[1mm] text-neutral-300">·</span> {item.period}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle>{sections.languages}</SectionTitle>
          <div className="space-y-[2.2mm]">
            {languages.map((lang) => (
              <div key={lang.name}>
                <p className="text-[10px] font-medium text-ink">{lang.name}</p>
                <p className="text-[9.2px] text-subtle">{lang.level}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
