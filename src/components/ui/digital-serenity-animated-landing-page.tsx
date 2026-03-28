import React, { useState, useEffect, useRef } from 'react';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface MouseGradientStyle {
  left: string;
  top: string;
  opacity: number;
}

const DigitalSerenity: React.FC = () => {
  const [mouseGradientStyle, setMouseGradientStyle] = useState<MouseGradientStyle>({
    left: '0px',
    top: '0px',
    opacity: 0,
  });
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [scrolled, setScrolled] = useState(false);
  const floatingElementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const wordElements = document.querySelectorAll<HTMLElement>('.word-animate');
      wordElements.forEach((word) => {
        const delay = parseInt(word.getAttribute('data-delay') || '0', 10);
        setTimeout(() => {
          if (word) word.style.animation = 'word-appear 0.8s ease-out forwards';
        }, delay);
      });
    }, 500);
    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseGradientStyle({ left: `${e.clientX}px`, top: `${e.clientY}px`, opacity: 1 });
    };
    const handleMouseLeave = () => {
      setMouseGradientStyle((prev) => ({ ...prev, opacity: 0 }));
    };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newRipple: Ripple = { id: Date.now(), x: e.clientX, y: e.clientY };
      setRipples((prev) => [...prev, newRipple]);
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== newRipple.id)), 1000);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    const wordElements = document.querySelectorAll<HTMLElement>('.word-animate');
    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target) target.style.textShadow = '0 0 20px rgba(203, 213, 225, 0.5)';
    };
    const handleMouseLeave = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target) target.style.textShadow = 'none';
    };
    wordElements.forEach((word) => {
      word.addEventListener('mouseenter', handleMouseEnter);
      word.addEventListener('mouseleave', handleMouseLeave);
    });
    return () => {
      wordElements.forEach((word) => {
        word.removeEventListener('mouseenter', handleMouseEnter);
        word.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.floating-element-animate');
    floatingElementsRef.current = Array.from(elements);
    const handleScroll = () => {
      if (!scrolled) {
        setScrolled(true);
        floatingElementsRef.current.forEach((el, index) => {
          const delay = (parseFloat(el.style.animationDelay || '0') * 1000) + index * 100;
          setTimeout(() => {
            if (el) {
              el.style.animationPlayState = 'running';
              el.style.opacity = '';
            }
          }, delay);
        });
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolled]);

  const pageStyles = `
    #ds-mouse-gradient {
      position: fixed;
      pointer-events: none;
      border-radius: 9999px;
      background-image: radial-gradient(circle, rgba(156, 163, 175, 0.05), rgba(107, 114, 128, 0.05), transparent 70%);
      transform: translate(-50%, -50%);
      will-change: left, top, opacity;
      transition: left 70ms linear, top 70ms linear, opacity 300ms ease-out;
      z-index: 0;
    }
    @keyframes word-appear {
      0%   { opacity: 0; transform: translateY(30px) scale(0.8); filter: blur(10px); }
      50%  { opacity: 0.8; transform: translateY(10px) scale(0.95); filter: blur(2px); }
      100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
    }
    @keyframes ds-grid-draw {
      0%   { stroke-dashoffset: 1000; opacity: 0; }
      50%  { opacity: 0.3; }
      100% { stroke-dashoffset: 0; opacity: 0.15; }
    }
    @keyframes ds-pulse-glow {
      0%, 100% { opacity: 0.1; transform: scale(1); }
      50%       { opacity: 0.3; transform: scale(1.1); }
    }
    .word-animate {
      display: inline-block;
      opacity: 0;
      margin: 0 0.1em;
      transition: color 0.3s ease, transform 0.3s ease;
    }
    .word-animate:hover {
      color: #cbd5e1;
      transform: translateY(-2px);
    }
    .ds-grid-line {
      stroke: #94a3b8;
      stroke-width: 0.5;
      opacity: 0;
      stroke-dasharray: 5 5;
      stroke-dashoffset: 1000;
      animation: ds-grid-draw 2s ease-out forwards;
    }
    .ds-detail-dot {
      fill: #cbd5e1;
      opacity: 0;
      animation: ds-pulse-glow 3s ease-in-out infinite;
    }
    .ds-corner-element {
      position: absolute;
      width: 40px;
      height: 40px;
      border: 1px solid rgba(203, 213, 225, 0.2);
      opacity: 0;
      pointer-events: none;
      animation: word-appear 1s ease-out forwards;
    }
    .floating-element-animate {
      position: absolute;
      width: 2px;
      height: 2px;
      background: #cbd5e1;
      border-radius: 50%;
      opacity: 0;
      animation: ds-float 4s ease-in-out infinite;
      animation-play-state: paused;
      pointer-events: none;
    }
    @keyframes ds-float {
      0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
      25%       { transform: translateY(-10px) translateX(5px); opacity: 0.6; }
      50%       { transform: translateY(-5px) translateX(-3px); opacity: 0.4; }
      75%       { transform: translateY(-15px) translateX(7px); opacity: 0.8; }
    }
    .ds-ripple {
      position: fixed;
      width: 4px;
      height: 4px;
      background: rgba(203, 213, 225, 0.6);
      border-radius: 50%;
      transform: translate(-50%, -50%);
      pointer-events: none;
      animation: ds-pulse-glow 1s ease-out forwards;
      z-index: 9999;
    }
  `;

  return (
    <>
      <style>{pageStyles}</style>

      {/* Corner decorations */}
      <div className="ds-corner-element top-8 left-8" style={{ animationDelay: '4s' }}>
        <div className="absolute top-0 left-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full" />
      </div>
      <div className="ds-corner-element top-8 right-8" style={{ animationDelay: '4.2s' }}>
        <div className="absolute top-0 right-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full" />
      </div>
      <div className="ds-corner-element bottom-8 left-8" style={{ animationDelay: '4.4s' }}>
        <div className="absolute bottom-0 left-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full" />
      </div>
      <div className="ds-corner-element bottom-8 right-8" style={{ animationDelay: '4.6s' }}>
        <div className="absolute bottom-0 right-0 w-2 h-2 bg-slate-300 opacity-30 rounded-full" />
      </div>

      {/* Floating particles */}
      <div className="floating-element-animate" style={{ top: '25%', left: '15%', animationDelay: '0.5s' }} />
      <div className="floating-element-animate" style={{ top: '60%', left: '85%', animationDelay: '1s' }} />
      <div className="floating-element-animate" style={{ top: '40%', left: '10%', animationDelay: '1.5s' }} />
      <div className="floating-element-animate" style={{ top: '75%', left: '90%', animationDelay: '2s' }} />

      {/* SVG grid lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ zIndex: 0 }}>
        <defs>
          <pattern id="ds-grid-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(100, 116, 139, 0.08)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ds-grid-pattern)" />
        <line x1="0" y1="20%" x2="100%" y2="20%" className="ds-grid-line" style={{ animationDelay: '0.5s' }} />
        <line x1="0" y1="80%" x2="100%" y2="80%" className="ds-grid-line" style={{ animationDelay: '1s' }} />
        <line x1="20%" y1="0" x2="20%" y2="100%" className="ds-grid-line" style={{ animationDelay: '1.5s' }} />
        <line x1="80%" y1="0" x2="80%" y2="100%" className="ds-grid-line" style={{ animationDelay: '2s' }} />
        <circle cx="20%" cy="20%" r="2" className="ds-detail-dot" style={{ animationDelay: '3s' }} />
        <circle cx="80%" cy="20%" r="2" className="ds-detail-dot" style={{ animationDelay: '3.2s' }} />
        <circle cx="20%" cy="80%" r="2" className="ds-detail-dot" style={{ animationDelay: '3.4s' }} />
        <circle cx="80%" cy="80%" r="2" className="ds-detail-dot" style={{ animationDelay: '3.6s' }} />
        <circle cx="50%" cy="50%" r="1.5" className="ds-detail-dot" style={{ animationDelay: '4s' }} />
      </svg>

      {/* Mouse glow */}
      <div
        id="ds-mouse-gradient"
        className="w-96 h-96 blur-3xl"
        style={{ left: mouseGradientStyle.left, top: mouseGradientStyle.top, opacity: mouseGradientStyle.opacity }}
      />

      {/* Click ripples */}
      {ripples.map((ripple) => (
        <div key={ripple.id} className="ds-ripple" style={{ left: `${ripple.x}px`, top: `${ripple.y}px` }} />
      ))}
    </>
  );
};

export default DigitalSerenity;
