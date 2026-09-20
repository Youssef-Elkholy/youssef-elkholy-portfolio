"use client";

import {
    useMemo,
    useState,
} from "react";

import {
    AnimatePresence,
    motion,
} from "framer-motion";

import ProjectCard from "./ProjectCard";
import { ProjectCategory } from "@/types/project";
import { projects } from "@/data/projects";


const categories = [
    "All",
    "React",
    "Next",
    "React Native & Expo",
    "Node & Postgre SQL"
] as const;

type Category = "All" | ProjectCategory;


const WorkSection = () => {

    const [activeCategory, setActiveCategory] =
        useState<Category>("All");


    const filteredProjects = useMemo(() => {

        if (activeCategory === "All") {
            return projects;
        }

        return projects.filter(
            (project) =>
                project.category === activeCategory
        );

    }, [activeCategory]);


    const featuredProject = filteredProjects.find(
        (project) => project.featured
    );


    const otherProjects = filteredProjects.filter(
        (project) =>
            project.id !== featuredProject?.id
    );


    return (
        <section
            id="work"
            className="
                relative
                px-6
                py-10
                md:px-10
                lg:py-10
            "
        >
            <div className="mx-auto max-w-7xl">

                {/* ==========================================
                    Section Header
                =========================================== */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 30,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        margin: "-100px",
                    }}
                    transition={{
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        flex
                        flex-col
                        gap-8
                        md:flex-row
                        md:items-end
                        md:justify-between
                    "
                >

                    {/* Heading */}

                    <div>

                        <div
                            className="
                                mb-5
                                flex
                                items-center
                                gap-3
                            "
                        >
                            <span
                                className="
                                    h-1.5
                                    w-1.5
                                    rounded-full
                                    bg-emerald-400
                                "
                            />

                            <span
                                className="
                                    text-[10px]
                                    uppercase
                                    tracking-[0.25em]
                                    text-white/30
                                "
                            >
                                Selected Work
                            </span>
                        </div>


                        <h2
                            className="
                                max-w-3xl
                                text-4xl
                                font-[450]
                                leading-[0.95]
                                tracking-[-0.04em]
                                text-white
                                md:text-6xl
                            "
                        >
                            Things I've{" "}
                            <span className="text-white/40">
                                designed
                            </span>{" "}
                            and built.
                        </h2>

                    </div>


                    {/* Description */}

                    <p
                        className="
                            max-w-sm
                            text-sm
                            leading-6
                            text-white/30
                        "
                    >
                        A collection of interfaces, products,
                        and systems I've built across web
                        and mobile.
                    </p>

                </motion.div>


                {/* ==========================================
                    Filters
                =========================================== */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 20,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    viewport={{
                        once: true,
                        margin: "-80px",
                    }}
                    transition={{
                        duration: 0.6,
                        delay: 0.1,
                    }}
                    className="
                        mt-12
                        flex
                        flex-wrap
                        gap-2
                    "
                >

                    {categories.map((category) => {

                        const isActive =
                            activeCategory === category;

                        return (
                            <button
                                key={category}
                                onClick={() =>
                                    setActiveCategory(category)
                                }
                                className={`
                                    relative
                                    rounded-full
                                    border
                                    px-4
                                    py-2
                                    text-[10px]
                                    uppercase
                                    tracking-[0.15em]
                                    transition-colors
                                    duration-300
                                    ${isActive
                                        ? "border-white/20 text-white"
                                        : "border-white/[0.07] text-white/30 hover:border-white/15 hover:text-white/60"
                                    }
                                `}
                            >

                                {isActive && (
                                    <motion.span
                                        layoutId="activeFilter"
                                        className="
                                            absolute
                                            inset-0
                                            -z-10
                                            rounded-full
                                            bg-white/[0.06]
                                        "
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 30,
                                        }}
                                    />
                                )}

                                {category}

                            </button>
                        );
                    })}

                </motion.div>


                {/* ==========================================
                    Projects
                =========================================== */}

                <div className="mt-12">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.length > 0 ? (
                            <>
                                {featuredProject && (
                                    <motion.div
                                        key={`featured-${featuredProject.id}`}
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
                                            y: -20,
                                        }}
                                        transition={{
                                            duration: 0.5,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="mb-5"
                                    >
                                        <ProjectCard
                                            project={featuredProject}
                                            featured
                                        />
                                    </motion.div>
                                )}

                                <motion.div
                                    layout
                                    className="
                    grid
                    gap-5
                    md:grid-cols-2
                "
                                >
                                    {otherProjects.map((project) => (
                                        <ProjectCard
                                            key={project.id}
                                            project={project}
                                        />
                                    ))}
                                </motion.div>
                            </>
                        ) : (
                            <div className="h-100 flex items-center justify-center">
                                <p className="text-xl font-bold uppercase text-gray-400">Projects Comming Soon</p>
                            </div>
                        )}
                    </AnimatePresence>

                </div>


                {/* ==========================================
                    View All
                =========================================== */}

                {/* <motion.div
                    initial={{
                        opacity: 0,
                    }}
                    whileInView={{
                        opacity: 1,
                    }}
                    viewport={{
                        once: true,
                    }}
                    className="
                        mt-16
                        flex
                        justify-center
                    "
                >

                    <button
                        className="
                            group
                            flex
                            items-center
                            gap-3
                            rounded-full
                            border
                            border-white/10
                            px-6
                            py-3
                            text-xs
                            text-white/50
                            transition-all
                            duration-300
                            hover:border-white/20
                            hover:text-white
                        "
                    >

                        View all projects

                        <span
                            className="
                                transition-transform
                                duration-300
                                group-hover:translate-x-1
                            "
                        >
                            →
                        </span>

                    </button>

                </motion.div> */}

            </div>

        </section>
    );
};

export default WorkSection;