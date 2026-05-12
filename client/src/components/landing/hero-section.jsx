import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Heart, CheckSquare } from "lucide-react";
import image from "@/assets/image.png";
import { MacbookScroll } from "@/components/landing/macbook-scroll";

export function HeroSection() {
  const navigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section className="container z-1 relative overflow-hidden bg-transparent">
      <div className="pointer-events-none absolute left-1/2 top-10 h-72 w-[32rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12),rgba(59,130,246,0.07),transparent_68%)] blur-3xl md:h-96" />
      <div className="pointer-events-none absolute right-8 top-32 h-56 w-56 rounded-full bg-violet-500/5 blur-3xl" />
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-2 py-6 sm:py-8 md:py-12 md:pb-8 lg:py-24 lg:pb-20 px-2 sm:px-0">
        <Badge variant="outline" className="mb-4 bg-[#111827]/80 border-white/10 text-slate-100 text-xs sm:text-sm px-3 py-1 backdrop-blur-sm shadow-lg shadow-cyan-500/5">
          MERN Productivity Dashboard
        </Badge>

        <h1 className="relative isolate text-center text-2xl sm:text-3xl md:text-6xl font-bold leading-tight tracking-tighter lg:leading-[1.1] text-slate-100">
          <span className="pointer-events-none absolute inset-x-0 -top-8 -z-10 mx-auto h-28 max-w-3xl rounded-full bg-[linear-gradient(90deg,rgba(34,211,238,0.12),rgba(59,130,246,0.09),rgba(139,92,246,0.08))] blur-3xl [animation:rgbDrift_10s_ease-in-out_infinite_alternate]" />
          Manage Tasks Smarter.{" "}
          <span className="text-cyan-200">Work Faster.</span>
        </h1>

        <p className="max-w-[750px] text-center text-base sm:text-lg text-gray-400 sm:text-xl px-1">
          NexoTasks is a modern MERN productivity dashboard for managing tasks, workflows, and daily goals efficiently.
        </p>

        <div className="flex flex-col sm:flex-row w-full items-center justify-center gap-3 sm:space-x-4 py-4 md:pb-10">
          <Button size="lg" className="h-11 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 text-slate-100 shadow-lg shadow-cyan-500/10 hover:scale-105 transition-all duration-300 hover:-translate-y-0.5" onClick={() => navigate('/signup')}>
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" className="h-11 border-white/10 bg-[#111827]/80 text-gray-300 backdrop-blur-sm hover:border-cyan-400/30 hover:bg-[#111827]/90 hover:text-slate-100 hover:scale-105" onClick={() => navigate('/about')}>
            <Heart className="mr-2 h-4 w-4" />
            Learn More
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-xs sm:text-sm text-gray-400 mt-2">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-100">Secure</span>
            <span>Workflow</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-100">Task</span>
            <span>Analytics</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-slate-100">Modern</span>
            <span>Dashboard</span>
          </div>
        </div>
      </div>

      <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#111827]/80 shadow-2xl shadow-black/20 backdrop-blur-sm mt-6 sm:mt-10">
        <MacbookScroll
          title={
            <span>
              NexoTasks - MERN Productivity Dashboard.<br />
              React • Node.js • Express.js • MongoDB • JWT • Tailwind CSS
            </span>
          }
          badge={
            <div className="h-10 w-10 -rotate-12 transform flex items-center justify-center bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-500 rounded-full shadow-2xl shadow-cyan-500/10 border-4 border-white">
              <CheckSquare className="text-cyan-200 mr-3 transition-all duration-300 group-hover:text-cyan-100 w-7 h-7" size={28} />
            </div>
          }
          src={image}
          showGradient={false}
        />
      </div>
    </section>
  );
}
