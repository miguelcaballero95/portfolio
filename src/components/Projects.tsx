import type { Project } from "@/data/projects";
import { ExternalLink, GitBranch } from "lucide-react";
interface Props {
  projects: Project[];
  setSelectedProject: (index: number) => void;
  setActiveSlide: (index: number) => void;
}

export const Projects = ({ projects, setSelectedProject, setActiveSlide }: Props) => {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mt-20 scroll-mt-10 border-t border-white/10 pt-6 sm:mt-22">
      <div className="grid gap-10 sm:grid-cols-[180px_1fr] sm:gap-12">
        <h2 id="projects-heading" className="text-xs uppercase tracking-[0.2em] text-white/35">Projects</h2>
        <div className="grid gap-3 divide-y divide-white/10">
          {
            projects.map((item, index) => (
              <article
                key={item.name}
                className="group relative grid w-full cursor-pointer gap-4 py-5 first:pt-0 sm:grid-cols-[32px_1fr_auto] sm:items-start sm:gap-6">
                <span className="text-xs text-white/25">0{index + 1}</span>
                <button
                  type="button"
                  onClick={() => { setSelectedProject(index); setActiveSlide(0) }}
                  className="cursor-pointer text-left after:absolute after:inset-0 after:content-['']">
                  <h3 className="text-lg tracking-[-0.02em] text-white transition-colors group-hover:text-[#d9ff63]">{item.name}</h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-white/45">{item.description}</p>
                  <span className="mt-3 inline-block text-xs text-white/60 underline decoration-white/20 underline-offset-4 transition-colors group-hover:text-[#d9ff63] group-hover:decoration-[#d9ff63]/60">View details</span>
                  <span className="mt-4 block text-xs text-white/25">{item.stack}</span>
                </button>
                <div className="flex flex-col items-start gap-3 sm:items-end sm:pt-1">
                  <span className="text-xs text-white/30">{item.type}</span>
                  {item.website && (
                    <a
                      href={item.website}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 inline-flex items-center gap-2 text-xs text-white/55 transition-colors hover:text-[#d9ff63]">
                      <ExternalLink aria-hidden="true" className="size-3.5" />Visit website
                    </a>
                  )}
                  {item.github && (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noreferrer"
                      className="relative z-10 inline-flex items-center gap-2 text-xs text-white/55 transition-colors hover:text-[#d9ff63]">
                      <GitBranch aria-hidden="true" className="size-3.5" />View code
                    </a>
                  )}
                </div>
              </article>
            ))
          }
        </div>
      </div>
    </section>
  )
}