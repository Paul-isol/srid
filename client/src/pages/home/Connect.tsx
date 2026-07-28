import { motion } from "framer-motion";
import { Linkedin, Twitter } from "@/components/icons/Icons";
import { Check, Cpu, Database, Globe, Network, ShieldCheck } from "lucide-react";

const INTEGRATIONS = [
  { id: "analytics", name: "Google Cloud", icon: Globe, status: "Connected" },
  { id: "twitter", name: "X / Twitter", icon: Twitter, status: "Active Sync" },
  { id: "central", name: "Balindar Core", isCentral: true },
  { id: "linkedin", name: "LinkedIn API", icon: Linkedin, status: "Connected" },
  { id: "database", name: "PostgreSQL / Mongo", icon: Database, status: "Live Feed" },
];

export default function Connect() {
  return (
    <section id="community" className="py-28 md:py-36 px-6 sm:px-12 max-w-7xl mx-auto border-t border-neutral-900 text-center relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto space-y-4 mb-20 z-10 relative"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs font-semibold uppercase tracking-wider">
          <Network className="w-3.5 h-3.5 text-white" />
          <span>Ecosystem Connectivity</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white uppercase">
          Connect Everywhere
        </h2>
        <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
          Sync AI metric agents with your existing stack in minutes. Native integrations for popular databases, CRMs, and messaging channels.
        </p>
      </motion.div>

      {/* Integrations Nodes Pipeline */}
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-center">
          {INTEGRATIONS.map((item, idx) => {
            if (item.isCentral) {
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="lg:col-span-1 bg-[#0d0d10] border border-neutral-700/80 rounded-2xl p-6 shadow-[0_0_50px_rgba(255,255,255,0.1)] flex flex-col items-center space-y-4 relative group"
                >
                  {/* Status header */}
                  <div className="w-full flex items-center justify-between border-b border-neutral-800 pb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500" />
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  </div>

                  {/* Central Node Graphic */}
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-white to-neutral-400 p-0.5 shadow-xl group-hover:scale-105 transition-transform duration-300">
                    <div className="w-full h-full bg-black rounded-[14px] flex items-center justify-center">
                      <Cpu className="w-9 h-9 text-white animate-pulse" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white text-black flex items-center justify-center shadow-md">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  </div>

                  <div className="text-center">
                    <span className="text-xs font-bold tracking-wide text-white uppercase">
                      Balindar Engine
                    </span>
                    <p className="text-[10px] font-mono text-emerald-400 mt-0.5">Active Gateway</p>
                  </div>
                </motion.div>
              );
            }

            const Icon = item.icon!;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, scale: 1.03 }}
                className="bg-neutral-900/60 border border-neutral-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md flex flex-col items-center space-y-4 hover:border-neutral-600 transition-all cursor-pointer group"
              >
                <div className="w-14 h-14 rounded-2xl bg-neutral-800 border border-neutral-700/60 flex items-center justify-center text-white shadow-inner group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white tracking-wide">{item.name}</h4>
                  <span className="inline-block mt-1 text-[10px] font-mono text-neutral-400 px-2 py-0.5 rounded bg-neutral-800/80 border border-neutral-700/50">
                    {item.status}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}