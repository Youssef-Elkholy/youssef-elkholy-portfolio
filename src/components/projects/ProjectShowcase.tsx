import type { Project } from "@/types/project";
import BrowserPreview from "./BrowserPreview";
import DashboardPreview from "./DashboardPreview";
import MobilePreview from "./MobilePreview";
import Reveal from "@/components/ui/Reveal";

type ProjectShowcaseProps = {
    project: Project;
};

const ProjectShowcase = ({
    project,
}: ProjectShowcaseProps) => {
    const renderPreview = () => {
        switch (project.layout) {
            case "browser":
                return (
                    <BrowserPreview
                        image={project.image}
                        title={project.title}
                    />
                );

            case "dashboard":
                return <DashboardPreview />;

            case "mobile":
                return <MobilePreview />;

            default:
                return null;
        }
    };

    return (
        <Reveal>
            <div className="my-15 grid gap-5 md:grid-cols-[100px_1fr_auto] md:items-end">
                <span className="font-mono text-sm text-white/25">
                    {project.number}
                </span>

                <div>
                    <p className="mb-2 text-[10px] uppercase tracking-[0.25em] text-white/30">
                        {project.category}
                    </p>

                    <h3 className="text-3xl font-[450] tracking-[-0.04em] text-white sm:text-4xl md:text-5xl">
                        {project.title}
                    </h3>
                </div>

                <span className="text-xs text-white/25">
                    Selected work
                </span>
            </div>

            {/* Preview */}
            <Reveal delay={0.1}>
                <div className="overflow-hidden transition-transform duration-700 ease-out group-hover:-translate-y-1">                    {renderPreview()}
                </div>
            </Reveal>

            {/* Project Info */}
            <Reveal delay={0.15}>
                <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto]">
                    <div>
                        <p className="max-w-2xl text-sm leading-7 text-white/45">
                            {project.description}
                        </p>

                        <div className="mt-5 flex max-w-2xl flex-wrap gap-x-3 gap-y-2">
                            {project.technologies.map((technology) => (
                                <span
                                    key={technology}
                                    className="text-xs text-white/30"
                                >
                                    {technology}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        {project.href && (
                            <a
                                href={project.href}
                                className="rounded-full bg-white px-4 py-2 text-xs font-medium text-black transition-transform hover:scale-[1.03]"
                            >
                                Live ↗
                            </a>
                        )}

                        {project.github && (
                            <a
                                href={project.github}
                                className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/60 transition-colors hover:border-white/20 hover:text-white"
                            >
                                GitHub ↗
                            </a>
                        )}
                    </div>
                </div>
            </Reveal>
        </Reveal>
    );
};

export default ProjectShowcase;