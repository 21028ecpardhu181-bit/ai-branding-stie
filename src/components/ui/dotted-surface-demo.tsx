import { DottedSurface } from "@/components/ui/dotted-surface";

export default function DottedSurfaceDemo() {
  return (
    <div className="relative w-full h-screen bg-background overflow-hidden flex items-center justify-center">
      <DottedSurface />
      <h1 className="relative z-10 font-mono text-4xl font-semibold text-gradient-neon">
        Dotted Surface
      </h1>
    </div>
  );
}
