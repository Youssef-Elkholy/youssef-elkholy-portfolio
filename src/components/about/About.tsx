import { aboutContent } from "@/data/about";
import Reveal from "@/components/ui/Reveal";

const About = () => {
    return (
        <section
            id="about"
            className="border-t border-white/10 px-6 py-32 md:px-10 md:py-40"
        >
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
                        {/* Left */}
                        <div>
                            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-white/30">
                                {aboutContent.eyebrow}
                            </p>

                            <h2 className="max-w-md text-4xl font-[450] leading-[0.98] tracking-[-0.045em] text-white md:text-5xl">
                                {aboutContent.title}
                            </h2>
                        </div>

                        {/* Right */}
                        <div>
                            <p className="max-w-2xl text-lg leading-8 tracking-[-0.01em] text-white/65 md:text-2xl md:leading-9">
                                {aboutContent.description}
                            </p>

                            <div className="mt-10 max-w-2xl space-y-6">
                                {aboutContent.paragraphs.map((paragraph) => (
                                    <p
                                        key={paragraph}
                                        className="text-sm leading-7 text-white/40"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* Stats */}
                <Reveal delay={0.1}>
                    <div className="mt-20 grid border-y border-white/10 sm:grid-cols-3">
                        {aboutContent.stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="border-b border-white/10 px-0 py-8 last:border-b-0 sm:border-b-0 sm:border-r sm:px-8 sm:first:pl-0 sm:last:border-r-0"
                            >
                                <p className="text-2xl font-[450] tracking-[-0.03em] text-white">
                                    {stat.value}
                                </p>

                                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/25">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default About;