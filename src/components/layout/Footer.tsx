const Footer = () => {
    return (
        <footer className="border-t border-white/10 px-6 py-8 md:px-10">
            <div className="mx-auto flex max-w-7xl flex-col gap-5 text-xs text-white/25 sm:flex-row sm:items-center sm:justify-between">
                <p>
                    © {new Date().getFullYear()} Youssef Elkholy
                </p>

                <div className="flex items-center gap-5">
                    <span>Frontend Engineer</span>

                    <a
                        href="#"
                        className="transition-colors hover:text-white/60"
                    >
                        Back to top ↑
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;