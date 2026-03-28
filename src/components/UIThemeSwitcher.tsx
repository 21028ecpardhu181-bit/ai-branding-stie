import { useUITheme } from "../context/UIThemeContext";
import { Sparkles, Truck } from "lucide-react";

export default function UIThemeSwitcher() {
  const { theme, setTheme } = useUITheme();

  return (
    <div
      className="fixed bottom-8 right-8 z-[9999] flex flex-col gap-2 items-end"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="text-[10px] uppercase tracking-widest mb-1 opacity-50 text-white font-semibold">
        UI Theme
      </div>
      <div
        className="flex rounded-full overflow-hidden border"
        style={{
          borderColor: "rgba(255,255,255,0.15)",
          background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.5)",
        }}
      >
        {/* BrandForge option */}
        <button
          onClick={() => setTheme("brandforge")}
          className="flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300"
          style={{
            background: theme === "brandforge"
              ? "linear-gradient(135deg, hsl(185 80% 45%), hsl(220 80% 55%))"
              : "transparent",
            color: theme === "brandforge" ? "#000" : "rgba(255,255,255,0.5)",
          }}
        >
          <Sparkles size={13} />
          BrandForge
        </button>

        {/* Divider */}
        <div style={{ width: "1px", background: "rgba(255,255,255,0.1)" }} />

        {/* Targo option */}
        <button
          onClick={() => setTheme("targo")}
          className="flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300"
          style={{
            background: theme === "targo" ? "#EE3F2C" : "transparent",
            color: theme === "targo" ? "#fff" : "rgba(255,255,255,0.5)",
          }}
        >
          <Truck size={13} />
          Targo
        </button>
      </div>
    </div>
  );
}
