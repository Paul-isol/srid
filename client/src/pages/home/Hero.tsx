import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function Hero() {
  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 z-10">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] uppercase">
              Agents That <br />
              Know Your <br />
              Metrics
            </h1>
            <p className="text-neutral-400 text-base sm:text-lg max-w-md leading-relaxed">
              Drive revenue, leads, customer satisfaction. Our chatbots optimise towards your metrics.
            </p>
            <div className="pt-2">
            <Button className="bg-white text-black hover:bg-neutral-200 font-medium px-8 py-6 rounded-sm text-base transition-transform active:scale-95 shadow-lg cursor-pointer"
              onClick={() => toast.add({
                type: "success",
                description: "Successfully clicked"
              })}>
                Get started
              </Button>
            </div>
          </div>

          {/* Hero Visual Right: 3D Isometric Geometric Sphere Structure */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[380px] lg:min-h-[460px]">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              {/* Layered Isometric Rings & Spheres */}
              <div className="absolute inset-0 rounded-full border border-neutral-800/80 animate-[spin_40s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-dashed border-neutral-700/50 animate-[spin_25s_linear_infinite_reverse]" />

              {/* Central Glowing Sphere */}
              <div className="relative w-36 h-36 rounded-full bg-gradient-to-tr from-white via-neutral-200 to-neutral-500 shadow-[0_0_80px_rgba(255,255,255,0.45)] flex items-center justify-center z-20">
                <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-xs border border-white/50" />
              </div>

              {/* 3D Arc Segments */}
              <div className="absolute w-72 h-72 rounded-full border-8 border-neutral-800 border-t-neutral-300 border-r-neutral-600 rotate-45 backdrop-blur-md shadow-2xl opacity-90" />
              <div className="absolute w-88 h-88 rounded-full border-12 border-neutral-900 border-b-neutral-400 border-l-neutral-700 -rotate-12 opacity-80" />
            </div>
          </div>
        </div>
      </section>
  );
}
