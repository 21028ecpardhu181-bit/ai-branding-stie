import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Sparkles, Check, Copy, RotateCcw, Download, Loader2, ChevronDown, FileImage, FileText, FileJson } from "lucide-react";
import Navbar from "../components/Navbar";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

type BrandInput = {
  industry: string;
  audience: string;
  values: string;
  keywords: string;
  tone: string;
};

type BrandResult = {
  names: string[];
  taglines: string[];
  description: string;
  colors: { hex: string; name: string }[];
  voiceTraits: string[];
  socialPost: string;
  bio: string;
  strategy?: string;
  keywords?: string[];
  logoUrl?: string;
  moodboardUrl?: string;
  sentiment?: string;
  confidence?: number;
  brandStory?: string;
};

const tones = ["Professional", "Playful", "Bold", "Minimalist", "Friendly", "Luxurious"];

const STEPS = ["Industry", "Audience", "Values", "Tone", "Generate"];

const GeneratorPage = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [input, setInput] = useState<BrandInput>({ industry: "", audience: "", values: "", keywords: "", tone: "Professional" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BrandResult | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);
  const brandKitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = searchParams.get("id");
    if (id !== null) {
      const saved = JSON.parse(localStorage.getItem("brandforge_projects") || "[]");
      const project = saved[parseInt(id)];
      if (project) {
        setInput(project.input);
        setResult(project.result);
      }
    }
  }, [searchParams]);

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const canProceed = () => {
    if (step === 0) return input.industry.trim().length > 0;
    if (step === 1) return input.audience.trim().length > 0;
    if (step === 2) return input.values.trim().length > 0;
    return true;
  };

  const generate = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input)
      });

      if (!response.ok) throw new Error('Failed to generate brand');

      const backendResult: BrandResult = await response.json();
      setResult(backendResult);

      const saved = JSON.parse(localStorage.getItem("brandforge_projects") || "[]");
      saved.push({ input, result: backendResult, createdAt: new Date().toISOString() });
      localStorage.setItem("brandforge_projects", JSON.stringify(saved));

    } catch (error) {
      console.error("Generation error:", error);
      alert("Failed to connect to the backend. Ensure the server is running on port 8000.");
    } finally {
      setLoading(false);
    }
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  };

  const captureCanvas = async () => {
    if (!brandKitRef.current) return null;
    return html2canvas(brandKitRef.current, {
      backgroundColor: "#0a0a0f",
      scale: 2,
      useCORS: true,
      allowTaint: true,
      logging: false,
    });
  };

  const downloadAs = async (format: "png" | "jpeg" | "pdf" | "json") => {
    setExporting(format);
    setExportOpen(false);
    try {
      if (format === "json") {
        const blob = new Blob([JSON.stringify({ input, result }, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a"); a.href = url; a.download = `brand-kit-${Date.now()}.json`; a.click();
        URL.revokeObjectURL(url);
      } else if (format === "png" || format === "jpeg") {
        const canvas = await captureCanvas();
        if (!canvas) return;
        const mimeType = format === "png" ? "image/png" : "image/jpeg";
        const quality = format === "jpeg" ? 0.95 : undefined;
        canvas.toBlob((blob) => {
          if (!blob) return;
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a"); a.href = url; a.download = `brand-kit-${Date.now()}.${format}`; a.click();
          URL.revokeObjectURL(url);
        }, mimeType, quality);
      } else if (format === "pdf") {
        const canvas = await captureCanvas();
        if (!canvas) return;
        const imgData = canvas.toDataURL("image/png", 1.0);
        const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: [canvas.width / 2, canvas.height / 2] });
        pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 2, canvas.height / 2);
        pdf.save(`brand-kit-${Date.now()}.pdf`);
      }
    } catch (e) {
      console.error("Export error:", e);
      alert("Export failed. Please try again.");
    } finally {
      setExporting(null);
    }
  };

  if (result) {
    return (
      <div className="min-h-screen px-6 py-24 bg-background">
        <Navbar />
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <Link to="/projects" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" /> My Projects
            </Link>
            <button
              onClick={() => { setResult(null); setStep(0); }}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Start Over
            </button>
          </div>

          <motion.h1
            className="text-4xl md:text-6xl font-black mb-12 text-center text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Brand <span className="text-gradient-neon">Initialized</span>
          </motion.h1>

          <div ref={brandKitRef} className="space-y-8 max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              <ResultCard title="Generated Names" delay={0.1}>
                <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {result.names.map((n) => (
                    <button
                      key={n}
                      onClick={() => copyText(n, n)}
                      className="group relative bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/50 p-4 rounded-xl transition-all flex flex-col items-center justify-center min-h-[80px]"
                    >
                      <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{n}</span>
                      {copied === n ? <Check className="w-4 h-4 text-green-400 absolute top-2 right-2" /> : <Copy className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 absolute top-2 right-2" />}
                    </button>
                  ))}
                </div>
              </ResultCard>

              <ResultCard title="Visual Palette" delay={0.2}>
                <div className="grid grid-cols-3 gap-4">
                  {result.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => copyText(c.hex, c.hex)}
                      className="group relative flex flex-col rounded-xl overflow-hidden border border-white/10 transition-transform hover:scale-105"
                    >
                      <div className="h-16 w-full" style={{ background: c.hex }} />
                      <div className="bg-muted/30 p-2 text-center">
                        <p className="text-[10px] font-bold text-foreground truncate">{c.name}</p>
                        <p className="text-[9px] text-muted-foreground font-mono uppercase">{c.hex}</p>
                      </div>
                      {copied === c.hex && <div className="absolute inset-0 flex items-center justify-center bg-black/40"><Check className="w-4 h-4 text-white" /></div>}
                    </button>
                  ))}
                </div>
              </ResultCard>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <ResultCard title="Taglines" delay={0.3}>
                  <div className="space-y-3">
                    {result.taglines.map((t, i) => (
                      <div key={i} onClick={() => copyText(t, `tag-${i}`)} className="bg-white/5 hover:bg-white/10 border-l-4 border-primary p-4 rounded-r-xl cursor-pointer relative group transition-colors">
                        <p className="text-sm text-foreground italic">"{t}"</p>
                        {copied === `tag-${i}` && <Check className="w-4 h-4 text-primary absolute top-2 right-2" />}
                      </div>
                    ))}
                  </div>
                </ResultCard>
              </div>

              <div className="lg:col-span-2">
                <ResultCard title="Brand Messaging" delay={0.4}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <h4 className="text-[10px] font-bold text-primary uppercase mb-2">Social Preview</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{result.socialPost}</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                        <h4 className="text-[10px] font-bold text-primary uppercase mb-2">Brand Bio</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">{result.bio}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-[10px] font-bold text-muted-foreground uppercase mb-2">Voice Traits</h4>
                        <div className="flex flex-wrap gap-2">
                          {result.voiceTraits.map(v => <span key={v} className="px-2 py-1 bg-primary/10 border border-primary/20 rounded text-[10px] text-primary font-bold uppercase">{v}</span>)}
                        </div>
                      </div>
                      {result.sentiment && (
                        <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                          <h4 className="text-[10px] font-bold text-primary uppercase mb-1">Sentiment Analysis</h4>
                          <p className="text-sm font-bold text-foreground">{result.sentiment}</p>
                          <p className="text-[10px] text-muted-foreground">Confidence: {((result.confidence || 0) * 100).toFixed(0)}%</p>
                        </div>
                      )}
                    </div>
                  </div>
                </ResultCard>
              </div>
            </div>

            {result.logoUrl && (
              <ResultCard title="Visual Assets" delay={0.5}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-8 flex items-center justify-center aspect-square border border-white/10 overflow-hidden group">
                    <img src={result.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  {result.moodboardUrl && (
                    <div className="rounded-2xl overflow-hidden border border-white/10 aspect-square group">
                      <img src={result.moodboardUrl} alt="Moodboard" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                  )}
                </div>
              </ResultCard>
            )}

            {result.strategy && (
              <ResultCard title="Strategic Roadmap" delay={0.6}>
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{result.strategy}</p>
                </div>
              </ResultCard>
            )}
          </div>

          <div className="mt-12 flex justify-center">
            <div className="relative inline-block">
              {/* Main download button */}
              <button
                onClick={() => setExportOpen((o) => !o)}
                disabled={!!exporting}
                className="px-10 py-4 bg-primary text-primary-foreground font-bold rounded-xl cyan-glow hover:scale-105 transition-transform flex items-center gap-2"
              >
                {exporting ? <Loader2 className="w-5 h-5 animate-spin" /> : <Download className="w-5 h-5" />}
                {exporting ? `Exporting ${exporting.toUpperCase()}…` : "Export Brand Kit"}
                <ChevronDown className={`w-4 h-4 transition-transform ${exportOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Format dropdown */}
              <AnimatePresence>
                {exportOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 glass-strong border border-white/10 rounded-xl overflow-hidden shadow-2xl w-52 z-50"
                  >
                    {[
                      { format: "png"  as const, label: "Export as PNG",  icon: FileImage,  desc: "Lossless image" },
                      { format: "jpeg" as const, label: "Export as JPEG", icon: FileImage,  desc: "Compressed image" },
                      { format: "pdf"  as const, label: "Export as PDF",  icon: FileText,   desc: "Print-ready PDF" },
                      { format: "json" as const, label: "Export as JSON", icon: FileJson,   desc: "Raw data bundle" },
                    ].map(({ format, label, icon: Icon, desc }) => (
                      <button
                        key={format}
                        onClick={() => downloadAs(format)}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-primary/15 transition-colors text-left border-b border-white/5 last:border-0"
                      >
                        <Icon className="w-4 h-4 text-primary shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-foreground">{label}</p>
                          <p className="text-[10px] text-muted-foreground">{desc}</p>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-24 bg-background">
      <Navbar />
      
      <div className="w-full max-w-2xl mb-12 text-center">
        <motion.h1 
          className="text-4xl md:text-6xl font-black text-foreground mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Brand <span className="text-gradient-neon">Forge</span>
        </motion.h1>
        <p className="text-muted-foreground">Architect your identity in four simple steps.</p>
      </div>

      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-between px-4">
          {STEPS.map((s, i) => (
            <div key={s} className="flex flex-col items-center gap-2">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold transition-all duration-500 ${i <= step ? "bg-primary text-primary-foreground shadow-[0_0_20px_rgba(var(--primary),0.4)]" : "bg-white/5 text-muted-foreground border border-white/10"}`}>
                {i < step ? <Check className="w-5 h-5" /> : i + 1}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${i <= step ? "text-primary" : "text-muted-foreground"}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="w-full max-w-2xl glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-cyan-500 to-purple-500 opacity-50" />
        
        <AnimatePresence mode="wait">
          {step === 0 && (
            <StepPanel key="industry" title="Define your industry">
              <input
                value={input.industry}
                onChange={(e) => setInput({ ...input, industry: e.target.value })}
                placeholder="e.g. Quantum Computing, High Fashion..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-foreground focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                autoFocus
              />
            </StepPanel>
          )}
          {step === 1 && (
            <StepPanel key="audience" title="Target demographic">
              <input
                value={input.audience}
                onChange={(e) => setInput({ ...input, audience: e.target.value })}
                placeholder="e.g. Gen-Z innovators, Enterprise leaders..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-foreground focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                autoFocus
              />
            </StepPanel>
          )}
          {step === 2 && (
            <StepPanel key="values" title="Core values & keywords">
              <textarea
                value={input.values}
                onChange={(e) => setInput({ ...input, values: e.target.value })}
                placeholder="e.g. Sustainability, Speed, Reliability..."
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-foreground focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50 resize-none mb-4"
                autoFocus
              />
              <input
                value={input.keywords}
                onChange={(e) => setInput({ ...input, keywords: e.target.value })}
                placeholder="Keywords: modern, bold, ethereal..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-foreground focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
              />
            </StepPanel>
          )}
          {step === 3 && (
            <StepPanel key="tone" title="Semantic tone">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {tones.map((t) => (
                  <button
                    key={t}
                    onClick={() => setInput({ ...input, tone: t })}
                    className={`px-4 py-3 rounded-xl border font-bold text-xs uppercase tracking-widest transition-all ${input.tone === t ? "bg-primary border-primary text-primary-foreground shadow-lg" : "bg-white/5 border-white/10 text-muted-foreground hover:text-foreground"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </StepPanel>
          )}
          {step === 4 && (
            <StepPanel key="generate" title="Initialize Synthesis">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3 text-sm mb-8">
                <div className="flex justify-between"><span className="text-muted-foreground">Industry</span><span className="text-foreground font-bold">{input.industry}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Audience</span><span className="text-foreground font-bold">{input.audience}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Tone</span><span className="text-foreground font-bold">{input.tone}</span></div>
              </div>
              <button
                onClick={generate}
                disabled={loading}
                className="w-full py-5 bg-primary text-primary-foreground font-black rounded-xl text-xl hover:scale-[1.02] transition-transform disabled:opacity-50 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(var(--primary),0.3)]"
              >
                {loading ? <><Loader2 className="w-6 h-6 animate-spin" /> Synthesizing...</> : <><Sparkles className="w-6 h-6" /> Forge Brand</>}
              </button>
            </StepPanel>
          )}
        </AnimatePresence>

        {step < 4 && (
          <div className="flex justify-between mt-12 pt-8 border-t border-white/5">
            <button onClick={prev} disabled={step === 0} className="flex items-center gap-2 text-muted-foreground hover:text-foreground disabled:opacity-20 transition-colors font-bold uppercase text-xs tracking-widest">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button onClick={next} disabled={!canProceed()} className="flex items-center gap-2 text-primary hover:text-primary/80 disabled:opacity-20 transition-colors font-bold uppercase text-xs tracking-widest">
              Next <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const StepPanel = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3 }}
  >
    <h2 className="text-2xl font-bold text-foreground mb-8">{title}</h2>
    {children}
  </motion.div>
);

const ResultCard = ({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) => (
  <motion.div
    className="glass rounded-2xl p-6 border border-white/5"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
  >
    <h3 className="text-xs font-black uppercase tracking-[0.2em] mb-6 text-primary">{title}</h3>
    {children}
  </motion.div>
);

export default GeneratorPage;
