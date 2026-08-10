const Hero = () => {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center overflow-hidden px-6 pt-10 md:px-10"
        >
            {/* Background glow */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute right-[10%] top-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />
            </div>

            <div className="relative mx-auto w-full max-w-7xl">
                <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                    {/* Content */}
                    <div>
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />

                            <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                                Frontend Engineer
                            </span>

                            <span className="hidden h-px w-12 bg-white/10 sm:block" />

                            <span className="hidden text-xs text-white/35 sm:block">
                                Available for opportunities
                            </span>
                        </div>

                        <h1 className="max-w-4xl text-[3.25rem] font-[450] leading-[0.94] tracking-[-0.045em]text-white sm:text-6xl md:text-7xl lg:text-[6rem]">
                            I build interfaces that feel{" "}
                            <span className="text-white">simple</span> — and{" "}
                            <span className="text-white/40">systems that scale.</span>
                        </h1>

                        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] tracking-wide text-white/35">
                            <span>React</span>
                            <span className="text-white/15">·</span>

                            <span>Next.js</span>
                            <span className="text-white/15">·</span>

                            <span>TypeScript</span>
                            <span className="text-white/15">·</span>

                            <span>TanStack Query</span>
                            <span className="text-white/15">·</span>

                            <span>Zustand</span>
                            <span className="text-white/15">·</span>

                            <span>Node.js</span>
                            <span className="text-white/15">·</span>

                            <span>PostgreSQL</span>
                        </div>

                        <div className="mt-10 flex items-center gap-3">
                            <a
                                href="#work"
                                className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.03]"
                            >
                                View my work
                            </a>

                            <a
                                href="#contact"
                                className="rounded-full border border-white/10 px-5 py-3 text-sm text-white/70 transition-colors hover:border-white/20 hover:text-white"
                            >
                                Get in touch
                            </a>
                        </div>
                    </div>

                    {/* Visual */}
                    <div className="relative hidden min-h-105 lg:block">
                        <div className="absolute inset-0 rounded-full bg-blue-500/5 blur-3xl" />

                        <div className="absolute right-0 top-1/2 w-full max-w-lg -translate-y-1/2">
                            <div className="relative aspect-square overflow-hidden rounded-full border border-white/10 bg-white/1.5">
                                <div className="absolute inset-10 rounded-full border border-white/10" />

                                <div className="absolute inset-20 rounded-full border border-white/[0.07]" />

                                <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_40px_10px_rgba(255,255,255,0.15)]" />

                                <div className="absolute left-1/2 top-1/2 h-px w-[80%] -translate-x-1/2 bg-linear-to-r from-transparent via-white/20 to-transparent" />

                                <div className="absolute left-1/2 top-1/2 h-[80%] w-px -translate-y-1/2 bg-linear-to-b from-transparent via-white/10 to-transparent" />

                                <div className="absolute left-[18%] top-[28%] text-[10px] uppercase tracking-[0.25em] text-white/25">
                                    React
                                </div>

                                <div className="absolute bottom-[25%] right-[15%] text-[10px] uppercase tracking-[0.25em] text-white/25">
                                    TypeScript
                                </div>

                                <div className="absolute bottom-[40%] left-[20%] text-[10px] uppercase tracking-[0.25em] text-white/20">
                                    Systems
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-12 left-0 hidden items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/25 md:flex">
                    <span className="h-8 w-px bg-white/15" />
                    Scroll to explore
                </div>
            </div>
        </section>
    );
};

export default Hero;