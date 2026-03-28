import { Link } from "react-router-dom";
import ContentForge from "../../components/ContentForge";
import {
  Zap, Palette, Type, Image, FileText, Sparkles,
  ArrowRight, Brain, Wand2, MessageSquare,
  BarChart3, Globe, Shield, Layers, Phone
} from "lucide-react";

/* ─── Brand tokens ─── */
const RED = "#EE3F2C";
const CLIP = "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))";
const CLIP_SM = "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))";
const FONT = "Rubik, Inter, sans-serif";
const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260227_042027_c4b2f2ea-1c7c-4d6e-9e3d-81a78063703f.mp4";

/* ─── Clipped Button ─── */
const ClipButton = ({
  children,
  as: Tag = "button",
  to,
  href,
  onClick,
  variant = "red",
  style = {},
  className = "",
}: {
  children: React.ReactNode;
  as?: any;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "red" | "white" | "outline";
  style?: React.CSSProperties;
  className?: string;
}) => {
  const bg = variant === "red" ? RED : variant === "white" ? "#fff" : "transparent";
  const color = variant === "red" ? "#fff" : variant === "white" ? "#000" : "rgba(255,255,255,0.85)";
  const border = variant === "outline" ? "1.5px solid rgba(255,255,255,0.45)" : "none";

  const baseStyle: React.CSSProperties = {
    clipPath: CLIP,
    background: bg,
    color,
    border,
    padding: "14px 28px",
    fontFamily: FONT,
    fontWeight: 700,
    fontSize: 14,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    cursor: "pointer",
    transition: "opacity 0.2s, transform 0.15s",
    textDecoration: "none",
    ...style,
  };

  const Comp = to ? Link : Tag;
  const extraProps = to ? { to } : href ? { href } : { onClick };

  return (
    <Comp
      {...extraProps}
      style={baseStyle}
      className={className}
      onMouseEnter={(e: any) => { e.currentTarget.style.opacity = "0.88"; }}
      onMouseLeave={(e: any) => { e.currentTarget.style.opacity = "1"; }}
    >
      {children}
    </Comp>
  );
};

