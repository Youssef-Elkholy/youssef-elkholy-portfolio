import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-6 text-white">
            <div className="text-center">
                <p className="mb-4 font-mono text-xs text-white/25">
                    404
                </p>

                <h1 className="text-5xl font-[450] tracking-[-0.05em]">
                    Page not found.
                </h1>

                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/40">
                    The page you're looking for doesn't exist or may have
                    moved somewhere else.
                </p>

                <Link
                    href="/"
                    className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-xs font-medium text-black transition-transform hover:scale-[1.03]"
                >
                    Back home
                </Link>
            </div>
        </main>
    );
}