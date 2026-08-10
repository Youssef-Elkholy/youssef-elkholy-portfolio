"use client";

import { useState } from "react";

const navItems = [
    { label: "Home", href: "#home" },
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Methodology", href: "#methodology" },
    { label: "Contact", href: "#contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const handleNavigation = () => {
        setIsOpen(false);
    };

    return (
        <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-24px)] max-w-5xl -translate-x-1/2">
            <nav className="rounded border border-white/10 bg-black/65 px-4 py-2.5 shadow-2xl shadow-black/20 backdrop-blur-xl">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <a
                        href="#home"
                        onClick={handleNavigation}
                        className="text-sm font-medium tracking-tight text-white"
                    >
                        Youssef Elkholy
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-1 md:flex">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="rounded-full px-3 py-1.5 text-xs text-white/50 transition-colors duration-200 hover:bg-white/5 hover:text-white"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop Resume */}
                    <a
                        href="/Youssef Elkholy_Front End Developer_CV.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white transition-all duration-200 hover:border-white/20 hover:bg-white hover:text-black md:block"
                    >
                        Resume ↗
                    </a>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        aria-label={isOpen ? "Close navigation" : "Open navigation"}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
                    >
                        <span className="text-sm">{isOpen ? "×" : "☰"}</span>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="border-t border-white/10 pt-3 md:hidden">
                        <div className="flex flex-col">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={handleNavigation}
                                    className="border-b border-white/5 px-2 py-3 text-sm text-white/60 transition-colors hover:text-white"
                                >
                                    {item.label}
                                </a>
                            ))}

                            <a
                                href="/resume.pdf"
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