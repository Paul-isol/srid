import { ArrowUp, Plus } from "lucide-react";

export default function Customize() {
  return (
    <section id="careers" className="py-24 px-6 sm:px-12 max-w-7xl mx-auto border-t border-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
              Customizable
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-neutral-400 text-base sm:text-lg leading-relaxed max-w-xl">
              Create your own connector and use Balindar technology on your own website.
            </p>
          </div>
        </div>

        {/* Code Snippet & UI Connector Container */}
        <div className="bg-[#0c0c0e] border border-neutral-800 rounded-sm shadow-2xl overflow-hidden">
          {/* Window Bar Header */}
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-neutral-800/80 bg-neutral-950/60">
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-neutral-700 inline-block" />
          </div>

          {/* Connectors Visual Mockup Area */}
          <div className="p-8 grid grid-cols-1 md:grid-cols-12 gap-6 relative">
            <div className="md:col-span-4 bg-neutral-900/40 border border-neutral-800 p-8 rounded-sm flex items-center justify-center min-h-[160px]">
              <div className="w-14 h-14 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 shadow-md">
                <Plus className="w-6 h-6" />
              </div>
            </div>

            <div className="md:col-span-4 bg-neutral-900/40 border border-neutral-800 p-8 rounded-sm min-h-[160px]" />

            <div className="md:col-span-4 bg-neutral-900/40 border border-neutral-800 p-8 rounded-sm flex items-center justify-center min-h-[160px] relative">
              <div className="w-14 h-14 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 shadow-md">
                <ArrowUp className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Code Editor Block */}
          <div className="border-t border-neutral-800 bg-neutral-950/90 p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-neutral-400">
            <div className="space-y-2">
              <div className="flex gap-4">
                <span className="text-neutral-600 select-none">01</span>
                <span className="text-neutral-300">
                  &lt;<span className="text-neutral-200 font-semibold">script</span> class=<span className="text-neutral-400">"text"</span> data-id=<span className="text-neutral-400">"20nc_pmy"</span> data-if=<span className="text-neutral-400">"http"</span> data-version=<span className="text-neutral-400">"1.3"</span> type=<span className="text-neutral-400">"text/javascript"</span>&gt;
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-600 select-none">02</span>
                <span className="text-neutral-400">
                  (01, n, l, window.Ifn002Xconnector0101ProcessInit (argument, 01, n, l));
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-600 select-none">03</span>
                <span className="text-neutral-400">(01, n, l());</span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-600 select-none">04</span>
                <span className="text-neutral-400">
                  (func1.set(document.createElement("script"), type="text/javascript", async=true));
                </span>
              </div>
              <div className="flex gap-4">
                <span className="text-neutral-600 select-none">05</span>
                <span className="text-neutral-400">
                  var script = (location.href.match(/^https:\/\/[094connector.ai/Component.mJS);
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}