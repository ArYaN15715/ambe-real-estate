import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import {
  ArrowUpRight,
  Building2,
  Home,
  TrendingUp,
  Warehouse,
} from "lucide-react";
import { useRef } from "react";

// ─── Reveal wrapper ─────────────────────────────────────────────────────────
function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.1,
  });
  const transform = {
    up: isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10",
    left: isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10",
    right: isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10",
  }[direction];

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${transform} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── Animated counter ───────────────────────────────────────────────────────
function StatPill({ value, label }: { value: string; label: string }) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.3,
  });
  return (
    <div
      ref={ref}
      className={`text-center transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-6 scale-95"}`}
    >
      <p className="font-display text-3xl sm:text-4xl font-bold text-[#C9A14A] leading-none mb-2 tabular-nums">
        {value}
      </p>
      <p className="font-body text-xs uppercase tracking-widest text-white/40">
        {label}
      </p>
    </div>
  );
}

// ─── Service card ───────────────────────────────────────────────────────────
interface ServiceDef {
  id: string;
  icon: React.FC<{ className?: string }>;
  title: string;
  subtitle: string;
  desc: string;
  accent: string;
  ocid: string;
}

const SERVICES: ServiceDef[] = [
  {
    id: "industrial",
    icon: Warehouse,
    title: "Industrial Properties",
    subtitle: "Warehouses · GIDC Plots · Manufacturing Units",
    desc: "Strategic industrial land and built-up units across Vadodara's growth corridors — Savli, Padra, Halol Highway, and Makarpura GIDC. We identify high-yield opportunities before they hit the open market.",
    accent: "from-orange-900/20 to-transparent",
    ocid: "services.industrial_explore_link",
  },
  {
    id: "commercial",
    icon: Building2,
    title: "Commercial Spaces",
    subtitle: "Offices · Showrooms · Retail Units",
    desc: "Prime retail, office, and commercial properties in Alkapuri, Fatehgunj, and Akota — Vadodara's most active business districts. Curated deals with maximum brand visibility and ROI.",
    accent: "from-blue-900/20 to-transparent",
    ocid: "services.commercial_explore_link",
  },
  {
    id: "residential",
    icon: Home,
    title: "Residential Deals",
    subtitle: "Villas · Apartments · Plotted Developments",
    desc: "Curated homes and residences for discerning buyers in Vadodara's most sought-after pockets — Gotri, Karelibaug, Manjalpur, and Race Course. Space, privacy, and premium finishes.",
    accent: "from-emerald-900/20 to-transparent",
    ocid: "services.residential_explore_link",
  },
  {
    id: "investment",
    icon: TrendingUp,
    title: "Investment Consulting",
    subtitle: "Portfolio Advisory · Growth Zones · Exit Strategy",
    desc: "Data-driven investment advisory for maximum returns in Vadodara's evolving real estate market. We map growth corridors, emerging zones, and undervalued assets before the crowd arrives.",
    accent: "from-purple-900/20 to-transparent",
    ocid: "services.investment_explore_link",
  },
];

