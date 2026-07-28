import { motion } from "framer-motion";
import { TrendingUp, Users, Zap, ShieldCheck } from "lucide-react";

const STATS = [
  {
    id: "revenue",
    icon: TrendingUp,
    value: "$12.4M+",
    label: "Revenue Driven",
    subtext: "Across 500+ client agents",
  },
  {
    id: "users",
    icon: Users,
    value: "4.8M+",
    label: "Conversations Handled",
    subtext: "Real-time metric optimization",
  },
  {
    id: "latency",
    icon: Zap,
    value: "< 45ms",
    label: "Response Latency",
    subtext: "Sub-second AI reasoning",
  },
  {
    id: "uptime",
    icon: ShieldCheck,
    value: "99.99%",
    label: "Enterprise Uptime",
    subtext: "SOC-2 compliant infrastructure",
  },
];

export default function Stats() {
  return (
    <section className="py-16 md:py-24 px-6 sm:px-12 max-w-7xl mx-auto my-8">
      <div className="bg-gradient-to-b from-neutral-900/60 to-neutral-950/80 border border-neutral-800/80 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-neutral-800/80">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`pt-6 sm:pt-0 ${idx !== 0 ? "sm:pl-8" : ""} flex flex-col justify-between space-y-3 group`}
              >
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-lg bg-neutral-800/80 border border-neutral-700/60 text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-widest">
                    0{idx + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-mono">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-semibold text-neutral-200 mt-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-neutral-400 mt-0.5">
                    {stat.subtext}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
