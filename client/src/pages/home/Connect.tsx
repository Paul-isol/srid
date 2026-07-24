import { Linkedin, Twitter } from "@/components/icons/Icons";
import { Check } from "lucide-react";

export default function Connect() {
  return (
    <section id="community" className="py-24 px-6 sm:px-12 max-w-7xl mx-auto border-t border-neutral-900 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase mb-16">
          Connect
        </h2>

        {/* Integration Badges Row */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 max-w-4xl mx-auto">
          {/* Left Badge: G+ */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-lg sm:text-xl font-bold text-neutral-300 hover:border-neutral-600 transition-colors shadow-lg cursor-pointer">
            G+
          </div>

          {/* Left Badge: Twitter */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:border-neutral-600 transition-colors shadow-lg cursor-pointer">
            <Twitter className="w-7 h-7" />
          </div>

          {/* Central Integration Card */}
          <div className="w-64 sm:w-72 bg-[#0c0c0e] border border-neutral-800 rounded-sm p-6 shadow-2xl flex flex-col items-center space-y-6 relative group">
            {/* Window Dots Header */}
            <div className="w-full flex items-center justify-between border-b border-neutral-800/80 pb-3">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-neutral-700" />
                <span className="w-2 h-2 rounded-full bg-neutral-700" />
                <span className="w-2 h-2 rounded-full bg-neutral-700" />
              </div>
              <div className="w-4 h-4 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-white" />
              </div>
            </div>

            {/* Central Badge */}
            <div className="relative w-20 h-20 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
              <Twitter className="w-8 h-8 text-white" />
              <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                <Check className="w-3 h-3 stroke-[3]" />
              </div>
            </div>

            <span className="text-xs font-medium tracking-wide text-neutral-400">
              Integrate...
            </span>
          </div>

          {/* Right Badge: LinkedIn */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:border-neutral-600 transition-colors shadow-lg cursor-pointer">
            <Linkedin className="w-7 h-7" />
          </div>

          {/* Right Badge: Twitter 2 */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-300 hover:border-neutral-600 transition-colors shadow-lg cursor-pointer">
            <Twitter className="w-7 h-7" />
          </div>
        </div>
      </section>
  );
}