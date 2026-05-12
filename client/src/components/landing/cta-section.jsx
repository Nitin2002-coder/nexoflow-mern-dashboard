import { Button } from "@/components/ui/button";
import { ArrowRight, CheckSquare } from "lucide-react";

export function CTASection() {
  const navigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <section className="border-t border-white/10 bg-transparent">
      <div className="container flex flex-col items-center justify-center gap-4 py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[980px] flex-col items-center gap-4 text-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-full border border-white/10 bg-[#111827]/80 backdrop-blur-sm shadow-lg shadow-cyan-500/10 mb-4">
            <CheckSquare className="h-8 w-8 text-cyan-200" />
          </div>

          <h2 className="text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl text-slate-100">
            Ready to boost your <span className="text-cyan-200">productivity</span>?
          </h2>

          <p className="max-w-[85%] text-gray-400 sm:text-lg">
            Start managing tasks, workflows, and daily goals with NexoTasks.
          </p>

          <div className="flex flex-col gap-2 min-[400px]:flex-row mt-4">
            <Button size="lg" className="h-12 px-8 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 hover:from-cyan-400 hover:via-blue-400 hover:to-violet-400 text-slate-100 shadow-lg shadow-cyan-500/10 hover:scale-105 hover:shadow-cyan-500/10 hover:-translate-y-0.5" onClick={() => navigate('/signup')}>
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="h-12 px-8 border-white/10 bg-[#111827]/80 text-gray-300 backdrop-blur-sm hover:bg-white/10 hover:text-slate-100 hover:scale-105" onClick={() => navigate('/about')}>
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
