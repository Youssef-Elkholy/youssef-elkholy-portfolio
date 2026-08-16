"use client";

import { useState } from "react";
import { methodologySteps } from "@/data/methodology";
import Reveal from "@/components/ui/Reveal";

const Methodology = () => {
    const [activeStep, setActiveStep] = useState(0);

    const activeItem = methodologySteps[activeStep];

    return (
        <section
            id="methodology"
            className="border-t border-white/10 px-6 py-10 md:px-10 md:py-10"
        >
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <div className="mb-20 grid gap-8 lg:grid-cols-[1fr_0.7fr]">
                        <div>
                            <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-white/30">
                                How I Think
                            </p>

                            <h2 className="max-w-3xl text-4xl font-[450] leading-[0.98] tracking-[-0.045em] text-white md:text-6xl">
                                Good interfaces start with good thinking.
                            </h2>
                        </div>

                        <p className="max-w-md self-end text-sm leading-7 text-white/40">
                            I approach frontend development as a product and engineering
                            problem — not just a collection of components and screens.
                        </p>
                    </div>
                </Reveal>

                <div className="grid border-t border-white/10 lg:grid-cols-[1fr_0.8fr]">
                    {/* Steps */}
                    <div>
                        {methodologySteps.map((step, index) => {
                            const isActive = activeStep === index;

                            return (
                                <button
                                    key={step.number}
                                    type="button"
                                    onMouseEnter={() => setActiveStep(index)}
                                    onFocus={() => setActiveStep(index)}
                                    onClick={() => setActiveStep(index)}
                                    className="group relative flex w-full items-start gap-5 border-b border-white/10 py-7 text-left md:gap-8 md:py-9"
                                >
                                    {/* Active indicator */}
                                    <span
                                        className={`absolute left-0 top-0 h-full w-px transition-all duration-500 ${isActive ? "bg-white" : "bg-transparent"
                                            }`}
                                    />

                                    <span
                                        className={`w-8 shrink-0 font-mono text-xs transition-colors duration-300 ${isActive ? "text-white/60" : "text-white/20"
                                            }`}
                                    >
                                        {step.number}
                                    </span>

                                    <div>
                                        <h3
                                            className={`text-2xl font-[450] tracking-[-0.03em] transition-colors duration-300 md:text-3xl ${isActive ? "text-white" : "text-white/35"
                                                }`}
                                        >
                                            {step.title}
                                        </h3>

                                        <p
                                            className={`mt-3 max-w-xl text-sm leading-6 transition-colors duration-300 ${isActive ? "text-white/45" : "text-white/20"
                                                }`}
                                        >
                                            {step.description}
                                        </p>
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Detail */}
                    <div className="hidden border-l border-white/10 lg:block">
                        <div className="sticky top-32 p-10 xl:p-14">
                            <div className="mb-10 flex items-center justify-between">
                                <span className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                                    Principle
                                </span>

                                <span className="font-mono text-xs text-white/20">
                                    {activeItem.number}
                                </span>
                            </div>

                            <div className="min-h-[220px]">
                                <p className="text-xl font-[450] leading-8 tracking-[-0.02em] text-white/75">
                                    {activeItem.detail}
                                </p>
                            </div>

                            <div className="h-px w-full bg-white/10" />

                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-xs text-white/25">
                                    Frontend Engineering
                                </span>

                                <span className="text-xs text-white/20">
                                    {activeItem.title}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile detail */}
                <div className="border-b border-white/10 lg:hidden">
                    <div className="py-8">
                        <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-white/25">
                            Principle
                        </p>

                        <p className="text-base leading-7 text-white/50">
                            {activeItem.detail}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Methodology;