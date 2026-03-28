"use client";
import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, Link as LinkIcon, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
  gradient: string;
  route?: string;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
}

export default function RadialOrbitalTimeline({
  timelineData,
}: RadialOrbitalTimelineProps) {
  const navigate = useNavigate();
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({});
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState: Record<number, boolean> = {};
      Object.keys(prev).forEach((key) => { newState[parseInt(key)] = false; });
      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);
        const relatedItems = getRelatedItems(id);
        const newPulse: Record<number, boolean> = {};
        relatedItems.forEach((relId) => { newPulse[relId] = true; });
        setPulseEffect(newPulse);
        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }
      return newState;
    });
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (autoRotate) {
      timer = setInterval(() => {
        setRotationAngle((prev) => Number(((prev + 0.3) % 360).toFixed(3)));
      }, 50);
    }
    return () => { if (timer) clearInterval(timer); };
  }, [autoRotate]);

  const centerViewOnNode = (nodeId: number) => {
    const nodeIndex = timelineData.findIndex((item) => item.id === nodeId);
    const totalNodes = timelineData.length;
    const targetAngle = (nodeIndex / totalNodes) * 360;
    setRotationAngle(270 - targetAngle);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 200;
    const radian = (angle * Math.PI) / 180;
    const x = radius * Math.cos(radian);
    const y = radius * Math.sin(radian);
    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    const opacity = Math.max(0.4, Math.min(1, 0.4 + 0.6 * ((1 + Math.sin(radian)) / 2)));
    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (itemId: number): number[] => {
    const current = timelineData.find((item) => item.id === itemId);
    return current ? current.relatedIds : [];
  };

  const isRelatedToActive = (itemId: number): boolean => {
    if (!activeNodeId) return false;
    return getRelatedItems(activeNodeId).includes(itemId);
  };

  return (
    <div
      className="w-full h-[600px] flex items-center justify-center overflow-visible relative"
      ref={containerRef}
      onClick={handleContainerClick}
    >
      <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
        <div
          className="absolute w-full h-full flex items-center justify-center"
          ref={orbitRef}
          style={{ perspective: "1000px" }}
        >
          {/* Center orb */}
          <div
            className="absolute w-16 h-16 rounded-full flex items-center justify-center z-10"
            style={{ background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--blue-accent)), hsl(var(--purple-accent)))" }}
          >
            <div className="absolute w-20 h-20 rounded-full border border-primary/30 animate-ping opacity-60" />
            <div className="absolute w-28 h-28 rounded-full border border-primary/20 animate-ping opacity-40" style={{ animationDelay: "0.5s" }} />
            <div className="w-8 h-8 rounded-full bg-background/80 backdrop-blur-md" />
          </div>

          {/* Orbit ring */}
          <div className="absolute w-[420px] h-[420px] rounded-full border border-primary/15 pointer-events-none" />

          {/* Nodes */}
          {timelineData.map((item, index) => {
            const position = calculateNodePosition(index, timelineData.length);
            const isExpanded = expandedItems[item.id];
            const isRelated = isRelatedToActive(item.id);
            const isPulsing = pulseEffect[item.id];
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                ref={(el) => (nodeRefs.current[item.id] = el)}
                className="absolute transition-all duration-700 cursor-pointer"
                style={{
                  transform: `translate(${position.x}px, ${position.y}px)`,
                  zIndex: isExpanded ? 200 : position.zIndex,
                  opacity: isExpanded ? 1 : position.opacity,
                }}
                onClick={(e) => { e.stopPropagation(); toggleItem(item.id); }}
              >
                {/* Glow aura */}
                <div
                  className={`absolute rounded-full ${isPulsing ? "animate-pulse" : ""}`}
                  style={{
                    background: `radial-gradient(circle, hsl(var(--primary) / 0.25) 0%, transparent 70%)`,
                    width: `${item.energy * 0.5 + 40}px`,
                    height: `${item.energy * 0.5 + 40}px`,
                    left: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                    top: `-${(item.energy * 0.5 + 40 - 40) / 2}px`,
                  }}
                />

                {/* Node icon button */}
                <div
                  className={`
                  w-12 h-12 rounded-full flex items-center justify-center
                  border-2 transition-all duration-300
                  ${isExpanded ? "scale-150 shadow-[0_0_20px_hsl(var(--primary)/0.5)]"
                    : isRelated ? "scale-110 animate-pulse"
                    : "hover:scale-110"}
                `}
                  style={{
                    background: isExpanded
                      ? `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--blue-accent)))`
                      : isRelated
                      ? `hsl(var(--primary) / 0.3)`
                      : `hsl(var(--card) / 0.9)`,
                    borderColor: isExpanded
                      ? `hsl(var(--primary))`
                      : isRelated
                      ? `hsl(var(--primary) / 0.7)`
                      : `hsl(var(--primary) / 0.25)`,
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <Icon
                    size={18}
                    style={{ color: isExpanded ? "hsl(var(--primary-foreground))" : "hsl(var(--primary))" }}
                  />
                </div>

                {/* Node label */}
                <div
                  className="absolute whitespace-nowrap text-xs font-semibold tracking-wider transition-all duration-300 text-center"
                  style={{
                    top: "3.5rem",
                    color: isExpanded ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))",
                    left: "50%",
                    transform: `translateX(-50%) ${isExpanded ? "scale(1.25)" : "scale(1)"}`,
                  }}
                >
                  {item.title}
                </div>

                {/* Expanded card */}
                {isExpanded && (
                  <Card
                    className="absolute top-20 left-1/2 -translate-x-1/2 w-72 overflow-visible z-[300] border-primary/30 shadow-[0_0_40px_hsl(var(--primary)/0.15)]"
                    style={{ background: "hsl(var(--card) / 0.95)", backdropFilter: "blur(20px)" }}
                  >
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-px h-3" style={{ background: "hsl(var(--primary) / 0.6)" }} />
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-center">
                        <Badge
                          className="px-2 text-xs border-primary/30 bg-primary/10"
                          style={{ color: "hsl(var(--primary))" }}
                        >
                          {item.category}
                        </Badge>
                        <span className="text-xs font-mono" style={{ color: "hsl(var(--muted-foreground))" }}>
                          Module {item.id}
                        </span>
                      </div>
                      <CardTitle className="text-sm mt-2 text-foreground">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                      <p>{item.content}</p>

                      {/* Energy bar */}
                      <div className="mt-4 pt-3 border-t border-primary/10">
                        <div className="flex justify-between items-center text-xs mb-1">
                          <span className="flex items-center gap-1">
                            <Zap size={10} style={{ color: "hsl(var(--primary))" }} />
                            Capability Level
                          </span>
                          <span className="font-mono" style={{ color: "hsl(var(--primary))" }}>{item.energy}%</span>
                        </div>
                        <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "hsl(var(--muted) / 0.5)" }}>
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.energy}%`,
                              background: `linear-gradient(to right, hsl(var(--primary)), hsl(var(--blue-accent)))`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Connected nodes */}
                      {item.relatedIds.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-primary/10">
                          <div className="flex items-center mb-2">
                            <LinkIcon size={10} className="mr-1" style={{ color: "hsl(var(--muted-foreground))" }} />
                            <h4 className="text-xs uppercase tracking-wider font-medium" style={{ color: "hsl(var(--muted-foreground))" }}>
                              Connected Modules
                            </h4>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {item.relatedIds.map((relatedId) => {
                              const rel = timelineData.find((i) => i.id === relatedId);
                              return (
                                <Button
                                  key={relatedId}
                                  variant="outline"
                                  size="sm"
                                  className="flex items-center h-6 px-2 py-0 text-xs rounded-lg border-primary/20 bg-primary/5 hover:bg-primary/15 transition-all"
                                  style={{ color: "hsl(var(--primary))" }}
                                  onClick={(e) => { e.stopPropagation(); toggleItem(relatedId); }}
                                >
                                  {rel?.title}
                                  <ArrowRight size={8} className="ml-1 opacity-60" />
                                </Button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* CTA — navigate to page */}
                      {item.route && (
                        <div className="mt-4 pt-3 border-t border-primary/10">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(item.route!);
                            }}
                            className="w-full py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                            style={{
                              background: `linear-gradient(135deg, hsl(var(--primary)), hsl(var(--blue-accent)))`,
                              color: "hsl(var(--primary-foreground))",
                              boxShadow: "0 0 20px hsl(var(--primary) / 0.3)",
                            }}
                          >
                            Launch {item.title}
                            <ArrowRight size={12} />
                          </button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
