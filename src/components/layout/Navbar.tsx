"use client";

import { useEffect, useState } from "react";

const navItems = [
    { label: "Home", href: "#home" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Methodology", href: "#methodology" },
    { label: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("#home");

    const handleNavigation = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        const sections = navItems
            .map((item) => document.querySelector(item.href))
            .filter(Boolean);

        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio - a.intersectionRatio
                    );

                if (visibleSections.length > 0) {
                    setActiveSection(
                        `#${visibleSections[0].target.id}`
                    );
                }
            },
            {
                root: null,
                rootMargin: "-30% 0px -50% 0px",
                threshold: [0.1, 0.25, 0.5, 0.75],
            }
        );

        sections.forEach((section) => {
            if (section) observer.observe(section);
        });

        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-24px)] max-w-5xl -translate-x-1/2">
            <nav className="rounded-xl border border-white/10 bg-black/65 px-5 py-4.5 shadow-2xl shadow-black/20 backdrop-blur-xl">
                <div className="flex items-center justify-between">

                    {/* Logo */}
                    <a
                        href="#home"
                        onClick={handleNavigation}
                        className="
                            font-bitcount
                            text-2xl
                            tracking-wide
                            text-white!
                            transition-opacity
                            duration-200
                            hover:opacity-80
                        "
                    >
                        Youssef Elkholy
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-2 md:flex">
                        {navItems.map((item) => {
                            const isActive =
                                activeSection === item.href;

                            return (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={handleNavigation}
                                    className={`
                                        rounded-full
                                        px-3
                                        py-1.5
                                        text-sm
                                        transition-all
                                        duration-300
                                        ${isActive
                                            ? "bg-white/10 text-white"
                                            : "text-white/50 hover:bg-white/5 hover:text-white"
                                        }
                                    `}
                                >
                                    {item.label}
                                </a>
                            );
                        })}
                    </div>

                    {/* Desktop Resume */}
                    <a
                        href="/Youssef Elkholy_Front End Developer_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden rounded-full border border-white/10 px-4 py-2 text-sm text-white transition-all duration-200 hover:border-white/20 hover:bg-white hover:text-black md:block"
                    >
                        Resume ↗
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        aria-label={
                            isOpen
                                ? "Close navigation"
                                : "Open navigation"
                        }
                        aria-expanded={isOpen}
                        onClick={() =>
                            setIsOpen((prev) => !prev)
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
                    >
                        <span className="text-sm">
                            {isOpen ? "×" : "☰"}
                        </span>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="border-t border-white/10 pt-3 md:hidden">
                        <div className="flex flex-col">
                            {navItems.map((item) => {
                                const isActive =
                                    activeSection === item.href;

                                return (
                                    <a
                                        key={item.href}
                                        href={item.href}
                                        onClick={handleNavigation}
                                        className={`
                                            border-b
                                            border-white/5
                                            px-2
                                            py-3
                                            text-sm
                                            transition-colors
                                            ${isActive
                                                ? "text-white"
                                                : "text-white/50 hover:text-white"
                                            }
                                        `}
                                    >
                                        {item.label}
                                    </a>
                                );
                            })}

                            <a
                                href="/Youssef Elkholy_Front End Developer_CV.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleNavigation}
                                className="mt-2 px-2 py-3 text-sm text-white"
                            >
                                Resume ↗
                            </a>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Navbar;