/* eslint-disable react/no-unescaped-entities */
import { expertise } from "@/data/expertise";
import Reveal from "@/components/ui/Reveal";

const TechnicalExpertise = () => {
    return (
        <section
            id="expertise"
            className="border-t border-white/10 px-6 py-32 md:px-10 md:py-40"
        >
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_0.6fr]">
                        <div>
                            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-white/30">
                                Technical Expertise
                            </p>

                            <h2 className="max-w-3xl text-4xl font-[450] leading-[0.98] tracking-[-0.045em] text-white md:text-6xl">
                                Tools are useful. Knowing when to use them matters more.
                            </h2>
                        </div>

                        <p className="max-w-md self-end text-sm leading-7 text-white/40">
                            A practical stack built around the problems I solve, rather than
                            a list of every technology I've touched.
                        </p>
                    </div>
                </Reveal>

                <div className="border-t border-white/10">
                    {expertise.map((category, index) => (
                        <Reveal key={category.number} delay={index * 0.05}>
                            <div className="grid gap-8 border-b border-white/10 py-10 md:grid-cols-[80px_0.8fr_1fr] md:py-12">
                                <span className="font-mono text-xs text-white/20">
                                    {category.number}
                                </span>

                                <div>
                                    <h3 className="text-2xl font-[450] tracking-[-0.03em] text-white">
                                        {category.title}
                                    </h3>
                                </div>

                                <div>
                                    <p className="max-w-xl text-sm leading-7 text-white/40">
                                        {category.description}
                                    </p>

                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {category.technologies.map((technology) => (
                                            <span
                                                key={technology}
                                                className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-white/45 transition-colors hover:border-white/20 hover:text-white"
                                            >
                                                {technology}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechnicalExpertise;