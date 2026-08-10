type BrowserPreviewProps = {
    image: string;
    title: string;
};

const BrowserPreview = ({
    image,
    title,
}: BrowserPreviewProps) => {
    return (
        <div className="group/browser relative overflow-hidden border border-white/10 bg-[#101010] transition-colors duration-500 hover:border-white/20">            {/* Browser Header */}
            <div className="flex h-10 items-center border-b border-white/10 px-4">
                <div className="flex gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/10" />
                </div>

                <div className="mx-auto hidden h-5 w-1/3 rounded-full border border-white/5 bg-white/[0.02] sm:block" />
            </div>

            {/* Browser Content */}
            <div className="relative aspect-[16/9] overflow-hidden bg-[#151515] transition-transform duration-700 ease-out group-hover/browser:scale-[1.01]">                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-transparent opacity-50 transition-opacity duration-500 group-hover/browser:opacity-100" />
                {/* Temporary project representation */}
                <div className="absolute inset-8 flex flex-col justify-between border border-white/5 p-5 sm:inset-12 sm:p-8">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-white/70">
                            {title}
                        </span>

                        <div className="flex gap-2">
                            <span className="h-2 w-8 rounded-full bg-white/10" />
                            <span className="h-2 w-8 rounded-full bg-white/10" />
                        </div>
                    </div>

                    <div>
                        <div className="h-5 w-1/2 rounded bg-white/10 sm:h-8" />
                        <div className="mt-3 h-3 w-1/3 rounded bg-white/5" />

                        <div className="mt-8 grid grid-cols-3 gap-3">
                            <div className="aspect-square bg-white/[0.04]" />
                            <div className="aspect-square bg-white/[0.03]" />
                            <div className="aspect-square bg-white/[0.02]" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BrowserPreview;