import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Sparkles, Palette, Check, ChevronDown } from "lucide-react";

const themes = [
  { id: "default", name: "Cyan Neon", color: "bg-[#0EA5E9]" },
  { id: "emerald", name: "Emerald", color: "bg-[#10B981]" },
  { id: "cyberpunk", name: "Cyberpunk", color: "bg-[#FF00D9]" },
  { id: "midnight", name: "Midnight", color: "bg-[#3B82F6]" },
];

const Navbar = () => {
  const location = useLocation();
  const [currentTheme, setCurrentTheme] = useState("default");
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const savedTheme = localStorage.getItem("brandforge_theme") || "default";
    setCurrentTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const changeTheme = (themeId: string) => {
    setCurrentTheme(themeId);
    document.documentElement.setAttribute("data-theme", themeId);
    localStorage.setItem("brandforge_theme", themeId);
    setIsThemeOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold text-foreground">BrandForge<span className="text-primary">.ai</span></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6 text-sm">
          <Link 
            to="/generator" 
            className={`transition-colors hover:text-primary ${isActive('/generator') ? 'text-primary font-semibold' : 'text-muted-foreground'}`}
          >
            Brand Builder
          </Link>
          <Link 
            to="/logo-generator" 
            className={`transition-colors hover:text-primary ${isActive('/logo-generator') ? 'text-primary font-semibold' : 'text-muted-foreground'}`}
          >
            Logo Studio
          </Link>
          <Link 
            to="/projects" 
            className={`transition-colors hover:text-primary ${isActive('/projects') ? 'text-primary font-semibold' : 'text-muted-foreground'}`}
          >
            My Projects
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setIsThemeOpen(!isThemeOpen)}
              className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2 text-xs font-bold text-foreground uppercase tracking-widest"
            >
              <Palette className="w-4 h-4 text-primary" />
              <span className="hidden sm:inline">Theme</span>
              <ChevronDown className={`w-3 h-3 transition-transform ${isThemeOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isThemeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 glass-strong rounded-xl border border-white/10 p-2 shadow-2xl"
                >
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => changeTheme(t.id)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${t.color}`} />
                        <span className="text-sm font-medium text-foreground">{t.name}</span>
                      </div>
                      {currentTheme === t.id && <Check className="w-4 h-4 text-primary" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/generator"
            className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold cyan-glow hover:scale-105 transition-transform hidden sm:block"
          >
            Get Started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
