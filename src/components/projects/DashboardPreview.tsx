const DashboardPreview = () => {
    return (
        <div className="relative overflow-hidden border border-white/10 bg-[#101010]">
            <div className="grid aspect-[16/9] grid-cols-[110px_1fr] sm:grid-cols-[150px_1fr]">
                {/* Sidebar */}
                <aside className="border-r border-white/10 p-3 sm:p-5">
                    <div className="mb-8 h-4 w-16 rounded bg-white/10" />

                    <div className="space-y-3">
                        <div className="h-2 w-full rounded bg-white/10" />
                        <div className="h-2 w-4/5 rounded bg-white/5" />
                        <div className="h-2 w-3/4 rounded bg-white/5" />
                        <div className="h-2 w-full rounded bg-white/5" />
                    </div>

                    <div className="mt-10 space-y-3">
                        <div className="h-2 w-3/4 rounded bg-white/5" />
                        <div className="h-2 w-full rounded bg-white/5" />
                    </div>
                </aside>

                {/* Dashboard */}
                <div className="p-4 sm:p-7">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="h-4 w-28 rounded bg-white/10" />
                            <div className="mt-2 h-2 w-20 rounded bg-white/5" />
                        </div>

                        <div className="h-7 w-20 rounded border border-white/10" />
                    </div>

                    {/* Stats */}
                    <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
                        {["$24.8k", "1,284", "84.2%"].map((value) => (
                            <div
                                key={value}
                                className="border border-white/10 p-3 sm:p-4"
                            >
                                <p className="text-[9px] text-white/30">
                                    Metric
                                </p>

                                <p className="mt-2 text-sm text-white/80 sm:text-lg">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Chart */}
                    <div className="mt-4 border border-white/10 p-4 sm:mt-5 sm:p-6">
                        <div className="flex h-32 items-end gap-2 sm:h-44">
                            {[35, 55, 42, 70, 48, 82, 65, 92, 76, 100].map(
                                (height, index) => (
                                    <div
                                        key={index}
                                        className="flex-1 bg-white/[0.08]"
                                        style={{ height: `${height}%` }}
                                    />
                                ),
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPreview;