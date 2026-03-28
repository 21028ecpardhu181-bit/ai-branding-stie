import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Trash2, ExternalLink, Calendar, Search, Filter, ArrowLeft, Download } from "lucide-react";
import Navbar from "../components/Navbar";

type Project = {
  id?: number;
  input: any;
  result: any;
  createdAt: string;
};

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      // Try to fetch from backend first
      const response = await fetch("http://localhost:8000/api/projects");
      if (response.ok) {
        const data = await response.json();
        setProjects(data);
      } else {
        // Fallback to localStorage if backend fails or doesn't have the endpoint
        const localData = JSON.parse(localStorage.getItem("brandforge_projects") || "[]");
        setProjects(localData.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      }
    } catch (error) {
      console.error("Error fetching projects:", error);
      const localData = JSON.parse(localStorage.getItem("brandforge_projects") || "[]");
      setProjects(localData.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = (index: number) => {
    const updated = [...projects];
    updated.splice(index, 1);
    setProjects(updated);
    localStorage.setItem("brandforge_projects", JSON.stringify(updated));
  };

  const filteredProjects = projects.filter(p => 
    p.input.industry.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.result.names && p.result.names[0].toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 bg-background text-foreground">
      <Navbar />
      
      <div className="max-w-7xl mx-auto">
        <header className="mb-12">
          <motion.h1 
            className="text-4xl font-bold mb-4 text-foreground"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            My Brand <span className="text-primary">Projects</span>
          </motion.h1>
          <p className="text-muted-foreground">Manage and review your AI-generated brand identities.</p>
        </header>

        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by industry or name..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted-foreground/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors text-foreground font-bold text-xs uppercase tracking-widest">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, i) => (
              <motion.div 
                key={i}
                className="glass rounded-2xl overflow-hidden group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      i % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-purple-500/10 text-purple-400'
                    }`}>
                      {project.input.industry}
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => deleteProject(i)}
                        className="p-2 text-muted-foreground hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {project.result.names ? project.result.names[0] : "Unnamed Project"}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-6">
                    {project.result.description}
                  </p>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex -space-x-2">
                      {project.result.colors && project.result.colors.slice(0, 3).map((c: any, ci: number) => (
                        <div 
                          key={ci}
                          className="w-6 h-6 rounded-full border-2 border-background"
                          style={{ backgroundColor: c.hex }}
                          title={c.name}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {project.result.colors?.length} colors
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(project.createdAt || "").toLocaleDateString()}
                    </div>
                    <Link 
                      to={`/generator?id=${i}`} 
                      className="flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                    >
                      View Details <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass rounded-3xl border border-dashed border-border">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground/50" />
            </div>
            <h3 className="text-xl font-bold mb-2">No projects found</h3>
            <p className="text-muted-foreground mb-8">Start by generating your first brand identity.</p>
            <Link 
              to="/generator" 
              className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl cyan-glow"
            >
              Start Generating
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;
