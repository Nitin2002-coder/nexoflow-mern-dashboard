import { CheckSquare, ExternalLink, Home, Monitor, Shield, Bolt, Code2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Footer() {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  const techStack = ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"];

  return (
    <footer className="bg-transparent text-slate-100">
      <div className="container px-2 sm:px-4 py-8 sm:py-12 md:py-16">
        <div className="bg-[#111827]/80 backdrop-blur-sm rounded-2xl border border-white/10 p-3 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <div className="lg:col-span-1 flex flex-col items-center sm:items-start">
              <div className="flex items-center space-x-2 mb-6 justify-center sm:justify-start">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-500 flex items-center justify-center">
                  <CheckSquare className="h-5 w-5 text-slate-100" />
                </div>
                <span className="font-bold text-2xl text-slate-100">NexoTasks</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-xs text-center sm:text-left">
                A full-stack MERN productivity platform for managing tasks, workflows, and daily activities.
              </p>
            </div>

            <div className="flex flex-col items-center sm:items-start">
              <h3 className="font-semibold mb-4 text-slate-100">Quick Links</h3>
              <ul className="space-y-3 text-sm w-full">
                <li className="flex items-center space-x-3 w-full group cursor-pointer" onClick={() => handleNavigation('/')}>
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#111827]/80 border border-white/10 group-hover:border-violet-400/50 transition-all duration-200">
                    <Home className="h-4 w-4 text-cyan-200" />
                  </div>
                  <span className="text-gray-300 hover:text-slate-100 transition-colors group">Home</span>
                </li>
                <li className="flex items-center space-x-3 w-full group cursor-pointer" onClick={() => handleNavigation('/dashboard')}>
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#111827]/80 border border-white/10 group-hover:border-violet-400/50 transition-all duration-200">
                    <Monitor className="h-4 w-4 text-cyan-200" />
                  </div>
                  <span className="text-gray-300 hover:text-slate-100 transition-colors group">Dashboard</span>
                </li>
                <li className="flex items-center space-x-3 w-full group cursor-pointer" onClick={() => handleNavigation('/signup')}>
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#111827]/80 border border-white/10 group-hover:border-slate-400/50 transition-all duration-200">
                    <Bolt className="h-4 w-4 text-slate-400" />
                  </div>
                  <span className="text-gray-300 hover:text-slate-400 transition-colors group">Sign Up</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center sm:items-start">
              <h3 className="font-semibold mb-4 text-slate-100">Tech Stack</h3>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                {techStack.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-3 py-2 text-sm text-cyan-100">
                    <Code2 className="h-3.5 w-3.5 text-slate-300" />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8">
            <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center text-center md:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-gray-300 justify-center md:justify-start">
                <span>© 2026 NexoTasks. All rights reserved.</span>
                <button
                  onClick={() => handleNavigation('/privacy')}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-gray-300 hover:text-cyan-200 hover:bg-white/10 transition-colors cursor-pointer border border-white/10 bg-[#111827]/80 shadow-sm"
                  style={{ fontWeight: 500 }}
                >
                  <Shield className="h-4 w-4 text-cyan-200" />
                  Privacy
                </button>
                <button
                  onClick={() => handleNavigation('/terms')}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-lg text-gray-300 hover:text-cyan-200 hover:bg-white/10 transition-colors cursor-pointer border border-white/10 bg-[#111827]/80 shadow-sm"
                  style={{ fontWeight: 500 }}
                >
                  <ExternalLink className="h-4 w-4 text-cyan-200" />
                  Terms
                </button>
              </div>
              <div className="text-sm text-gray-300">Crafted by Nitin</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