/* ─── Navbar ─── */
const Navbar = () => (
  <nav
    className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between"
    style={{ padding: "0 clamp(24px,6vw,64px)", height: 72, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(16px)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
  >
    {/* Logo */}
    <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
      <div style={{ width: 32, height: 32, background: RED, clipPath: CLIP_SM, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Sparkles size={16} color="#fff" />
      </div>
      <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 20, color: "#fff", letterSpacing: "-0.03em" }}>
        BrandForge<span style={{ color: RED }}>.ai</span>
      </span>
    </Link>

    {/* Nav links */}
    <div className="hidden md:flex items-center gap-8">
      {[
        { label: "Features", href: "#features" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Generator", to: "/generator" },
        { label: "Projects", to: "/projects" },
      ].map((link) =>
        link.to ? (
          <Link key={link.label} to={link.to}
            style={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "rgba(255,255,255,0.65)", textDecoration: "none", letterSpacing: "0.01em", transition: "color 0.2s" }}
            onMouseEnter={(e: any) => (e.target.style.color = "#fff")}
            onMouseLeave={(e: any) => (e.target.style.color = "rgba(255,255,255,0.65)")}
          >
            {link.label}
          </Link>
        ) : (
          <a key={link.label} href={link.href}
            style={{ fontFamily: FONT, fontWeight: 500, fontSize: 14, color: "rgba(255,255,255,0.65)", textDecoration: "none", letterSpacing: "0.01em", transition: "color 0.2s" }}
            onMouseEnter={(e: any) => (e.target.style.color = "#fff")}
            onMouseLeave={(e: any) => (e.target.style.color = "rgba(255,255,255,0.65)")}
          >
            {link.label}
          </a>
        )
      )}
    </div>

    <ClipButton as={Link} to="/generator" variant="red" style={{ padding: "10px 20px", fontSize: 12 }}>
      Start Creating <Zap size={13} />
    </ClipButton>
  </nav>
);

/* ─── Hero ─── */
const Hero = () => (
  <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-start", overflow: "hidden" }}>
    {/* Video background */}
    <video autoPlay muted loop playsInline
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 0, opacity: 1 }}
    >
      <source src={VIDEO_URL} type="video/mp4" />
    </video>
    {/* Bottom fade */}
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "45%", background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)", zIndex: 1, pointerEvents: "none" }} />

    {/* Content */}
    <div style={{ position: "relative", zIndex: 2, marginTop: "22vh", padding: "0 clamp(24px,8vw,80px)", maxWidth: 680 }}>
      {/* Badge */}
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(12px)", border: "1px solid rgba(255,255,255,0.14)", clipPath: CLIP_SM, padding: "7px 16px", marginBottom: 24 }}>
        <Sparkles size={13} color={RED} />
        <span style={{ fontFamily: FONT, fontWeight: 500, fontSize: 12, color: "rgba(255,255,255,0.8)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
          Next-Gen AI Branding Engine
        </span>
        <ArrowRight size={13} color={RED} />
      </div>

      {/* Headline */}
      <h1 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(42px, 6.5vw, 68px)", color: "#fff", lineHeight: 1.02, letterSpacing: "-0.04em", textTransform: "uppercase", marginBottom: 20, textShadow: "0 2px 24px rgba(0,0,0,0.4)" }}>
        Design the<br />
        <span style={{ color: RED }}>Future Brand</span>
      </h1>

      {/* Sub */}
      <p style={{ fontFamily: FONT, fontWeight: 400, fontSize: 16, color: "rgba(255,255,255,0.72)", lineHeight: 1.65, marginBottom: 36, maxWidth: 440, textShadow: "0 1px 8px rgba(0,0,0,0.5)" }}>
        Instantly generate stunning logos, brand names, and comprehensive identities with semantic 3D intelligence.
      </p>

      {/* Buttons */}
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <ClipButton as={Link} to="/generator" variant="red">
          <Zap size={15} /> Start Creating
        </ClipButton>
        <ClipButton as="a" href="#features" variant="outline">
          Explore Engine
        </ClipButton>
      </div>
    </div>

    {/* Glass consultation card — bottom left */}
    <div style={{ position: "absolute", bottom: 48, left: "clamp(24px,8vw,80px)", zIndex: 3, width: 290 }}>
      <div style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 100%)", backdropFilter: "blur(40px) saturate(180%)", WebkitBackdropFilter: "blur(40px) saturate(180%)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 3, padding: "20px 24px", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), 0 20px 48px rgba(0,0,0,0.4)", position: "relative", overflow: "hidden" }}>
        {/* Shine */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ width: 34, height: 34, background: RED, clipPath: CLIP_SM, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Phone size={15} color="#fff" />
            </div>
            <div>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 13, color: "#fff" }}>Book a Free Session</div>
              <div style={{ fontFamily: FONT, fontSize: 11, color: "rgba(255,255,255,0.5)" }}>30-min brand strategy call</div>
            </div>
          </div>
          <ClipButton as={Link} to="/generator" variant="white" style={{ width: "100%", justifyContent: "center", padding: "11px 20px", fontSize: 12 }}>
            Get Started <Phone size={12} />
          </ClipButton>
        </div>
      </div>
    </div>
  </section>
);

/* ─── Features ─── */
const featuresData = [
  { icon: Type,     title: "Neural Naming",      category: "AI Text",   desc: "AI synthesizes billions of data points to forge completely unique, resonant brand names.",           route: "/generator" },
  { icon: Image,    title: "Visual Generation",  category: "Imagery",   desc: "Instantly render vector-quality logos and 3D visual assets tailored to your identity.",             route: "/logo-generator" },
  { icon: FileText, title: "Dynamic Copy",        category: "Copywrite", desc: "Generate multi-platform content with deep semantic understanding of your core values.",              route: "/generator" },
  { icon: BarChart3,title: "Emotion Analytics",   category: "Analytics", desc: "Real-time sentiment scoring ensuring your visual language matches your desired impact.",             route: "/generator" },
  { icon: Brain,    title: "Strategy Co-Pilot",   category: "Strategy",  desc: "Interactive strategic planning mapped out in 3D visual roadmaps.",                                   route: "/generator" },
  { icon: Palette,  title: "Color Psychology",    category: "Design",    desc: "Algorithmically generated palettes optimized for human emotional resonance.",                         route: "/generator" },
];

