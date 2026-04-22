import { ChevronDown, MapPin, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Staggered word animation ─────────────────────────────────────────────────
function AnimatedHeadline({
  text,
  goldWords = [],
  italicWords = [],
}: {
  text: string;
  goldWords?: string[];
  italicWords?: string[];
}) {
  const words = text.split(" ").map((w, i) => ({ word: w, uid: `${w}-${i}` }));
  return (
    <h1 className="font-display font-bold leading-[1.05] tracking-tight">
      {words.map(({ word, uid }, wordIndex) => {
        const isGold = goldWords.includes(word);
        const isItalic = italicWords.includes(word);
        const delay = 0.3 + wordIndex * 0.08;
        return (
          <span
            key={uid}
            className="inline-block overflow-hidden"
            style={{ marginRight: wordIndex < words.length - 1 ? "0.28em" : 0 }}
          >
            <span
              className={`inline-block translate-y-full opacity-0
                ${isGold ? "text-[#C9A14A]" : "text-white"}
                ${isItalic ? "italic" : ""}`}
              style={{
                animation:
                  "heroWordReveal 0.75s cubic-bezier(0.22,1,0.36,1) forwards",
                animationDelay: `${delay}s`,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </h1>
  );
}

// ─── Grain overlay canvas ─────────────────────────────────────────────────────
function GrainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SIZE = 256;
    canvas.width = SIZE;
    canvas.height = SIZE;

    function drawNoise() {
      if (!ctx) return;
      const imgData = ctx.createImageData(SIZE, SIZE);
      const data = imgData.data;
      for (let i = 0; i < data.length; i += 4) {
        const v = Math.random() * 255;
        data[i] = v;
        data[i + 1] = v;
        data[i + 2] = v;
        data[i + 3] = Math.random() * 18 + 4;
      }
      ctx.putImageData(imgData, 0, 0);
    }

    drawNoise();
    let raf: number;
    let frame = 0;
    function loop() {
      frame++;
      if (frame % 3 === 0) drawNoise();
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-[0.045]"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

// ─── Animated gold line pair ──────────────────────────────────────────────────
function GoldLines({ visible }: { visible: boolean }) {
  return (
    <div
      className="relative flex items-center gap-4 mb-8 mx-auto max-w-xl px-4"
      aria-hidden="true"
    >
      <div
        className="h-px flex-1 bg-[#C9A14A]"
        style={{
          transformOrigin: "right",
          transform: visible ? "scaleX(1)" : "scaleX(0)",
          transition: "transform 1.1s cubic-bezier(0.22,1,0.36,1) 0.2s",
          opacity: 0.5,
        }}
      />
      <div
        className="w-1.5 h-1.5 rounded-full bg-[#C9A14A] flex-shrink-0"
        style={{
          opacity: visible ? 0.7 : 0,
          transition: "opacity 0.4s ease 1s",
        }}
      />
      <div
        className="h-px flex-1 bg-[#C9A14A]"
        style={{
          transformOrigin: "left",
          transform: visible ? "scaleX(1)" : "scaleX(0)",
          transition: "transform 1.1s cubic-bezier(0.22,1,0.36,1) 0.2s",
          opacity: 0.5,
        }}
      />
    </div>
  );
}

// ─── Scroll indicator ─────────────────────────────────────────────────────────
function ScrollIndicator() {
  return (
    <div
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-20"
      style={{ animation: "heroScrollBounce 2s ease-in-out infinite" }}
      aria-hidden="true"
    >
      <div className="w-px h-8 bg-gradient-to-b from-[#C9A14A]/60 to-transparent" />
      <ChevronDown className="w-4 h-4 text-[#C9A14A]/50" />
    </div>
  );
}

// ─── HeroSection ──────────────────────────────────────────────────────────────
export function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let ticking = false;
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallaxOffset = scrollY * 0.45;
  const contentOpacity = Math.max(0, 1 - scrollY / 500);
  const contentY = scrollY * 0.18;

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <style>{`
        @keyframes heroWordReveal {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroScrollBounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50%       { transform: translateX(-50%) translateY(6px); }
        }
        @keyframes heroPulse {
          0%, 100% { opacity: 0.3; }
          50%       { opacity: 0.7; }
        }
        @keyframes heroRotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes heroKenBurns {
          from { transform: scale(1.0) translateY(0px); }
          to   { transform: scale(1.10) translateY(-20px); }
        }
        @keyframes heroGoldLine {
          from { transform: scaleX(0); opacity: 0; }
          to   { transform: scaleX(1); opacity: 1; }
        }
        @keyframes heroLocationTag {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <section
        id="hero"
        ref={heroRef}
        className="relative w-full overflow-hidden"
        style={{ height: "100svh", minHeight: "600px" }}
        aria-label="Hero section"
      >
        {/* ── Layer 0: deep navy base ─────────────────────────────────── */}
        <div className="absolute inset-0 bg-[#05101e]" />

        {/* ── Layer 1: Ken Burns parallax background image ─────────────── */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1920&q=80&auto=format&fit=crop')",
            transform: `translateY(${parallaxOffset}px)`,
            animation: "heroKenBurns 22s ease-in-out forwards",
            transformOrigin: "center center",
            filter: "brightness(0.22) saturate(0.65)",
            willChange: "transform",
          }}
          aria-hidden="true"
        />

        {/* ── Layer 2: Multi-layer cinematic overlay ────────────────────── */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 70% at 50% 35%, transparent 0%, rgba(5,16,30,0.5) 50%, rgba(5,16,30,0.88) 100%)",
          }}
          aria-hidden="true"
        />
        {/* Gold tint layer */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(201,161,74,0.03)" }}
          aria-hidden="true"
        />
        {/* Bottom fade */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(5,16,30,0.15) 0%, transparent 30%, transparent 65%, rgba(5,16,30,0.7) 85%, #05101e 100%)",
          }}
          aria-hidden="true"
        />

        {/* ── Layer 3: Film grain ──────────────────────────────────────── */}
        <GrainOverlay />

        {/* ── Layer 4: Ambient gold glow spheres ──────────────────────── */}
        <div
          className="absolute top-[-10%] left-[-5%] w-[55vw] h-[55vw] rounded-full pointer-events-none z-[5]"
          style={{
            background:
              "radial-gradient(circle, rgba(201,161,74,0.07) 0%, transparent 65%)",
            animation: "heroPulse 7s ease-in-out infinite",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute bottom-[-5%] right-[-5%] w-[40vw] h-[40vw] rounded-full pointer-events-none z-[5]"
          style={{
            background:
              "radial-gradient(circle, rgba(201,161,74,0.05) 0%, transparent 65%)",
            animation: "heroPulse 9s ease-in-out infinite 2s",
          }}
          aria-hidden="true"
        />

        {/* ── Layer 5: Decorative corner accent ───────────────────────── */}
        <div
          className="absolute top-20 right-8 w-24 h-24 pointer-events-none z-[6] hidden sm:block"
          aria-hidden="true"
        >
          <div
            className="w-full h-full border border-[#C9A14A]/15 rounded-full"
            style={{ animation: "heroRotate 30s linear infinite" }}
          />
          <div
            className="absolute inset-3 border border-[#C9A14A]/10 rounded-full"
            style={{ animation: "heroRotate 20s linear infinite reverse" }}
          />
          <div className="absolute inset-[44%] bg-[#C9A14A]/30 rounded-full" />
        </div>

        {/* ── Animated horizontal gold accent line ────────────────────── */}
        {mounted && (
          <div
            className="absolute left-0 right-0 z-[7] pointer-events-none"
            style={{ top: "48%" }}
            aria-hidden="true"
          >
            <div
              style={{
                height: "1px",
                background:
                  "linear-gradient(to right, transparent, rgba(201,161,74,0.18) 30%, rgba(201,161,74,0.35) 50%, rgba(201,161,74,0.18) 70%, transparent)",
                transformOrigin: "left",
                animation:
                  "heroGoldLine 1.4s cubic-bezier(0.22,1,0.36,1) 1s both",
              }}
            />
          </div>
        )}

        {/* ── Layer 6: Main content ────────────────────────────────────── */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center z-20 px-4 sm:px-6"
          style={{
            opacity: contentOpacity,
            transform: `translateY(${contentY}px)`,
            willChange: "opacity, transform",
          }}
        >
          <div className="w-full max-w-4xl mx-auto text-center mt-10">
            {/* Established badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-[#C9A14A]/25 bg-[#C9A14A]/6"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(16px)",
                transition:
                  "opacity 0.7s ease 0.1s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.1s",
              }}
            >
              <Star className="w-3 h-3 text-[#C9A14A]" />
              <span className="font-body text-[11px] sm:text-xs text-[#C9A14A] tracking-[0.2em] uppercase">
                Established 2006 &nbsp;·&nbsp; Vadodara's Trusted Advisory
              </span>
            </div>

            {/* Gold flanking lines */}
            <GoldLines visible={mounted} />

            {/* Headline — staggered word reveal with italic accent */}
            <div className="text-4xl sm:text-6xl md:text-7xl mb-4">
              {mounted && (
                <AnimatedHeadline
                  text="Strategic Property Solutions in Vadodara"
                  goldWords={["Solutions"]}
                  italicWords={["Property"]}
                />
              )}
            </div>

            {/* Location tag */}
            {mounted && (
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-6
                  bg-[#C9A14A]/8 border border-[#C9A14A]/20"
                style={{
                  animation: "heroLocationTag 0.7s ease 1.4s both",
                }}
              >
                <MapPin className="w-3 h-3 text-[#C9A14A]/80" />
                <span className="font-body text-[11px] text-[#C9A14A]/80 tracking-[0.12em] uppercase">
                  Vadodara, Gujarat
                </span>
              </div>
            )}

            {/* Subtext */}
            <p
              className="font-body text-base sm:text-lg text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(16px)",
                transition:
                  "opacity 0.8s ease 1.3s, transform 0.8s cubic-bezier(0.22,1,0.36,1) 1.3s",
              }}
            >
              Industrial, Commercial &amp; Residential Deals Backed by Expertise
              Since 2006
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(20px)",
                transition:
                  "opacity 0.8s ease 1.55s, transform 0.8s cubic-bezier(0.22,1,0.36,1) 1.55s",
              }}
            >
              <button
                type="button"
                onClick={() => scrollTo("consultation")}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-body font-semibold text-sm bg-[#C9A14A] text-[#0F172A]
                  hover:bg-[#d4aa54] active:scale-95
                  transition-all duration-200 hover:shadow-[0_0_40px_rgba(201,161,74,0.4)]
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A14A]"
                data-ocid="hero.book_consultation_button"
              >
                Book Consultation
              </button>
              <button
                type="button"
                onClick={() => scrollTo("properties")}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-body font-semibold text-sm
                  border border-[#C9A14A]/50 text-[#C9A14A]
                  hover:bg-[#C9A14A]/10 hover:border-[#C9A14A]/80 active:scale-95
                  transition-all duration-200 backdrop-blur-sm
                  focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A14A]"
                data-ocid="hero.view_properties_button"
              >
                View Properties
              </button>
            </div>

            {/* Stats row */}
            <div
              className="flex items-center justify-center gap-8 sm:gap-12 mt-14"
              style={{
                opacity: mounted ? 1 : 0,
                transition: "opacity 0.8s ease 1.8s",
              }}
            >
              {[
                { val: "18+", label: "Years Active" },
                { val: "500+", label: "Deals Closed" },
                { val: "5.0★", label: "Client Rating" },
              ].map(({ val, label }) => (
                <div key={label} className="text-center">
                  <p
                    className="font-display font-bold text-2xl sm:text-3xl text-[#C9A14A]"
                    style={{ textShadow: "0 0 28px rgba(201,161,74,0.4)" }}
                  >
                    {val}
                  </p>
                  <p className="font-body text-[10px] text-white/35 uppercase tracking-[0.15em] mt-0.5">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Scroll indicator ─────────────────────────────────────────── */}
        <ScrollIndicator />
      </section>
    </>
  );
}
