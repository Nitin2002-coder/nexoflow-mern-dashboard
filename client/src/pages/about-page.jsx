import { CheckSquare, Zap, Code, Database, Smartphone, Shield, BarChart3, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  const navigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-500 flex items-center justify-center">
              <CheckSquare className="h-8 w-8 text-slate-100" />
            </div>
            <span className="font-bold text-3xl ml-4">NexoTasks</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-cyan-200">NexoTasks</span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            A modern MERN productivity dashboard for managing tasks, workflows, analytics, and daily activities with a clean full-stack architecture.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 hover:from-cyan-400 hover:via-blue-400 hover:to-violet-400 text-slate-100 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/10 hover:-translate-y-0.5" onClick={() => navigate('/signup')}>
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="border-gray-600 text-gray-300 hover:bg-white/10" onClick={() => navigate('/')}>
              Back to Home
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Built for <span className="text-cyan-200">Productive Workflows</span>
            </h2>
            <p className="text-lg text-gray-300">
              React • Node.js • Express.js • MongoDB • JWT • Tailwind CSS
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#111827]/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Code className="h-5 w-5 text-cyan-200" />
                Frontend
              </h4>
              <p className="text-gray-300 text-sm">React, Tailwind CSS, responsive layouts, and dashboard-first UI patterns.</p>
            </div>
            <div className="bg-[#111827]/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Database className="h-5 w-5 text-slate-400" />
                Backend
              </h4>
              <p className="text-gray-300 text-sm">Node.js, Express.js, MongoDB, REST APIs, and secure JWT authentication.</p>
            </div>
            <div className="bg-[#111827]/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-cyan-200" />
                Experience
              </h4>
              <p className="text-gray-300 text-sm">Mobile-friendly screens designed for daily planning and task tracking.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Why <span className="text-cyan-200">NexoTasks</span>?
            </h2>
            <p className="text-lg text-gray-300">Focused features for a polished portfolio-ready MERN application.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard icon={Zap} title="Fast & Responsive" text="Optimized React screens with efficient task interactions." color="violet" />
            <FeatureCard icon={Shield} title="Secure & Private" text="JWT authentication and user-level data isolation." color="slate" />
            <FeatureCard icon={BarChart3} title="Task Analytics" text="Dashboard metrics for completed, overdue, and active tasks." color="violet" />
            <FeatureCard icon={Database} title="Modern Stack" text="Built with React, Node.js, Express.js, MongoDB, JWT, and Tailwind CSS." color="slate" />
            <FeatureCard icon={Workflow} title="Workflow Tracking" text="Organize daily goals by status, priority, category, and due date." color="violet" />
            <FeatureCard icon={CheckSquare} title="Clean Task Flow" text="A focused productivity interface for planning and follow-through." color="slate" />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, text, color }) {
  const colorClass = color === "slate" ? "bg-blue-500/10 text-blue-200" : "bg-cyan-500/10 text-cyan-200";

  return (
    <div className="bg-[#111827]/80 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <div className={`w-12 h-12 ${colorClass} rounded-lg flex items-center justify-center mb-4`}>
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-gray-300 text-sm">{text}</p>
    </div>
  );
}