const Features = () => (
  <section id="features" style={{ background: "#000", padding: "100px clamp(24px,6vw,80px)" }}>
    {/* Header */}
    <div style={{ textAlign: "center", marginBottom: 64 }}>
      <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(238,63,44,0.1)", border: "1px solid rgba(238,63,44,0.25)", clipPath: CLIP_SM, padding: "6px 16px", marginBottom: 20 }}>
        <Layers size={13} color={RED} />
        <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 11, color: RED, letterSpacing: "0.14em", textTransform: "uppercase" }}>System Architecture</span>
      </div>
      <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(30px,4.5vw,54px)", color: "#fff", letterSpacing: "-0.04em", textTransform: "uppercase", lineHeight: 1.05, marginBottom: 16 }}>
        Intelligent <span style={{ color: RED }}>Ecosystem</span>
      </h2>
      <p style={{ fontFamily: FONT, fontSize: 16, color: "rgba(255,255,255,0.5)", maxWidth: 520, margin: "0 auto" }}>
        Six interconnected neural modules designed to construct your entire brand universe in 3D.
      </p>
    </div>

    {/* Grid */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 2, maxWidth: 1200, margin: "0 auto" }}>
      {featuresData.map((f, i) => {
        const Icon = f.icon;
        return (
          <Link key={i} to={f.route} style={{ textDecoration: "none" }}>
            <div
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", padding: "36px 30px", position: "relative", overflow: "hidden", cursor: "pointer", transition: "all 0.2s", height: "100%" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(238,63,44,0.06)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(238,63,44,0.3)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; }}
            >
              {/* Number watermark */}
              <div style={{ position: "absolute", top: 12, right: 16, fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "rgba(255,255,255,0.03)", lineHeight: 1 }}>{String(i + 1).padStart(2, "0")}</div>
              <div style={{ width: 44, height: 44, background: RED, clipPath: CLIP_SM, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <Icon size={20} color="#fff" />
              </div>
              <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 11, color: RED, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>{f.category}</div>
              <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: 18, color: "#fff", letterSpacing: "-0.02em", marginBottom: 10 }}>{f.title}</h3>
              <p style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.48)", lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          </Link>
        );
      })}
    </div>
  </section>
);

/* ─── How It Works ─── */
const steps = [
  { num: "01", title: "Input Parameters",  desc: "Feed the engine your industry and core vision.",          icon: MessageSquare },
  { num: "02", title: "Neural Synthesis",  desc: "The AI maps out visuals and messaging.",                  icon: Wand2 },
  { num: "03", title: "3D Extraction",     desc: "Export your complete identity in high-res.",               icon: Zap },
];

