import { teamData } from "@/data";
import LoadingImage from "@/components/ui/LoadingImage";
import { InstagramIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

export default function Team() {
  return (
    <section className="border-y border-line bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="editorial-label mb-4">The people behind the work</p>
            <h2 className="max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-.05em] text-white sm:text-5xl lg:text-6xl">
              Different disciplines. <span className="text-accent">One shared build.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-ink md:col-span-4 md:justify-self-end">
            Project management, design, product development, engineering and social media—working across one studio.
          </p>
        </div>

        <p className="mb-3 text-xs text-ink sm:hidden">Swipe to meet the team</p>
        <ul role="region" aria-label="StackPlus team members" tabIndex={0} className="card-swipe hide-scrollbar grid grid-flow-col auto-cols-[minmax(280px,84vw)] gap-4 overflow-x-auto pb-4 md:grid-flow-row md:auto-cols-auto md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {teamData.map((member) => (
            <li key={member.name} className="min-w-0">
              <article className="group flex min-h-[174px] gap-4 rounded-2xl border border-line bg-background p-4 transition-colors hover:border-primary/60 sm:gap-5 sm:p-5">
                <div className="relative h-[142px] w-[104px] shrink-0 overflow-hidden rounded-xl bg-surface-alt">
                  <LoadingImage src={member.image} alt={member.name} sizes="104px" className="object-cover" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div>
                    <h3 className="text-lg font-semibold leading-tight text-white sm:text-xl">{member.name}</h3>
                    <p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-accent">{member.role}</p>
                  </div>
                  <div className="mt-auto flex gap-2 pt-5">
                    <a aria-label={`${member.name} on Instagram`} href={member.instagram} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent">
                      <InstagramIcon size={17} />
                    </a>
                    <a aria-label={`${member.name} on LinkedIn`} href={member.linkedin} target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent">
                      <LinkedInIcon size={17} />
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
