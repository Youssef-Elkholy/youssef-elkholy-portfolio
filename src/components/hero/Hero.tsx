"use client";

import {
    motion,
    useReducedMotion,
    type Variants,
} from "framer-motion";

// =====================================================
// Animation Variants
// =====================================================

const containerVariants: Variants = {
    hidden: {},

    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 24,
    },

    visible: {
        opacity: 1,
        y: 0,

        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};


// =====================================================
// Skill Component
// =====================================================

const SkillNode = ({
    name,
    className = "",
}: {
    name: string;
    className?: string;
}) => {
    return (
        <motion.div
            whileHover={{
                scale: 1.08,
            }}
            transition={{
                duration: 0.2,
            }}
            className={`
                absolute
                z-10
                whitespace-nowrap
                rounded-full
                border
                border-white/10
                bg-black/60
                px-3
                py-1.5
                text-[9px]
                uppercase
                tracking-[0.2em]
                text-white/40
                backdrop-blur-md
                transition-all
                duration-300
                hover:border-white/25
                hover:bg-white/[0.06]
                hover:text-white/80
                ${className}
            `}
        >
            <span
                className="
                    mr-2
                    inline-block
                    h-1.5
                    w-1.5
                    rounded-full
                    bg-white/25
                    transition-colors
                    duration-300
                    group-hover:bg-emerald-400/70
                "
            />

            {name}
        </motion.div>
    );
};


// =====================================================
// Hero
// =====================================================

