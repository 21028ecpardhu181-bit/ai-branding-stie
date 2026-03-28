import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Sparkles, Loader2, Image as ImageIcon, RotateCcw, Download, Wand2, Palette, Shield } from "lucide-react";
import Navbar from "../components/Navbar";

const LogoGenerator = () => {
    const [prompt, setPrompt] = useState("");
    const [extraDetails, setExtraDetails] = useState("");
    const [loading, setLoading] = useState(false);
    const [generatedLogo, setGeneratedLogo] = useState<string | null>(null);
    const [style, setStyle] = useState("Minimalist");

    const styles = ["Minimalist", "Geometric", "Vintage", "Futuristic", "Hand-drawn", "Corporate"];

    const handleGenerate = async () => {
        if (!prompt) return;
        setLoading(true);
        setGeneratedLogo(null);

        try {
            const response = await fetch('http://localhost:8000/api/generate/visuals', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    industry: prompt,
                    audience: "General",
                    values: `${style}, ${extraDetails}`,
                    keywords: prompt,
                    tone: "Professional"
                })
            });

            if (!response.ok) throw new Error("Generation failed");

            const data = await response.json();
            if (data.logoUrl) {
                setGeneratedLogo(data.logoUrl);
            } else {
                alert("No logo URL returned. Check backend keys.");
            }
        } catch (err) {
            console.error(err);
            alert("Failed to generate logo. Ensure backend is running on port 8000.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-background text-foreground pt-24 pb-12">
            <Navbar />
            
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse delay-1000" />
            </div>

            <div className="container max-w-6xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center max-w-2xl mx-auto mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest mb-6 border border-primary/20">
                        <Wand2 className="w-3 h-3" />
                        <span>Visual Identity Engine</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-foreground">
                        Logo <span className="text-gradient-neon">Studio</span>
                    </h1>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Synthesize professional logos from semantic descriptions using our multi-model AI pipeline.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    <motion.div 
                        className="glass-strong rounded-3xl p-8 border border-white/10"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-primary mb-3">Brand Name & Industry</label>
                                <input
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="e.g. EcoFlow - Sustainable Energy"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-foreground focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-primary mb-3">Style Paradigm</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {styles.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setStyle(s)}
                                            className={`px-3 py-2.5 rounded-lg border text-[10px] font-bold uppercase tracking-widest transition-all ${style === s ? 'bg-primary border-primary text-primary-foreground shadow-lg' : 'bg-white/5 border-white/10 text-muted-foreground hover:text-foreground'}`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-primary mb-3">Style Refinement</label>
                                <textarea
                                    value={extraDetails}
                                    onChange={(e) => setExtraDetails(e.target.value)}
                                    placeholder="e.g. Cerulean blue accents, negative space, geometric symmetry..."
                                    rows={3}
                                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-foreground focus:border-primary outline-none transition-all resize-none placeholder:text-muted-foreground/50"
                                />
                            </div>

                            <button
                                onClick={handleGenerate}
                                disabled={loading || !prompt}
                                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 shadow-[0_0_30px_rgba(var(--primary),0.3)] text-lg uppercase tracking-widest"
                            >
                                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                                <span>{loading ? "Synthesizing..." : "Generate Logo"}</span>
                            </button>
                        </div>
                    </motion.div>

                    <div className="flex flex-col gap-6">
                        <div className="aspect-square w-full glass-strong rounded-3xl border border-white/10 flex items-center justify-center relative overflow-hidden group">
                            {loading ? (
                                <div className="flex flex-col items-center gap-6">
                                    <div className="relative">
                                        <div className="w-20 h-20 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                                        <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-primary animate-pulse" />
                                    </div>
                                    <p className="text-sm font-bold text-primary animate-pulse tracking-[0.2em] uppercase">Forging Identity...</p>
                                </div>
                            ) : generatedLogo ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="w-full h-full p-12 bg-white flex items-center justify-center relative"
                                >
                                    <img src={generatedLogo} alt="Generated Logo" className="max-w-full max-h-full object-contain" />
                                </motion.div>
                            ) : (
                                <div className="text-center space-y-4 opacity-20 group-hover:opacity-40 transition-opacity">
                                    <ImageIcon className="w-24 h-24 mx-auto" />
                                    <p className="font-black uppercase tracking-widest text-xs">Awaiting Initialization</p>
                                </div>
                            )}
                        </div>

                        {generatedLogo && !loading && (
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex gap-4"
                            >
                                <a
                                    href={generatedLogo}
                                    download="brandforge-logo.png"
                                    className="flex-1 bg-white text-background py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform uppercase tracking-widest"
                                >
                                    <Download className="w-5 h-5" /> Download Asset
                                </a>
                                <button
                                    onClick={handleGenerate}
                                    className="px-6 bg-white/5 border border-white/10 hover:bg-white/10 text-foreground rounded-2xl transition-all"
                                    title="Regenerate"
                                >
                                    <RotateCcw className="w-6 h-6" />
                                </button>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LogoGenerator;
