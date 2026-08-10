const MobilePreview = () => {
    return (
        <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden border border-white/10 bg-[#101010]">
            <div className="absolute h-72 w-72 rounded-full bg-blue-500/[0.04] blur-3xl" />

            {/* Back phone */}
            <div className="absolute left-[34%] top-1/2 w-36 -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] rounded-[28px] border border-white/15 bg-[#080808] p-2 opacity-50">
                <div className="aspect-[9/18] overflow-hidden rounded-[22px] border border-white/10 bg-[#151515] p-3">
                    <div className="h-3 w-12 rounded bg-white/10" />

                    <div className="mt-6 aspect-square bg-white/[0.05]" />

                    <div className="mt-4 h-3 w-3/4 rounded bg-white/10" />
                    <div className="mt-2 h-2 w-1/2 rounded bg-white/5" />
                </div>
            </div>

            {/* Main phone */}
            <div className="relative z-10 w-40 rounded-[30px] border border-white/20 bg-[#080808] p-2 shadow-2xl shadow-black/60">
                <div className="aspect-[9/18] overflow-hidden rounded-[24px] border border-white/10 bg-[#151515] p-4">
                    <div className="flex items-center justify-between">
                        <span className="text-[8px] text-white/50">
                            Store
                        </span>

                        <div className="h-4 w-4 rounded-full bg-white/10" />
                    </div>

                    <div className="mt-6 aspect-[4/5] bg-white/[0.05]" />

                    <div className="mt-4 h-3 w-3/4 rounded bg-white/10" />
                    <div className="mt-2 h-2 w-1/2 rounded bg-white/5" />

                    <div className="mt-5 h-9 rounded-full bg-white/10" />
                </div>
            </div>

            {/* Labels */}
            <span className="absolute left-[12%] top-1/4 text-[9px] uppercase tracking-[0.2em] text-white/25">
                Gesture-driven UI
            </span>

            <span className="absolute bottom-1/4 right-[12%] text-[9px] uppercase tracking-[0.2em] text-white/25">
                API Integration
            </span>
        </div>
    );
};

export default MobilePreview;