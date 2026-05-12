import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, CheckSquare, User, Settings, LogOut, Home, BarChart3 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import api from "@/lib/api";

export default function Navbar() {
  // Simple navigation function
  const navigate = (path) => {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  const token = localStorage.getItem('token') ? localStorage.getItem('token') : null;
  const loggedIn = !!token;
  const [user, setUser] = useState(null);
  const axiosConfig = { headers: { Authorization: `Bearer ${token}` } };
  
  useEffect(() => {
    if (token) {
      api.get('/auth/profile', axiosConfig)
        .then(res => setUser(res.data.data.user))
        .catch(err => console.error('Error fetching profile:', err));
    }
  }, []);

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  // Profile picture initials
  const profileInitials = user ? user.name.split(" ").map(name => name.charAt(0).toUpperCase()).join(" ") : "S";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0b1020]/70 backdrop-blur-sm border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Left side - Logo (hidden on mobile, shown on desktop) */}
          <div className="hidden sm:flex items-center flex-1 min-w-0 mr-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center focus:outline-none group transition-all duration-300 hover:scale-105"
              aria-label="Go to home"
            >
              <div className="relative">
                <CheckSquare className="text-violet-600 mr-3 transition-all duration-300 group-hover:text-cyan-200 w-7 h-7" size={28} />
                <div className="absolute inset-0 bg-cyan-500/10 rounded-lg blur-2xl group-hover:bg-blue-500/10 transition-all duration-300"></div>
              </div>
              <span className="text-2xl font-bold cursor-pointer bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-cyan-200 group-hover:to-blue-200 transition-all duration-300 truncate">
                NexoTasks
              </span>
            </button>
          </div>

          {/* Center - Logo (mobile only) */}
          <div className="flex sm:hidden items-center justify-center flex-1">
            <button
              onClick={() => navigate('/')}
              className="flex items-center focus:outline-none group transition-all duration-300 hover:scale-105"
              aria-label="Go to home"
            >
              <div className="relative">
                <CheckSquare className="text-violet-600 mr-2 transition-all duration-300 group-hover:text-cyan-200" size={24} />
                <div className="absolute inset-0 bg-cyan-500/10 rounded-lg blur-2xl group-hover:bg-blue-500/10 transition-all duration-300"></div>
              </div>
              <span className="text-lg font-bold cursor-pointer bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent group-hover:from-cyan-200 group-hover:to-blue-200 transition-all duration-300 truncate">
                NexoTasks
              </span>
            </button>
          </div>

          {/* Right side - Auth buttons or User menu */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {loggedIn && user ? (
              <DropdownMenu>
                                 <DropdownMenuTrigger asChild>
                   <button
                     type="button"
                     className="relative w-8 h-8 sm:w-10 sm:h-10 cursor-pointer bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-500 rounded-full flex items-center justify-center text-xs sm:text-sm font-semibold text-slate-100 transition-all duration-300 hover:scale-110 hover:bg-violet-800 focus:scale-110 focus:ring-4 focus:ring-cyan-400/30 shadow-2xl hover:shadow-xl"
                     style={{ zIndex: 60 }}
                     aria-label="Open profile menu"
                   >
                     <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-2xl"></div>
                     <span className="relative z-10">{profileInitials}</span>
                   </button>
                 </DropdownMenuTrigger>
                <DropdownMenuContent 
                  className="w-64 bg-[#111827]/80 backdrop-blur-sm border border-white/10 text-slate-100 shadow-2xl rounded-2xl" 
                  align="end" 
                  forceMount 
                  style={{ zIndex: 60 }}
                >
                  <DropdownMenuLabel className="font-normal p-4">
                    <div className="flex flex-col space-y-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-500 rounded-full flex items-center justify-center text-sm font-semibold">
                          {profileInitials}
                        </div>
                        <div className="flex flex-col">
                          <p className="text-sm font-semibold leading-none text-slate-100">{user?.name}</p>
                          <p className="text-xs leading-none text-gray-400 mt-1">{user?.email}</p>
                        </div>
                      </div>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-gray-700/50" />
                  <DropdownMenuItem 
                    onClick={() => navigate('/dashboard')} 
                    className="hover:bg-violet-700/20 hover:text-cyan-100 font-medium p-4 transition-all duration-200 cursor-pointer rounded-lg mx-2 my-1"
                  >
                    <BarChart3 className="mr-3 h-5 w-5 text-cyan-200" />
                    <span>Dashboard</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-gray-700/50" />
                  <DropdownMenuItem 
                    onClick={handleLogout} 
                    className="text-red-400 hover:bg-red-500/20 hover:text-red-300 font-semibold p-4 transition-all duration-200 cursor-pointer rounded-lg mx-2 my-1"
                  >
                    <LogOut className="mr-3 h-5 w-5" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
                         ) : (
               <div className="flex items-center gap-2 sm:gap-3">
                 <Button 
                   variant="ghost" 
                   onClick={() => navigate('/login')} 
                   className="text-gray-300 hover:text-slate-100 hover:bg-[#111827]/80 px-3 sm:px-6 py-2 rounded-2xl transition-all duration-300 font-medium text-sm sm:text-base"
                 >
                   Sign In
                 </Button>
                 <Button 
                   onClick={() => navigate('/signup')} 
                   className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 hover:from-cyan-400 hover:via-blue-400 hover:to-violet-400 text-slate-100 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/10 hover:-translate-y-0.5 px-3 sm:px-6 py-2 rounded-2xl shadow-lg shadow-cyan-500/10 transition-all duration-300 font-semibold hover:scale-105 text-sm sm:text-base"
                 >
                   Get Started
                 </Button>
               </div>
             )}
          </div>
        </div>
      </div>
    </nav>
  );
}
