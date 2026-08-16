"use client";

import { Project } from "@/types/project";
import { motion } from "framer-motion";

type ProjectCardProps = {
    project: Project;
    featured?: boolean;
};

const ProjectCard = ({
    project,
    featured = false,
}: ProjectCardProps) => {
    return (
        <motion.article
            layout
            initial={{
                opacity: 0,
                y: 30,
            }}
            animate={{
                opacity: 1,
                y: 0,
            }}
            exit={{
                opacity: 0,
                scale: 0.96,
            }}
            transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={{
                y: -6,
            }}
            className={`
                group
                relative
                overflow-hidden
                rounded-2xl
                border
                border-white/[0.08]
                bg-white/[0.025]
                ${featured ? "lg:col-span-2" : ""}
            `}
        >
            {/* Project Preview */}
            <div
                className={`
                    relative
                    overflow-hidden
                    ${featured
                        ? "aspect-[16/8]"
                        : "aspect-[16/10]"
                    }
                `}
            >
                {/* Image */}
                <motion.img
                    src={project.image}
                    alt={project.title}
                    whileHover={{
                        scale: 1.04,
                    }}
                    transition={{
                        duration: 0.6,
                        ease: "easeOut",
                    }}
                    className="
                        h-full
                        w-full
                        object-cover
                        opacity-90
                        transition-opacity
                        duration-500
                        group-hover:opacity-100
                    "
                />

                {/* Image Overlay */}
                <div
                    className="
                        absolute
                        inset-0
                        bg-linear-to-t
                        from-black/80
                        via-black/10
                        to-transparent
                    "
                />

                {/* Open Project */}
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.8,
                    }}
                    whileHover={{
                        opacity: 1,
                        scale: 1,
                    }}
                    className="
                        absolute
                        right-5
                        top-5
                        flex
                        h-10
                        w-10
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-white/10
                        bg-black/40
                        text-white
                        backdrop-blur-md
                    "
                >
                    ↗
                </motion.div>
            </div>

            {/* Content */}
            <div className="p-6">

                {/* Category */}
                <div className="mb-3 flex items-center gap-2">
                    <span
                        className="
                            h-2.5
                            w-2.5
                            rounded-full
                            bg-emerald-400/70
                        "
                    />

                    <span
                        className="
                            text-[12px]
                            uppercase
                            tracking-[0.2em]
                            text-white/35
                        "
                    >
                        {project.category}
                    </span>
                </div>

                {/* Title */}
                <div className="flex items-start justify-between gap-4">

                    <h3
                        className="
                            text-xl
                            font-medium
                            tracking-tight
                            text-white
                        "
                    >
                        {project.title}
                    </h3>

                    {featured && (
                        <span
                            className="
                                rounded-full
                                border
                                border-white/10
                                px-2.5
                                py-1
                                text-[9px]
                                uppercase
                                tracking-[0.15em]
                                text-white/30
                            "
                        >
                            Featured
                        </span>
                    )}
                </div>

                {/* Description */}
                <p
                    className="
                        mt-3
                        max-w-5xl
                        text-sm
                        leading-6
                        text-white/35
                    "
                >
                    {project.description}
                </p>

                {/* Technologies */}
                <div
                    className="
                        mt-6
                        flex
                        flex-wrap
                        gap-2
                    "
                >
                    {project.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="
                                rounded-full
                                border
                                border-white/[0.07]
                                px-2.5
                                py-1
                                text-[9px]
                                uppercase
                                tracking-[0.12em]
                                text-white/30
                            "
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div
                    className="
                        mt-6
                        flex
                        items-center
                        gap-10
                    "
                >
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="
                                text-md
                                font-bold
                                text-white/80
                                transition-colors
                                hover:text-white
                            "
                        >
                            Live Demo ↗
                        </a>
                    )}

                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="
                                text-md
                                font-bold
                                text-white/80
                                transition-colors
                                hover:text-white
                            "
                        >
                            GitHub ↗
                        </a>
                    )}
                </div>

            </div>
        </motion.article>
    );
};

export default ProjectCard;