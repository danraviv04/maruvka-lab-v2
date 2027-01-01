import type { Metadata } from 'next';
import Image from 'next/image';
import Container from '../../components/Container';
import SectionHeader from '../../components/SectionHeader';
import { principalInvestigator, team, alumni } from '../../content/team';

export const metadata: Metadata = {
  title: 'Team',
  description: 'Meet the researchers, students, and engineers at the Maruvka Lab working on computational cancer genomics.',
};

/** Stands in for a photo until the member has one. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export default function TeamPage() {
  return (
    <div className="bg-background">
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="People"
            title="Team"
            description="A small group with a bias toward rigorous methods, reproducible code, and honest uncertainty."/>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-1 self-start rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-md transition hover:shadow-xl">
              {principalInvestigator.image && (
                <div className="mb-4 flex justify-center">
                  <div className="w-full aspect-square relative max-w-sm">
                    <Image
                      src={principalInvestigator.image}
                      alt={principalInvestigator.name}
                      fill
                      className="rounded-xl object-cover"
                    />
                  </div>
                </div>
              )}
              <div className="text-xs font-semibold text-secondary">Principal Investigator</div>
              <h3 className="mt-2 text-xl font-semibold text-secondary">{principalInvestigator.name}</h3>
              <div className="mt-1 text-sm text-muted">{principalInvestigator.role}</div>
              {principalInvestigator.bio ? (
                <p className="mt-4 text-sm leading-relaxed text-muted">{principalInvestigator.bio}</p>
              ) : null}
              <div className="mt-5 flex flex-wrap gap-3">
                {(principalInvestigator.links ?? []).map((l) => (
                  <a key={l.label} href={l.href} className="text-sm font-semibold text-secondary hover:underline">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="lg:col-span-2 grid gap-6 sm:grid-cols-2">
              {team.map((m) => (
                <div key={m.name} className="rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-md transition hover:shadow-xl">
                  <div className="mb-4 flex justify-center">
                    <div className="w-40 h-40 relative">
                      {m.image ? (
                        <Image
                          src={m.image}
                          alt={m.name}
                          fill
                          sizes="160px"
                          className="rounded-xl object-cover"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full items-center justify-center rounded-xl bg-secondary/10 text-4xl font-semibold text-secondary"
                          aria-hidden="true"
                        >
                          {initials(m.name)}
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-secondary">{m.name}</h3>
                  <div className="mt-1 text-sm text-muted">{m.role}</div>
                  {m.bio ? <p className="mt-3 whitespace-pre-line text-sm text-muted">{m.bio}</p> : null}
                  {m.research ? (
                    <p className="mt-3 text-sm text-muted">
                      <span className="font-semibold text-secondary">Research:</span> {m.research}
                    </p>
                  ) : null}
                  {m.links?.length ? (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {m.links.map((l) => (
                        <a key={l.label} href={l.href} className="text-sm font-semibold text-secondary hover:underline">
                          {l.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Alumni Section */}
      {alumni.length > 0 && (
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-800/50">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-secondary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-secondary">
              Alumni
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-text">Lab Alumni</h2>
            <p className="mt-3 text-muted">
              Former members who have contributed to our research and moved on to exciting opportunities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {alumni.map((m) => (
              <div key={m.name} className="rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-md transition hover:shadow-xl">
                <div className="mb-4 flex justify-center">
                  <div className="w-32 h-32 relative">
                    {m.image ? (
                      <Image
                        src={m.image}
                        alt={m.name}
                        fill
                        sizes="128px"
                        className="rounded-xl object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center rounded-xl bg-secondary/10 text-3xl font-semibold text-secondary"
                        aria-hidden="true"
                      >
                        {initials(m.name)}
                      </div>
                    )}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-secondary">{m.name}</h3>
                <div className="mt-1 text-sm text-muted">{m.role}</div>
                {m.bio ? <p className="mt-3 text-sm text-muted">{m.bio}</p> : null}
                {m.links?.length ? (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {m.links.map((l) => (
                      <a key={l.label} href={l.href} className="text-sm font-semibold text-secondary hover:underline">
                        {l.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>
      )}
    </div>
  );
}
