import { projects } from "@/data/projects";
import ProjectShowcase from "./ProjectShowcase";
import Reveal from "@/components/ui/Reveal";

const SelectedWork = () => {
    return (
        <section
            id="work"
            className="px-6 py-0 md:px-10 md:py-10"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section Header */}
                <Reveal>
                    <div className="mb-16 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                        <div>
                            <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-white/30">
                                Selected Work
                            </p>

                            <h2 className="max-w-2xl text-4xl font-[450] tracking-[-0.04em] text-white md:text-6xl">
                                Projects built with purpose.
                            </h2>
                        </div>

                        <p className="max-w-sm text-sm leading-6 text-white/40">
                            A selection of projects that demonstrate how I approach
                            real-world product development.
                        </p>
                    </div>
                </Reveal>

                {/* Projects */}
                <div>
                    {projects.map((project) => (
                        <ProjectShowcase
                            key={project.id}
                            project={project}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SelectedWork;