function ServiceCard({
  service,
  index,
}: { service: ServiceDef; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <Reveal delay={index * 120} direction="up">
      <div
        ref={cardRef}
        className="group relative flex flex-col h-full rounded-2xl overflow-hidden cursor-pointer
          bg-[#111827] border-l-2 border-l-[#C9A14A]/40 border border-[#C9A14A]/10
          hover:border-[#C9A14A]/50 hover:border-l-[#C9A14A]
          hover:shadow-[0_16px_60px_rgba(201,161,74,0.12),0_0_0_1px_rgba(201,161,74,0.15)]
          transition-all duration-500 ease-out hover:-translate-y-1"
        data-ocid={service.ocid}
      >
        {/* Ambient top-left glow on hover */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
        />

        {/* Gold top shimmer line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-[#C9A14A]/0 via-[#C9A14A]/60 to-[#C9A14A]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10 p-6 sm:p-7 flex flex-col h-full">
          {/* Icon */}
          <div className="mb-6 w-12 h-12 rounded-xl bg-[#C9A14A]/10 border border-[#C9A14A]/20 flex items-center justify-center group-hover:bg-[#C9A14A]/20 group-hover:border-[#C9A14A]/40 transition-all duration-300">
            <service.icon className="w-6 h-6 text-[#C9A14A]" />
          </div>

          {/* Title */}
          <h3 className="font-display text-lg font-semibold text-white mb-1 group-hover:text-[#C9A14A] transition-colors duration-300 leading-snug">
            {service.title}
          </h3>

          {/* Subtitle */}
          <p className="font-body text-[11px] uppercase tracking-widest text-[#C9A14A]/50 mb-4">
            {service.subtitle}
          </p>

          {/* Gold divider */}
          <div className="w-8 h-px bg-[#C9A14A]/30 mb-4 group-hover:w-16 group-hover:bg-[#C9A14A]/60 transition-all duration-500" />

          {/* Description */}
          <p className="font-body text-sm text-white/55 leading-relaxed flex-1">
            {service.desc}
          </p>

          {/* CTA */}
          <button
            type="button"
            className="inline-flex items-center gap-1.5 mt-6 text-[#C9A14A] text-sm font-semibold font-body
              group-hover:gap-3 transition-all duration-300 cursor-pointer"
            onClick={() => {
              const el = document.getElementById("consultation");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </Reveal>
  );
}

// ─── Full-bleed heritage interstitial ────────────────────────────────────────
function HeritageInterstitial() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  });
  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden my-16 sm:my-20"
      style={{
        borderTop: "1px solid rgba(201,161,74,0.3)",
        borderBottom: "1px solid rgba(201,161,74,0.3)",
      }}
    >
      {/* Full-bleed background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=1920&q=80&auto=format&fit=crop')",
          filter: "brightness(0.15) saturate(0.6)",
        }}
        aria-hidden="true"
      />

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.8) 50%, rgba(15,23,42,0.92) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Gold tint wash */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(201,161,74,0.03)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 py-16 sm:py-20 px-4 text-center">
        <div
          className={`transition-all duration-1000 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Label */}
          <p className="font-body text-[11px] uppercase tracking-[0.3em] text-[#C9A14A]/70 mb-6">
            Our Legacy
          </p>

          {/* Main headline */}
          <h2
            className="font-display font-bold text-white leading-none mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            <span className="italic text-[#C9A14A]">20+ Years</span> of Trusted
            Expertise
          </h2>

          {/* Gold divider */}
          <div className="flex items-center justify-center gap-4 my-6">
            <div
              className="h-px bg-gradient-to-r from-transparent to-[#C9A14A]/50"
              style={{
                width: isVisible ? "80px" : "0px",
                transition: "width 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s",
              }}
            />
            <div className="w-1.5 h-1.5 rounded-full bg-[#C9A14A]" />
            <div
              className="h-px bg-gradient-to-l from-transparent to-[#C9A14A]/50"
              style={{
                width: isVisible ? "80px" : "0px",
                transition: "width 1.2s cubic-bezier(0.22,1,0.36,1) 0.3s",
              }}
            />
          </div>

          {/* Subtext */}
          <p
            className="font-body text-white/50 max-w-xl mx-auto leading-relaxed"
            style={{ fontSize: "clamp(0.875rem, 2vw, 1.125rem)" }}
          >
            Connecting visionary investors with Vadodara's finest properties
            since 2006 — industrial corridors, commercial hubs, and residential
            estates.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Stats bar ───────────────────────────────────────────────────────────────
const STATS = [
  { value: "18+", label: "Years Experience" },
  { value: "500+", label: "Deals Closed" },
  { value: "₹200Cr+", label: "in Transactions" },
];

// ─── Main Section ────────────────────────────────────────────────────────────
export function ServicesSection() {
  const { ref: bgRef, isVisible: bgVisible } = useScrollAnimation<HTMLElement>({
    threshold: 0.05,
  });

  return (
    <section
      id="services"
      ref={bgRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(170deg, #0d1a2e 0%, #0F172A 40%, #0a1525 100%)",
      }}
    >
      {/* Cinematic grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201,161,74,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201,161,74,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Radial gold light from top */}
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full pointer-events-none transition-opacity duration-1000 ${bgVisible ? "opacity-100" : "opacity-0"}`}
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,161,74,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ── Section header ── */}
        <div className="text-center mb-16 sm:mb-20">
          <Reveal direction="up">
            <p className="font-body text-xs uppercase tracking-[0.25em] text-[#C9A14A] mb-4">
              What We Do
            </p>
          </Reveal>

          <Reveal direction="up" delay={100}>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-4">
              Our{" "}
              <span className="relative inline-block italic">
                Expertise
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#C9A14A]/0 via-[#C9A14A] to-[#C9A14A]/0" />
              </span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={180}>
            <p className="font-body text-base sm:text-lg text-white/45 max-w-xl mx-auto leading-relaxed mt-6">
              End-to-end property advisory across all asset classes —
              industrial, commercial, residential, and investment.
            </p>
          </Reveal>

          {/* Gold divider */}
          <Reveal direction="up" delay={240}>
            <div className="flex items-center justify-center gap-4 mt-8">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C9A14A]/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#C9A14A]" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C9A14A]/60" />
            </div>
          </Reveal>
        </div>

        {/* ── Service cards 2×2 grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* ── Full-bleed heritage interstitial ── */}
        <HeritageInterstitial />

        {/* ── Stats bar ── */}
        <Reveal direction="up" delay={200}>
          <div
            className="relative rounded-2xl overflow-hidden border border-[#C9A14A]/15 bg-[#0d1625]"
            style={{
              backgroundImage:
                "linear-gradient(135deg, rgba(201,161,74,0.04) 0%, transparent 60%)",
            }}
          >
            {/* Top gold line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/50 to-transparent" />

            <div className="grid grid-cols-3 divide-x divide-[#C9A14A]/10 py-10 sm:py-12">
              {STATS.map(({ value, label }, i) => (
                <div key={label} className={`px-6 sm:px-10 ${i > 0 ? "" : ""}`}>
                  <StatPill value={value} label={label} />
                </div>
              ))}
            </div>

            {/* Bottom gold line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A14A]/50 to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
