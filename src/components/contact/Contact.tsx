import { contactContent } from "@/data/contact";
import Reveal from "@/components/ui/Reveal";

const Contact = () => {
    return (
        <section
            id="contact"
            className="border-t border-white/10 px-6 py-10 md:px-10 md:py-10"
        >
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <div className="grid gap-12 lg:grid-cols-[1fr_0.6fr]">
                        {/* Main CTA */}
                        <div>
                            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-white/30">
                                {contactContent.eyebrow}
                            </p>

                            <h2 className="max-w-4xl text-5xl font-[450] leading-[0.95] tracking-[-0.05em] text-white md:text-7xl lg:text-8xl">
                                {contactContent.title}
                            </h2>

                            <p className="mt-8 max-w-xl text-sm leading-7 text-white/40 md:text-base">
                                {contactContent.description}
                            </p>

                            {/* Email CTA */}
                            <a
                                href={`mailto:${contactContent.email}`}
                                className="group mt-10 inline-flex items-center gap-4 border-b border-white/20 pb-3 text-sm text-white transition-colors hover:border-white"
                            >
                                <span>{contactContent.email}</span>

                                <span className="transition-transform duration-300 group-hover:translate-x-1">
                                    ↗
                                </span>
                            </a>
                        </div>

                        {/* Contact Details */}
                        <div className="flex flex-col justify-end">
                            <div className="border-t border-white/10 pt-6">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                                    Availability
                                </p>

                                <p className="mt-3 text-sm text-white/50">
                                    {contactContent.availability}
                                </p>
                            </div>

                            <div className="mt-10 border-t border-white/10 pt-6">
                                <p className="text-[10px] uppercase tracking-[0.2em] text-white/25">
                                    Connect
                                </p>

                                <div className="mt-4 flex flex-wrap gap-5">
                                    {contactContent.links.map((link) => (
                                        <a
                                            key={link.label}
                                            href={link.href}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm text-white/45 transition-colors hover:text-white"
                                        >
                                            {link.label} ↗
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Contact;