const HowItWorks = () => (
  <section id="how-it-works" style={{ background: "#050505", padding: "100px clamp(24px,6vw,80px)" }}>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", maxWidth: 1160, margin: "0 auto" }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ width: 32, height: 2, background: RED }} />
          <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 11, color: RED, letterSpacing: "0.14em", textTransform: "uppercase" }}>How It Works</span>
        </div>
        <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(28px,3.5vw,50px)", color: "#fff", letterSpacing: "-0.04em", textTransform: "uppercase", lineHeight: 1.05, marginBottom: 20 }}>
          Seamless <br /><span style={{ color: RED }}>Integration</span>
        </h2>
        <p style={{ fontFamily: FONT, fontSize: 15, color: "rgba(255,255,255,0.48)", lineHeight: 1.65, marginBottom: 36, maxWidth: 380 }}>
          Your entire brand identity, generated in minutes through three intelligent steps.
        </p>
        <ClipButton as={Link} to="/generator" variant="red">
          Start Creating <ArrowRight size={15} />
        </ClipButton>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} style={{ display: "flex", gap: 24, alignItems: "flex-start", padding: "32px 0", borderBottom: i < steps.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 38, color: RED, letterSpacing: "-0.04em", lineHeight: 1, flexShrink: 0, minWidth: 52 }}>{s.num}</div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 28, height: 28, background: "rgba(238,63,44,0.12)", border: "1px solid rgba(238,63,44,0.2)", clipPath: CLIP_SM, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={13} color={RED} />
                  </div>
                  <h3 style={{ fontFamily: FONT, fontWeight: 700, fontSize: 17, color: "#fff", letterSpacing: "-0.02em" }}>{s.title}</h3>
                </div>
                <p style={{ fontFamily: FONT, fontSize: 14, color: "rgba(255,255,255,0.48)", lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

/* ─── Content Forge (reuse existing component) ─── */
const ContentForgeSection = () => (
  <div style={{ background: "#000" }}>
    <ContentForge />
  </div>
);

/* ─── CTA ─── */
const CTA = () => (
  <section style={{ background: RED, padding: "88px clamp(24px,6vw,80px)", position: "relative", overflow: "hidden" }}>
    {/* Subtle grid */}
    <div style={{ position: "absolute", inset: 0, opacity: 0.07, backgroundImage: "repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 60px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 60px)", pointerEvents: "none" }} />
    <div style={{ position: "relative", zIndex: 1, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 32, maxWidth: 1160, margin: "0 auto" }}>
      <div>
        <h2 style={{ fontFamily: FONT, fontWeight: 900, fontSize: "clamp(28px,4vw,56px)", color: "#fff", letterSpacing: "-0.04em", textTransform: "uppercase", lineHeight: 1.02, marginBottom: 12 }}>
          Initialize<br /><span style={{ opacity: 0.85 }}>Sequence</span>
        </h2>
        <p style={{ fontFamily: FONT, fontSize: 15, color: "rgba(255,255,255,0.78)", maxWidth: 400 }}>
          Step into the 3D design studio and let artificial intelligence architect your next big venture.
        </p>
      </div>
      <ClipButton as={Link} to="/generator" variant="white">
        Launch Studio <Zap size={15} />
      </ClipButton>
    </div>
  </section>
);

/* ─── Footer ─── */
const Footer = () => (
  <footer style={{ background: "#000", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px clamp(24px,6vw,80px)" }}>
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24, maxWidth: 1160, margin: "0 auto" }}>
      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
        <div style={{ width: 28, height: 28, background: RED, clipPath: CLIP_SM, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Sparkles size={13} color="#fff" />
        </div>
        <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 17, color: "#fff", letterSpacing: "-0.03em" }}>
          BrandForge<span style={{ color: RED }}>.ai</span>
        </span>
      </Link>
      <div style={{ display: "flex", gap: 28 }}>
        {[{ label: "Generator", to: "/generator" }, { label: "Logo Creator", to: "/logo-generator" }, { label: "Projects", to: "/projects" }].map((l) => (
          <Link key={l.label} to={l.to} style={{ fontFamily: FONT, fontSize: 13, color: "rgba(255,255,255,0.38)", transition: "color 0.2s", textDecoration: "none" }}
            onMouseEnter={(e: any) => (e.target.style.color = "#fff")}
            onMouseLeave={(e: any) => (e.target.style.color = "rgba(255,255,255,0.38)")}
          >
            {l.label}
          </Link>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4, fontFamily: FONT, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
          <Globe size={12} /> Global
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 4, fontFamily: FONT, fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
          <Shield size={12} /> Security
        </span>
        <p style={{ fontFamily: FONT, fontSize: 12, color: "rgba(255,255,255,0.25)", margin: 0 }}>© 2026 BrandForge. All dimensions reserved.</p>
      </div>
    </div>
  </footer>
);

/* ─── Main ─── */
export default function TargoLandingPage() {
  return (
    <div style={{ background: "#000", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <ContentForgeSection />
      <CTA />
      <Footer />
    </div>
  );
}
