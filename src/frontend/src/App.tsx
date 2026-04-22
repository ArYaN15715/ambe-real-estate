import { PropertyModal } from "@/components/PropertyModal";
import { properties } from "@/data/properties";
import type { Property } from "@/data/properties";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ConsultationSection } from "@/sections/ConsultationSection";
import { HeroSection } from "@/sections/HeroSection";
import { ServicesSection } from "@/sections/ServicesSection";
import {
  Award,
  Building2,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Shield,
  Star,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";

// ─── Section reveal wrapper ──────────────────────────────────────────────────
function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ─── Header ──────────────────────────────────────────────────────────────────
function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Properties", href: "#properties" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#consultation" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#0F172A]/95 backdrop-blur-md border-b border-[#C9A14A]/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 group"
          data-ocid="nav.logo_link"
        >
          <div className="w-8 h-8 rounded-lg bg-[#C9A14A] flex items-center justify-center flex-shrink-0">
            <Building2 className="w-4 h-4 text-[#0F172A]" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-[#C9A14A] text-base tracking-wide leading-tight">
              Jay Ambe
            </span>
            <span className="font-body text-white/60 text-[10px] uppercase tracking-widest">
              Real Estate
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-body text-sm text-white/70 hover:text-[#C9A14A] transition-colors duration-200 relative group"
              data-ocid={`nav.${l.label.toLowerCase()}_link`}
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#C9A14A] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#consultation"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A14A] text-[#0F172A] font-semibold text-sm hover:bg-[#d4aa54] transition-colors duration-200"
            data-ocid="nav.book_consultation_button"
          >
            Book Consultation
          </a>
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-ocid="nav.hamburger_toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0F172A] border-t border-[#C9A14A]/10 px-4 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-white/70 hover:text-[#C9A14A] font-body text-sm transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <button
            type="button"
            className="text-center px-4 py-2.5 rounded-lg bg-[#C9A14A] text-[#0F172A] font-semibold text-sm"
            onClick={() => {
              setMobileOpen(false);
              window.location.hash = "#consultation";
            }}
            data-ocid="nav.mobile_consultation_button"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}

// ─── Property Card ───────────────────────────────────────────────────────────
const TYPE_DOT: Record<string, string> = {
  Industrial: "bg-orange-400",
  Commercial: "bg-blue-400",
  Residential: "bg-emerald-400",
};

function PropertyCard({
  prop,
  onOpen,
  index,
}: { prop: Property; onOpen: (p: Property) => void; index: number }) {
  return (
    <Reveal delay={index * 80}>
      <button
        type="button"
        className="group w-full text-left rounded-2xl overflow-hidden bg-[#131f35] border border-[#C9A14A]/10 hover:border-[#C9A14A]/40 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(201,161,74,0.15)] focus:outline-none focus:ring-2 focus:ring-[#C9A14A]/40 hover:-translate-y-1"
        onClick={() => onOpen(prop)}
        data-ocid={`properties.item.${index + 1}`}
        aria-label={`View details for ${prop.title}`}
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={prop.imageUrl}
            alt={prop.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131f35] via-[#131f35]/20 to-transparent" />
          {/* Dark overlay on hover */}
          <div className="absolute inset-0 bg-[#0F172A]/0 group-hover:bg-[#0F172A]/20 transition-all duration-300" />
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            <span className="px-2.5 py-0.5 text-xs font-bold bg-[#C9A14A] text-[#0F172A] rounded-full shadow-md">
              {prop.badge}
            </span>
          </div>
          {/* Tap to explore hint */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="px-3 py-1 rounded-full bg-[#C9A14A]/90 text-[#0F172A] text-xs font-bold shadow-lg">
              View Details
            </span>
          </div>
          {/* Gold accent line on hover */}
          <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-[#C9A14A] transition-all duration-500" />
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5">
          <div className="flex items-center gap-1.5 mb-2">
            <span
              className={`w-2 h-2 rounded-full flex-shrink-0 ${TYPE_DOT[prop.type]}`}
            />
            <span className="font-body text-xs text-white/40 uppercase tracking-widest">
              {prop.type}
            </span>
          </div>
          <h3 className="font-display text-base font-semibold text-white leading-snug mb-3 group-hover:text-[#C9A14A] transition-colors duration-200">
            {prop.title}
          </h3>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 text-white/50 text-xs">
              <MapPin className="w-3 h-3" />
              <span className="truncate max-w-[120px]">{prop.location}</span>
            </div>
            <span className="font-display font-bold text-[#C9A14A] text-sm">
              ₹{prop.price} {prop.priceUnit}
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-white/30">
            <span>
              {prop.area.toLocaleString()} {prop.areaUnit}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full border text-[10px] ${
                prop.status === "Available"
                  ? "border-emerald-700/40 text-emerald-400"
                  : "border-amber-700/40 text-amber-400"
              }`}
            >
              {prop.status}
            </span>
          </div>
        </div>
      </button>
    </Reveal>
  );
}

// ─── Properties Section ───────────────────────────────────────────────────────
function PropertiesSection({ onOpen }: { onOpen: (p: Property) => void }) {
  const [filter, setFilter] = useState<"All" | Property["type"]>("All");
  const filters = ["All", "Industrial", "Commercial", "Residential"] as const;

  const filtered =
    filter === "All" ? properties : properties.filter((p) => p.type === filter);

  return (
    <section id="properties" className="bg-[#0a1628] py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-12">
            <p className="font-body text-xs uppercase tracking-widest text-[#C9A14A] mb-3">
              Curated Listings
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Premium Properties
            </h2>
            <div className="w-16 h-0.5 bg-[#C9A14A] mx-auto" />
          </div>
        </Reveal>

        {/* Filters */}
        <Reveal delay={100}>
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full font-body text-sm transition-all duration-200 ${
                  filter === f
                    ? "bg-[#C9A14A] text-[#0F172A] font-semibold shadow-[0_0_16px_rgba(201,161,74,0.3)]"
                    : "border border-white/10 text-white/50 hover:border-[#C9A14A]/40 hover:text-[#C9A14A]"
                }`}
                data-ocid={`properties.filter.${f.toLowerCase()}_tab`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((p, i) => (
            <PropertyCard key={p.id} prop={p} onOpen={onOpen} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── About / Trust Section ────────────────────────────────────────────────────
function AboutSection() {
  const pillars = [
    {
      icon: Award,
      title: "Established 2006",
      desc: "18+ years of deep market knowledge and trusted client relationships in Vadodara.",
    },
    {
      icon: Shield,
      title: "End-to-End Support",
      desc: "From discovery to documentation — we handle every step of your property transaction.",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      desc: "Our team is available round the clock for urgent queries, site visits, and deal closures.",
    },
  ];

  return (
    <section id="about" className="bg-[#0a1628] py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <p className="font-body text-xs uppercase tracking-widest text-[#C9A14A] mb-3">
                Our Legacy
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6 leading-tight">
                Vadodara's Most Trusted
                <br />
                Property Advisory
              </h2>
              <p className="font-body text-white/60 leading-relaxed mb-6 text-sm sm:text-base">
                Since 2006, Jay Ambe Real Estate has been the go-to advisory for
                serious property buyers, investors, and businesses across
                Vadodara. We don't just list properties — we engineer deals that
                align with your financial goals.
              </p>
              <div className="flex items-center gap-3 mb-8">
                {["star1", "star2", "star3", "star4", "star5"].map((k) => (
                  <Star
                    key={k}
                    className="w-4 h-4 text-[#C9A14A] fill-[#C9A14A]"
                  />
                ))}
                <span className="font-body text-sm text-white/60 ml-2">
                  5.0 — Trusted by 500+ clients
                </span>
              </div>
              <a
                href="#consultation"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C9A14A] text-[#0F172A] font-semibold text-sm hover:bg-[#d4aa54] transition-colors"
                data-ocid="about.consult_link"
              >
                Start a Conversation <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 gap-4">
            {pillars.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 120}>
                <div className="flex gap-4 p-5 rounded-xl bg-[#131f35] border border-[#C9A14A]/10 hover:border-[#C9A14A]/25 transition-colors duration-300">
                  <div className="w-10 h-10 rounded-xl bg-[#C9A14A]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A14A]" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-semibold text-white mb-1">
                      {title}
                    </h3>
                    <p className="font-body text-xs text-white/50 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#060e1a] border-t border-[#C9A14A]/10 py-10 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-[#C9A14A] flex items-center justify-center">
                <Building2 className="w-3.5 h-3.5 text-[#0F172A]" />
              </div>
              <span className="font-display text-[#C9A14A] font-bold text-sm">
                Jay Ambe Real Estate
              </span>
            </div>
            <p className="font-body text-xs text-white/40 leading-relaxed">
              Vadodara's trusted property advisory since 2006. Industrial,
              commercial, and residential deals closed with integrity.
            </p>
          </div>
          <div>
            <h4 className="font-body text-xs uppercase tracking-widest text-white/30 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Properties", href: "#properties" },
                { label: "Services", href: "#services" },
                { label: "About", href: "#about" },
                { label: "Contact", href: "#consultation" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="font-body text-xs text-white/50 hover:text-[#C9A14A] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-body text-xs uppercase tracking-widest text-white/30 mb-3">
              Office
            </h4>
            <p className="font-body text-xs text-white/40 leading-relaxed">
              Krishna Residency
              <br />
              Waghodia Road, Vadodara
              <br />
              Gujarat — 390019
            </p>
            <a
              href="tel:+919876543210"
              className="inline-block mt-2 font-body text-xs text-[#C9A14A] hover:underline"
            >
              +91 98765 43210
            </a>
          </div>
        </div>
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-center">
          <p className="font-body text-[11px] text-white/25">
            © {year} Jay Ambe Real Estate. All rights reserved.
          </p>
          <p className="font-body text-[11px] text-white/25">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#C9A14A]/60 hover:text-[#C9A14A] transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Mobile sticky CTA bar ─────────────────────────────────────────────────────
function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-[#0F172A]/95 backdrop-blur-md border-t border-[#C9A14A]/15 px-4 py-3">
      <div className="flex gap-2">
        <a
          href="tel:+919876543210"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#131f35] border border-white/10 text-white text-sm font-semibold"
          data-ocid="mobile_bar.call_button"
        >
          <Phone className="w-4 h-4 text-[#C9A14A]" /> Call
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#131f35] border border-[#25D366]/20 text-[#25D366] text-sm font-semibold"
          data-ocid="mobile_bar.whatsapp_button"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
        <a
          href="#consultation"
          className="flex-1 flex items-center justify-center gap-1 py-2.5 rounded-xl bg-[#C9A14A] text-[#0F172A] text-sm font-bold"
          data-ocid="mobile_bar.consult_button"
        >
          Consult
        </a>
      </div>
    </div>
  );
}

// ─── WhatsApp floating bubble ─────────────────────────────────────────────────
function WhatsAppBubble() {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noreferrer"
      className="hidden sm:flex fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#25D366] shadow-[0_4px_20px_rgba(37,211,102,0.35)] items-center justify-center hover:scale-110 transition-transform duration-200"
      aria-label="WhatsApp"
      data-ocid="floating.whatsapp_button"
    >
      <MessageCircle className="w-5 h-5 text-white" />
    </a>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = useCallback((p: Property) => {
    setSelectedProperty(p);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-[#0F172A]">
      <Header />
      <main>
        <HeroSection />
        <PropertiesSection onOpen={openModal} />
        <ServicesSection />
        <AboutSection />
        <ConsultationSection />
      </main>
      <Footer />
      <MobileStickyBar />
      <WhatsAppBubble />
      <PropertyModal
        property={selectedProperty}
        open={modalOpen}
        onClose={closeModal}
      />
    </div>
  );
}