const Hero = () => {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section
            id="home"
            className="
                relative
                flex
                min-h-screen
                items-center
                overflow-hidden
                px-6
                pt-20
                md:px-10
            "
        >

            {/* =================================================
                Background Glow
            ================================================== */}

            <div className="pointer-events-none absolute inset-0">

                <motion.div
                    animate={
                        shouldReduceMotion
                            ? undefined
                            : {
                                scale: [1, 1.1, 1],
                                opacity: [0.35, 0.65, 0.35],
                            }
                    }
                    transition={
                        shouldReduceMotion
                            ? undefined
                            : {
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }
                    }
                    className="
                        absolute
                        right-[10%]
                        top-1/4
                        h-72
                        w-72
                        rounded-full
                        bg-blue-500/10
                        blur-[120px]
                    "
                />

            </div>


            {/* =================================================
                Main Container
            ================================================== */}

            <div className="relative mx-auto w-full max-w-7xl">

                <div
                    className="
                        grid
                        items-center
                        gap-12
                        lg:grid-cols-[1.15fr_0.85fr]
                    "
                >


                    {/* =================================================
                        Content
                    ================================================== */}

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >

                        {/* Availability */}

                        <motion.div
                            variants={itemVariants}
                            className="
                                mb-6
                                flex
                                items-center
                                gap-3
                            "
                        >

                            <span
                                className="
                                    h-2
                                    w-2
                                    rounded-full
                                    bg-emerald-400
                                "
                            />

                            <span
                                className="
                                    text-sm
                                    uppercase
                                    tracking-[0.2em]
                                    text-white/45
                                "
                            >
                                Frontend Engineer
                            </span>

                            <span
                                className="
                                    hidden
                                    h-px
                                    w-12
                                    bg-white/10
                                    sm:block
                                "
                            />

                            <span
                                className="
                                    hidden
                                    text-sm
                                    text-white/35
                                    sm:block
                                "
                            >
                                Available for opportunities
                            </span>

                        </motion.div>


                        {/* =================================================
                            Heading
                        ================================================== */}

                        <motion.h1
                            variants={itemVariants}
                            className="
                                max-w-4xl
                                text-[3.25rem]
                                font-[450]
                                leading-[0.94]
                                tracking-[-0.045em]
                                text-white
                                sm:text-6xl
                                md:text-7xl
                                lg:text-[6rem]
                            "
                        >
                            I build interfaces that feel{" "}

                            <span className="text-white">
                                simple
                            </span>

                            {" "}— and{" "}

                            <span className="text-white/40">
                                systems that scale.
                            </span>

                        </motion.h1>


                        {/* =================================================
                            Technologies
                        ================================================== */}

                        <motion.div
                            variants={itemVariants}
                            className="
                                mt-8
                                flex
                                flex-wrap
                                items-center
                                gap-x-3
                                gap-y-2
                                text-[14px]
                                font-bold
                                tracking-wide
                                text-white/55
                            "
                        >

                            <span>React.js</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>Next.js</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>TypeScript</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>React Native (Expo)</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>TanStack Query</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>Zustand</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>React Hook Form</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>Node.js</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>PostgreSQL</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>Git & GitHub</span>

                            <span className="text-white/15">
                                ·
                            </span>

                            <span>Figma & Adobe XD</span>

                        </motion.div>


                        {/* =================================================
                            CTA
                        ================================================== */}

                        <motion.div
                            variants={itemVariants}
                            className="
                                mt-10
                                flex
                                items-center
                                gap-3
                            "
                        >

                            <a
                                href="#work"
                                className="
                                    rounded-full
                                    bg-white
                                    px-5
                                    py-3
                                    text-sm
                                    font-medium
                                    text-black
                                    transition-transform
                                    hover:scale-[1.03]
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-white/50
                                "
                            >
                                View my work
                            </a>


                            <a
                                href="#contact"
                                className="
                                    rounded-full
                                    border
                                    border-white/10
                                    px-5
                                    py-3
                                    text-sm
                                    text-white/70
                                    transition-colors
                                    hover:border-white/20
                                    hover:text-white
                                    focus-visible:outline-none
                                    focus-visible:ring-2
                                    focus-visible:ring-white/30
                                "
                            >
                                Get in touch
                            </a>

                        </motion.div>

                    </motion.div>


                    {/* =================================================
                        Interactive Visual
                    ================================================== */}

                    {/* Visual */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.9,
                            x: 30,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            x: 0,
                        }}
                        transition={{
                            duration: 1.2,
                            delay: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative hidden min-h-105 lg:block"
                    >
                        {/* Ambient Glow */}
                        <motion.div
                            animate={
                                shouldReduceMotion
                                    ? undefined
                                    : {
                                        scale: [1, 1.12, 1],
                                        opacity: [0.25, 0.5, 0.25],
                                    }
                            }
                            transition={
                                shouldReduceMotion
                                    ? undefined
                                    : {
                                        duration: 7,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }
                            }
                            className="
            absolute
            inset-[15%]
            rounded-full
            bg-blue-500/10
            blur-[100px]
        "
                        />

                        <div className="absolute right-0 top-1/2 w-full max-w-lg -translate-y-1/2">
                            <div className="relative aspect-square">

                                {/* =====================================
                ROTATING ORBITS
            ====================================== */}

                                {/* Outer Orbit */}
                                <motion.div
                                    animate={
                                        shouldReduceMotion
                                            ? undefined
                                            : { rotate: 360 }
                                    }
                                    transition={
                                        shouldReduceMotion
                                            ? undefined
                                            : {
                                                duration: 45,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }
                                    }
                                    className="
                    absolute
                    inset-0
                    rounded-full
                    border
                    border-white/[0.06]
                "
                                />

                                {/* Middle Orbit */}
                                <motion.div
                                    animate={
                                        shouldReduceMotion
                                            ? undefined
                                            : { rotate: -360 }
                                    }
                                    transition={
                                        shouldReduceMotion
                                            ? undefined
                                            : {
                                                duration: 32,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }
                                    }
                                    className="
                    absolute
                    inset-[14%]
                    rounded-full
                    border
                    border-white/[0.08]
                "
                                />

                                {/* Inner Orbit */}
                                <motion.div
                                    animate={
                                        shouldReduceMotion
                                            ? undefined
                                            : { rotate: 360 }
                                    }
                                    transition={
                                        shouldReduceMotion
                                            ? undefined
                                            : {
                                                duration: 22,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }
                                    }
                                    className="
                    absolute
                    inset-[28%]
                    rounded-full
                    border
                    border-white/10
                "
                                />

                                {/* =====================================
                ROTATING ORBIT DOTS
            ====================================== */}

                                {/* Outer dot */}
                                <motion.div
                                    animate={
                                        shouldReduceMotion
                                            ? undefined
                                            : { rotate: 360 }
                                    }
                                    transition={
                                        shouldReduceMotion
                                            ? undefined
                                            : {
                                                duration: 45,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }
                                    }
                                    className="
                    absolute
                    inset-0
                    rounded-full
                "
                                >
                                    <span
                                        className="
                        absolute
                        left-1/2
                        top-0
                        h-2
                        w-2
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        bg-white/60
                        shadow-[0_0_18px_rgba(255,255,255,0.4)]
                    "
                                    />
                                </motion.div>

                                {/* Middle dot */}
                                <motion.div
                                    animate={
                                        shouldReduceMotion
                                            ? undefined
                                            : { rotate: -360 }
                                    }
                                    transition={
                                        shouldReduceMotion
                                            ? undefined
                                            : {
                                                duration: 32,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }
                                    }
                                    className="
                    absolute
                    inset-[14%]
                    rounded-full
                "
                                >
                                    <span
                                        className="
                        absolute
                        right-0
                        top-1/2
                        h-1.5
                        w-1.5
                        translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        bg-blue-300/50
                        shadow-[0_0_14px_rgba(96,165,250,0.35)]
                    "
                                    />
                                </motion.div>

                                {/* Inner dot */}
                                <motion.div
                                    animate={
                                        shouldReduceMotion
                                            ? undefined
                                            : { rotate: 360 }
                                    }
                                    transition={
                                        shouldReduceMotion
                                            ? undefined
                                            : {
                                                duration: 22,
                                                repeat: Infinity,
                                                ease: "linear",
                                            }
                                    }
                                    className="
                    absolute
                    inset-[28%]
                    rounded-full
                "
                                >
                                    <span
                                        className="
                        absolute
                        bottom-0
                        left-1/2
                        h-1.5
                        w-1.5
                        -translate-x-1/2
                        translate-y-1/2
                        rounded-full
                        bg-emerald-300/50
                        shadow-[0_0_14px_rgba(52,211,153,0.3)]
                    "
                                    />
                                </motion.div>

                                {/* =====================================
                STATIC SKILLS
            ====================================== */}

                                {/* React */}
                                <SkillNode
                                    name="React"
                                    className="
                    left-[18%]
                    top-[22%]
                "
                                />

                                {/* Next.js */}
                                <SkillNode
                                    name="Next.js"
                                    className="
                    right-[12%]
                    top-[30%]
                "
                                />

                                {/* TypeScript */}
                                <SkillNode
                                    name="TypeScript"
                                    className="
                    right-[4%]
                    bottom-[28%]
                "
                                />

                                {/* Node.js */}
                                <SkillNode
                                    name="Node.js"
                                    className="
                    left-[10%]
                    bottom-[25%]
                "
                                />

                                {/* PostgreSQL */}
                                <SkillNode
                                    name="PostgreSQL"
                                    className="
                    left-[40%]
                    bottom-[7%]
                "
                                />

                                {/* Zustand */}
                                <SkillNode
                                    name="Zustand"
                                    className="
                    right-[38%]
                    top-[8%]
                "
                                />

                                {/* TanStack */}
                                <SkillNode
                                    name="TanStack Query"
                                    className="
                    left-[3%]
                    top-[47%]
                "
                                />

                                {/* =====================================
                CENTER
            ====================================== */}

                                <div
                                    className="
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                "
                                >
                                    <motion.div
                                        animate={
                                            shouldReduceMotion
                                                ? undefined
                                                : {
                                                    scale: [1, 1.2, 1],
                                                    opacity: [0.7, 1, 0.7],
                                                }
                                        }
                                        transition={
                                            shouldReduceMotion
                                                ? undefined
                                                : {
                                                    duration: 2.5,
                                                    repeat: Infinity,
                                                    ease: "easeInOut",
                                                }
                                        }
                                        className="
                        h-3
                        w-3
                        rounded-full
                        bg-white
                        shadow-[0_0_50px_15px_rgba(255,255,255,0.15)]
                    "
                                    />

                                    <div
                                        className="
                        absolute
                        -inset-10
                        rounded-full
                        border
                        border-white/[0.04]
                    "
                                    />
                                </div>

                                {/* Crosshair */}
                                <div
                                    className="
                    pointer-events-none
                    absolute
                    left-1/2
                    top-1/2
                    h-px
                    w-full
                    -translate-x-1/2
                    bg-linear-to-r
                    from-transparent
                    via-white/[0.08]
                    to-transparent
                "
                                />

                                <div
                                    className="
                    pointer-events-none
                    absolute
                    left-1/2
                    top-1/2
                    h-full
                    w-px
                    -translate-y-1/2
                    bg-linear-to-b
                    from-transparent
                    via-white/[0.06]
                    to-transparent
                "
                                />
                            </div>
                        </div>
                    </motion.div>

                </div>


                {/* =================================================
                    Scroll Indicator
                ================================================== */}

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 10,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        duration: 0.6,
                        delay: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                        absolute
                        bottom-12
                        left-0
                        hidden
                        items-center
                        gap-3
                        text-[10px]
                        uppercase
                        tracking-[0.25em]
                        text-white/25
                        md:flex
                    "
                >

                    <span className="h-8 w-px bg-white/15" />

                    Scroll to explore

                </motion.div>

            </div>

        </section>
    );
};

export default Hero;