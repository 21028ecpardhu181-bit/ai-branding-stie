import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { use3DTilt } from "../hooks/use3DTilt";
import ContentForge from "../components/ContentForge";
import Navbar from "../components/Navbar";
import RadialOrbitalTimeline from "../components/ui/radial-orbital-timeline";
import DigitalSerenity from "../components/ui/digital-serenity-animated-landing-page";
import { DottedSurface } from "../components/ui/dotted-surface";
import { MagicTextReveal } from "../components/ui/magic-text-reveal";
import {
  Zap, Palette, Type, Image, FileText, Sparkles,
  ArrowRight, Brain, Wand2, MessageSquare,
  BarChart3, Globe, Shield, Layers
} from "lucide-react";

const easeOut: [number, number, number, number] = [0.23, 1, 0.32, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number = 0) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.8, delay: i * 0.1, ease: easeOut }
  }),
};

/* ─── 3D Floating Orb ─── */
const FloatingOrb = ({ className, color }: { className?: string, color: string }) => (
  <div
    className={`absolute rounded-full mix-blend-screen filter blur-[80px] opacity-50 ${className}`}
    style={{ backgroundColor: color }}
  />
);

/* ─── 3D Feature Card ─── */
const FeatureCard = ({ f, i }: { f: any, i: number }) => {
  const { tiltStyle, handleMouseMove, handleMouseLeave } = use3DTilt();

  return (
    <Link to={f.title === "Logo Creation" ? "/logo-generator" : "/generator"}>
      <motion.div
        className="card-3d h-full"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        custom={i}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={tiltStyle}
      >
        <div className="glass h-full rounded-2xl p-8 relative overflow-hidden group border border-white/5">
          <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 from-primary to-cyan-500 z-0" />
          <div className="relative z-10 card-3d-inner">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
              <f.icon className="w-7 h-7 text-primary-foreground drop-shadow-md" />
            </div>
            <h3 className="text-2xl font-bold mb-3 text-foreground">{f.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

/* ─── Hero ─── */
const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 pt-24 overflow-hidden bg-background">
      {/* Digital Serenity overlay effects — mouse glow, ripples, SVG grid, particles */}
      <DigitalSerenity />

      {/* Three.js Dotted Surface — animated 3D wave of neon particles */}
      <DottedSurface className="opacity-40" />

      {/* 3D Orbs / Mesh Gradient Background */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <FloatingOrb className="w-[500px] h-[500px] top-10 -left-20 animate-[morph_10s_infinite_ease-in-out]" color="hsl(var(--primary))" />
        <FloatingOrb className="w-[600px] h-[600px] bottom-0 right-[-10%] animate-[morph_15s_infinite_ease-in-out_reverse]" color="hsl(var(--blue-accent))" />
        <FloatingOrb className="w-[400px] h-[400px] top-1/2 left-1/3 animate-[pulse_8s_infinite]" color="hsl(var(--purple-accent))" />
      </motion.div>

      {/* Grid overlay for depth */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 z-0 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center perspective-[1000px]">
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0} className="mb-6">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-primary/30 text-foreground text-sm font-medium shadow-[0_0_20px_rgba(var(--primary),0.2)] float-3d">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="word-animate" data-delay="200">Next-Gen</span>
            <span className="word-animate" data-delay="350">AI</span>
            <span className="word-animate" data-delay="500">Branding</span>
            <span className="word-animate" data-delay="650">Engine</span>
            <ArrowRight className="w-4 h-4 text-primary" />
          </div>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl lg:text-[7rem] font-extrabold leading-[1] tracking-tight mb-8 text-foreground drop-shadow-2xl"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="word-animate" data-delay="800">Design</span>{" "}
          <span className="word-animate" data-delay="980">the</span>
          <br className="hidden md:block" />
          <span className="text-gradient-neon relative inline-block">
            <span className="word-animate" data-delay="1160">Future</span>{" "}
            <span className="word-animate" data-delay="1340">Brand</span>
            <motion.span
              className="absolute -inset-1 blur-2xl opacity-40 bg-gradient-to-r from-primary to-blue-accent -z-10"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-12 font-medium"
          variants={fadeUp} initial="hidden" animate="visible" custom={2}
        >
          Instantly generate stunning logos, brand names, and comprehensive identities with semantic 3D intelligence.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          variants={fadeUp} initial="hidden" animate="visible" custom={3}
        >
          <Link
            to="/generator"
            className="group relative px-10 py-5 bg-primary text-primary-foreground font-black rounded-2xl text-xl transition-all duration-300 shadow-[0_0_40px_rgba(var(--primary),0.4)] hover:scale-105 flex items-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <Zap className="w-6 h-6 relative z-10" />
            <MagicTextReveal
              text="Start Creating"
              fontSize={19}
              fontWeight={900}
              spread={30}
              speed={0.4}
              density={5}
              color="rgba(255,255,255,1)"
              style={{ minHeight: 32 }}
            />
          </Link>
          <a
            href="#features"
            className="px-10 py-5 rounded-2xl glass font-bold text-foreground hover:bg-white/10 transition-colors text-xl flex items-center gap-2"
          >
            <MagicTextReveal
              text="Explore 3D Engine"
              fontSize={19}
              fontWeight={700}
              spread={28}
              speed={0.4}
              density={5}
              color="rgba(255,255,255,0.9)"
              style={{ minHeight: 32 }}
            />
          </a>
        </motion.div>

        {/* 3D Floating Mockup Dashboard */}
        <motion.div
          className="mt-20 mx-auto max-w-4xl relative"
          variants={fadeUp} initial="hidden" animate="visible" custom={4}
          style={{ y: y2 }}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-accent rounded-[2rem] blur-xl opacity-30 animate-pulse" />
          <div className="card-3d float-3d-reverse glass-strong rounded-[2rem] p-2 border border-white/10 shadow-2xl">
            <div className="rounded-[1.5rem] bg-background/80 backdrop-blur-3xl overflow-hidden border border-white/5">
              {/* Mockup Header */}
              <div className="flex items-center gap-3 px-6 py-4 border-b border-white/5 bg-white/5">
                <div className="flex gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500/80 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                </div>
                <div className="mx-auto px-4 py-1 rounded-full glass text-xs text-muted-foreground font-mono tracking-widest uppercase">
                  visual-engine.ai
                </div>
              </div>
              {/* Mockup Body */}
              <div className="p-8 grid grid-cols-3 gap-6">
                {[
                  { icon: Type, title: "Typography", color: "from-primary/20 to-primary/40" },
                  { icon: Image, title: "3D Assets", color: "from-blue-accent/20 to-blue-accent/40" },
                  { icon: Palette, title: "Colors", color: "from-purple-accent/20 to-purple-accent/40" }
                ].map((item, i) => (
                  <div key={item.title} className="glass rounded-2xl p-6 text-center border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-20 transition-opacity duration-300 z-0" style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} />
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-8 h-8 text-foreground" />
                    </div>
                    <div className="h-2 w-1/2 mx-auto bg-white/10 rounded-full mb-2" />
                    <div className="h-2 w-3/4 mx-auto bg-white/5 rounded-full" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ─── Features ─── */
const featuresData = [
  { id: 1, icon: Type,     title: "Neural Naming",     category: "AI Text",    desc: "AI synthesizes billions of data points to forge completely unique, resonant brand names.",             gradient: "from-primary to-blue-accent",          relatedIds: [2, 3], energy: 95, route: "/generator"       },
  { id: 2, icon: Image,    title: "Visual Generation", category: "Imagery",    desc: "Instantly render vector-quality logos and 3D visual assets tailored to your identity.",             gradient: "from-blue-accent to-purple-accent",    relatedIds: [1, 4], energy: 90, route: "/logo-generator"  },
  { id: 3, icon: FileText, title: "Dynamic Copy",       category: "Copywrite",  desc: "Generate multi-platform content with deep semantic understanding of your core values.",              gradient: "from-purple-accent to-primary",         relatedIds: [1, 5], energy: 85, route: "/generator"       },
  { id: 4, icon: BarChart3,title: "Emotion Analytics",  category: "Analytics",  desc: "Real-time sentiment scoring ensuring your visual language matches your desired impact.",             gradient: "from-primary/80 to-blue-accent/80",     relatedIds: [2, 6], energy: 80, route: "/generator"       },
  { id: 5, icon: Brain,    title: "Strategy Co-Pilot",  category: "Strategy",   desc: "Interactive strategic planning mapped out in 3D visual roadmaps.",                                   gradient: "from-blue-accent/80 to-purple-accent/80",relatedIds: [3, 6], energy: 75, route: "/generator"       },
  { id: 6, icon: Palette,  title: "Color Psychology",   category: "Design",     desc: "Algorithmically generated palettes optimized for human emotional resonance.",                         gradient: "from-purple-accent/80 to-primary/80",   relatedIds: [4, 5], energy: 88, route: "/generator"       },
];

const timelineData = featuresData.map((f) => ({
  id: f.id,
  title: f.title,
  date: `Module ${f.id}`,
  content: f.desc,
  category: f.category,
  icon: f.icon,
  relatedIds: f.relatedIds,
  status: "completed" as const,
  energy: f.energy,
  gradient: f.gradient,
  route: f.route,
}));

const Features = () => (
  <section id="features" className="py-32 px-6 bg-background relative overflow-hidden">
    <FloatingOrb className="w-[800px] h-[800px] top-0 right-[-20%] opacity-20" color="hsl(var(--primary))" />
    <FloatingOrb className="w-[600px] h-[600px] bottom-0 left-[-10%] opacity-10" color="hsl(var(--purple-accent))" />
    
    <div className="max-w-7xl mx-auto relative z-10">
      <motion.div className="text-center mb-12" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-foreground font-medium mb-6 uppercase tracking-widest text-xs">
          <Layers className="w-4 h-4 text-primary" /> SYSTEM ARCHITECTURE
        </div>
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 text-foreground tracking-tight">
          Intelligent <span className="text-gradient-neon">Ecosystem</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Six interconnected neural modules orbiting your brand universe. Click any node to explore.
        </p>
      </motion.div>

      <motion.div
        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
        className="relative"
      >
        <RadialOrbitalTimeline timelineData={timelineData} />
      </motion.div>
    </div>
  </section>
);

/* ─── How It Works ─── */
const steps = [
  { num: "01", title: "Input Parameters", desc: "Feed the engine your industry and core vision.", icon: MessageSquare, color: "text-primary" },
  { num: "02", title: "Neural Synthesis", desc: "The AI maps out visuals and messaging.", icon: Wand2, color: "text-blue-accent" },
  { num: "03", title: "3D Extraction", desc: "Export your complete identity in high-res.", icon: Zap, color: "text-purple-accent" },
];

const HowItWorks = () => (
  <section id="how-it-works" className="py-32 px-6 relative overflow-hidden bg-background">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5" />
    <div className="max-w-6xl mx-auto relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 className="text-5xl md:text-6xl font-extrabold text-foreground mb-8 leading-tight">
            Seamless <br/> <span className="text-gradient-neon">Integration</span>
          </h2>
          <div className="space-y-8">
            {steps.map((s, i) => (
              <div key={s.num} className="flex gap-6 items-start group">
                <div className={`w-16 h-16 shrink-0 rounded-2xl glass flex items-center justify-center border-white/10 text-2xl font-bold ${s.color} group-hover:scale-110 transition-transform shadow-lg`}>
                  {s.num}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-lg">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div 
          className="relative h-[600px] rounded-3xl glass-strong border border-white/10 overflow-hidden flex items-center justify-center shadow-[0_0_100px_rgba(var(--primary),0.15)]"
          initial={{ opacity: 0, x: 50, rotateY: 20 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, ease: easeOut }}
          viewport={{ once: true }}
          style={{ perspective: 1000 }}
        >
          {/* Abstract 3D shape simulation inside container */}
          <div className="w-64 h-64 rounded-full bg-gradient-to-tr from-primary to-blue-accent animate-[morph_8s_infinite] mix-blend-screen blur-xl absolute" />
          <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-blue-accent to-purple-accent animate-[morph_6s_infinite_reverse] mix-blend-screen blur-md absolute z-10 float-3d" />
          <div className="absolute inset-0 backdrop-blur-[2px]" />
          <div className="relative z-20 text-center">
            <Sparkles className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
            <div className="text-xl font-bold text-foreground tracking-widest uppercase">Processing</div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

/* ─── CTA ─── */
const CTA = () => {
  const { tiltStyle, handleMouseMove, handleMouseLeave } = use3DTilt();
  return (
    <section className="py-32 px-6 relative overflow-hidden bg-background">
      <FloatingOrb className="w-full h-[500px] bottom-0 opacity-30" color="hsl(var(--primary))" />
      
      <motion.div
        className="max-w-5xl mx-auto relative z-10"
        variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
      >
        <div 
          className="glass-strong rounded-[3rem] p-16 md:p-24 text-center border border-white/10 relative overflow-hidden shadow-2xl card-3d"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={tiltStyle}
        >
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          
          <h2 className="text-5xl md:text-7xl font-extrabold mb-8 text-foreground card-3d-inner transform-style-3d">
            Initialize <span className="text-gradient-neon">Sequence</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto card-3d-inner font-medium">
            Step into the 3D design studio and let artificial intelligence architect your next big venture.
          </p>
          <Link
            to="/generator"
            className="inline-flex items-center gap-3 px-12 py-6 bg-primary text-primary-foreground font-black rounded-2xl shadow-[0_0_40px_rgba(var(--primary),0.5)] hover:scale-110 transition-all duration-300 text-2xl card-3d-inner"
          >
            Launch Studio <Zap className="w-6 h-6" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

/* ─── Footer ─── */
const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5 bg-background relative z-10">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-3">
        <Sparkles className="w-6 h-6 text-primary" />
        <span className="font-bold text-xl text-foreground tracking-wide">BrandForge<span className="text-primary text-gradient-neon">.ai</span></span>
      </div>
      <div className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
        <span className="hover:text-foreground transition-colors cursor-pointer flex items-center gap-2"><Globe className="w-4 h-4"/> Global</span>
        <span className="hover:text-foreground transition-colors cursor-pointer flex items-center gap-2"><Shield className="w-4 h-4"/> Security</span>
      </div>
      <p className="text-sm text-muted-foreground">© 2026 BrandForge. All dimensions reserved.</p>
    </div>
  </footer>
);

const LandingPage = () => (
  <div className="bg-background min-h-screen text-foreground selection:bg-primary/30 selection:text-white">
    <Navbar />
    <Hero />
    <Features />
    <HowItWorks />
    <ContentForge />
    <CTA />
    <Footer />
  </div>
);

export default LandingPage;
