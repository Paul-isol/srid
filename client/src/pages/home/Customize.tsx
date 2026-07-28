import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, Check, Terminal, Code2, Sliders, Layers } from "lucide-react";
import { toast } from "@/components/ui/toast";

const CODE_EXAMPLE = `<script
  class="balindar-agent"
  data-id="agent_998x_prod"
  data-metrics="conversion,retention,churn"
  data-auto-optimize="true"
  src="https://cdn.balindar.ai/v1/widget.js">
</script>`;

export default function Customize() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE_EXAMPLE);
    setCopied(true);
    toast.add({
      type: "success",
      title: "Copied!",
      description: "Code snippet copied to clipboard.",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="careers" className="py-28 md:py-36 px-6 sm:px-12 max-w-7xl mx-auto border-t border-neutral-900">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16"
      >
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs font-semibold uppercase tracking-wider">
            <Code2 className="w-3.5 h-3.5 text-white" />
            <span>Developer-First Platform</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.1]">
            Customizable & Extensible
          </h2>
        </div>
        <div className="lg:col-span-7">
          <p className="text-neutral-400 text-base sm:text-lg leading-relaxed max-w-xl">
            Embed Balindar agents into any website or app with a single line of script. Build custom metric handlers, webhooks, and custom UI themes effortlessly.
          </p>
        </div>
      </motion.div>

      {/* Code Snippet & Interactive Mockup Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
        className="bg-[#0b0b0e] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Window Bar Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800/90 bg-neutral-950/80">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-neutral-700 inline-block" />
            <span className="w-3 h-3 rounded-full bg-neutral-700 inline-block" />
            <span className="w-3 h-3 rounded-full bg-neutral-700 inline-block" />
            <span className="ml-4 text-xs font-mono text-neutral-400 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-neutral-300" /> embed-snippet.html
            </span>
          </div>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1 rounded bg-neutral-900 border border-neutral-800 hover:border-neutral-600 text-xs font-mono text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Code</span>
              </>
            )}
          </button>
        </div>

        {/* Feature Cards Grid above Code */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-neutral-950/40">
          <div className="bg-neutral-900/60 border border-neutral-800 p-5 rounded-xl space-y-2 hover:border-neutral-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center text-white mb-3">
              <Sliders className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white">Custom Thresholds</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Define target metric thresholds. AI adapts conversation flows dynamically.
            </p>
          </div>

          <div className="bg-neutral-900/60 border border-neutral-800 p-5 rounded-xl space-y-2 hover:border-neutral-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center text-white mb-3">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white">Modular Connectors</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Plug into Segment, Mixpanel, Amplitude, or your custom REST endpoints.
            </p>
          </div>

          <div className="bg-neutral-900/60 border border-neutral-800 p-5 rounded-xl space-y-2 hover:border-neutral-700 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-neutral-800 flex items-center justify-center text-white mb-3">
              <Code2 className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-bold text-white">Webhooks & Events</h4>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Receive real-time JSON webhooks on key metric conversion triggers.
            </p>
          </div>
        </div>

        {/* Code Block Display */}
        <div className="border-t border-neutral-800/90 bg-black/90 p-6 md:p-8 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-neutral-300">
          <div className="space-y-2">
            <div className="flex gap-4">
              <span className="text-neutral-600 select-none">01</span>
              <span>
                &lt;<span className="text-rose-400">script</span>
              </span>
            </div>
            <div className="flex gap-4">
              <span className="text-neutral-600 select-none">02</span>
              <span className="pl-4 text-emerald-300">
                class=<span className="text-amber-200">"balindar-agent"</span>
              </span>
            </div>
            <div className="flex gap-4">
              <span className="text-neutral-600 select-none">03</span>
              <span className="pl-4 text-emerald-300">
                data-id=<span className="text-amber-200">"agent_998x_prod"</span>
              </span>
            </div>
            <div className="flex gap-4">
              <span className="text-neutral-600 select-none">04</span>
              <span className="pl-4 text-emerald-300">
                data-metrics=<span className="text-amber-200">"conversion,retention,churn"</span>
              </span>
            </div>
            <div className="flex gap-4">
              <span className="text-neutral-600 select-none">05</span>
              <span className="pl-4 text-emerald-300">
                data-auto-optimize=<span className="text-amber-200">"true"</span>
              </span>
            </div>
            <div className="flex gap-4">
              <span className="text-neutral-600 select-none">06</span>
              <span className="pl-4 text-emerald-300">
                src=<span className="text-amber-200">"https://cdn.balindar.ai/v1/widget.js"</span>&gt;
              </span>
            </div>
            <div className="flex gap-4">
              <span className="text-neutral-600 select-none">07</span>
              <span>
                &lt;/<span className="text-rose-400">script</span>&gt;
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}