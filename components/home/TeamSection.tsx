import { Reveal, HoverLift } from '@/components/motion/Reveal';
import Avatar from './Avatar';
import SectionHeading from './SectionHeading';
import { principalInvestigator, team } from '@/content/team';

export default function TeamSection() {
  return (
    <section id="team" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          kicker="People"
          title="The team."
          deepHref="/team"
          deepLabel="Full team & alumni"
        />

        <Reveal className="mt-12">
          <HoverLift
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-secondary/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-secondary/50"
            scale={1.01}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
              <div className="flex shrink-0 items-center gap-4">
                <Avatar name={principalInvestigator.name} image={principalInvestigator.image} size={80} />
                <div>
                  <h3 className="text-lg font-semibold text-text">{principalInvestigator.name}</h3>
                  <p className="text-sm text-secondary">{principalInvestigator.role}</p>
                </div>
              </div>
              {principalInvestigator.bio ? (
                <p className="text-sm leading-relaxed text-muted">{principalInvestigator.bio}</p>
              ) : null}
            </div>
          </HoverLift>
        </Reveal>

        {/* Everyone currently in the lab. Alumni are on /team only. */}
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {team.map((member, index) => (
            <Reveal key={member.name} index={index % 4}>
              <HoverLift className="flex h-full flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition-colors hover:border-secondary/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-secondary/50 sm:flex-row sm:text-left">
                <Avatar name={member.name} image={member.image} size={56} />
                <div className="min-w-0">
                  <h4 className="text-sm font-semibold text-text">{member.name}</h4>
                  <p className="text-xs text-muted">{member.role}</p>
                </div>
              </HoverLift>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

