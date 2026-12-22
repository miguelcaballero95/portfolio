import type { Experience } from "@/data/experiences";

interface Props {
  experiences: Experience[];
  setSelectedExperience: (index: number) => void
}

export const Experiences = ({ experiences, setSelectedExperience }: Props) => {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="mt-20 scroll-mt-10 border-t border-white/10 pt-6 sm:mt-24">
      <div className="grid gap-10 sm:grid-cols-[180px_1fr] sm:gap-12">
        <h2 id="experience-heading" className="text-xs uppercase tracking-[0.2em] text-white/35">
          Experience
        </h2>
        <div className="divide-y divide-white/10">
          {
            experiences.map((item, index) => (
              <button
                type="button"
                key={item.period}
                onClick={() => setSelectedExperience(index)}
                className="group grid cursor-pointer w-full gap-3 py-6 text-left first:pt-0 sm:grid-cols-[150px_1fr] sm:gap-8">
                <p className="text-xs text-white/35">
                  {item.period}
                </p>
                <div>
                  <h3 className="text-base font-medium text-white transition-colors group-hover:text-[#d9ff63]">
                    {item.role} <span className="text-white/35">/ {item.company}</span>
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-white/45">
                    {item.description}
                  </p>
                  <span className="mt-3 inline-block text-xs text-white/60 underline decoration-white/20 underline-offset-4 transition-colors group-hover:text-[#d9ff63] group-hover:decoration-[#d9ff63]/60">View details</span>
                  <p className="mt-4 text-xs text-white/25">
                    {item.technologies}
                  </p>
                </div>
              </button>
            ))
          }
        </div>
      </div>
    </section>

  )
}