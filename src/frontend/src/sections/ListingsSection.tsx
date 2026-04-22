import { PropertyModal } from "@/components/PropertyModal";
import { type Property, properties } from "@/data/properties";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Eye, IndianRupee, MapPin, Maximize2 } from "lucide-react";
import { useCallback, useState } from "react";

type FilterType = "All" | "Industrial" | "Commercial" | "Residential";
const FILTERS: FilterType[] = [
  "All",
  "Industrial",
  "Commercial",
  "Residential",
];

const TYPE_BADGE: Record<string, string> = {
  Industrial: "bg-[#C9A14A] text-[#0F172A]",
  Commercial: "bg-[#C9A14A] text-[#0F172A]",
  Residential: "bg-white/90 text-[#0F172A]",
};

const STATUS_BADGE: Record<string, string> = {
  Available: "bg-emerald-900/60 text-emerald-300 border border-emerald-600/30",
  "Under Negotiation":
    "bg-amber-900/60 text-amber-300 border border-amber-600/30",
};

function formatPrice(price: number, unit: string) {
  return `₹${price} ${unit}`;
}

/* ─── Single Card ─────────────────────────────────────────────────────────── */
interface CardProps {
  property: Property;
  index: number;
  onOpen: (p: Property) => void;
}

function PropertyCard({ property, index, onOpen }: CardProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLButtonElement>({
    threshold: 0.1,
  });
  const [imgLoaded, setImgLoaded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const delay = `${index * 80}ms`;

  return (
    <button
      ref={ref}
      type="button"
      data-ocid={`listings.item.${index + 1}`}
      className="group relative flex flex-col rounded-xl overflow-hidden cursor-pointer text-left w-full
        bg-[#0F172A] border border-[#C9A14A]/10
        transition-all duration-500 ease-out
        hover:border-[#C9A14A]/50 hover:shadow-[0_16px_60px_rgba(201,161,74,0.2)]
        hover:-translate-y-2"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.55s ease ${delay}, transform 0.55s ease ${delay}, box-shadow 0.4s ease, border-color 0.4s ease`,
        perspective: "1000px",
      }}
      onClick={() => onOpen(property)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View details for ${property.title}`}
    >
      {/* Gold top sweep bar — animates in on hover */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#C9A14A] via-[#d4aa54] to-[#C9A14A]/40 z-20"
        style={{
          width: hovered ? "100%" : "0%",
          transition: "width 0.5s cubic-bezier(0.22,1,0.36,1)",
        }}
        aria-hidden="true"
      />

      {/* ── Image container ── */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-[#1a2540] animate-pulse" />
        )}
        <img
          src={property.imageUrl}
          alt={property.title}
          className={`w-full h-full object-cover transition-all duration-800 ease-out
            ${imgLoaded ? "opacity-100" : "opacity-0"}
            ${hovered ? "scale-110" : "scale-100"}`}
          style={{
            transition:
              "transform 0.8s cubic-bezier(0.22,1,0.36,1), opacity 0.5s ease",
          }}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />

        {/* Permanent gradient for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/20 to-transparent" />

        {/* Hover overlay — deeper cinematic dark + gold gradient at bottom */}
        <div
          className="absolute inset-0 transition-all duration-400 ease-out"
          style={{
            background: hovered
              ? "linear-gradient(to bottom, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.3) 40%, rgba(201,161,74,0.12) 80%, rgba(201,161,74,0.25) 100%)"
              : "transparent",
            opacity: hovered ? 1 : 0,
          }}
          aria-hidden="true"
        />

        {/* View button on hover */}
        <div
          className={`absolute inset-0 flex items-center justify-center
            backdrop-blur-[1px]
            transition-all duration-350 ease-out
            ${hovered ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        >
          <button
            type="button"
            className="flex items-center gap-2.5 px-6 py-3 rounded-full
              bg-[#C9A14A] text-[#0F172A] font-semibold text-sm tracking-wide
              shadow-[0_8px_32px_rgba(201,161,74,0.4)] hover:bg-[#d4aa54] active:scale-95 transition-all duration-200"
            data-ocid={`listings.view_button.${index + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              onOpen(property);
            }}
          >
            <Eye className="w-4 h-4" />
            View Details
          </button>
        </div>

        {/* Type badge — top left */}
        <div className="absolute top-3 left-3">
          <span
            className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full
            ${TYPE_BADGE[property.type]}`}
          >
            {property.type}
          </span>
        </div>

        {/* Status badge — top right */}
        <div className="absolute top-3 right-3">
          <span
            className={`px-2.5 py-1 text-[10px] font-medium rounded-full
            ${STATUS_BADGE[property.status]}`}
          >
            {property.status}
          </span>
        </div>
      </div>

      {/* ── Card body ── */}
      <div className="relative flex flex-col flex-1 p-4 sm:p-5 gap-3">
        {/* Price — Playfair Display, bold, gold */}
        <div className="flex items-baseline gap-1">
          <IndianRupee className="w-3.5 h-3.5 text-[#C9A14A] flex-shrink-0" />
          <span
            className="font-display font-bold text-xl sm:text-2xl text-[#C9A14A] leading-none"
            style={{
              textShadow: hovered ? "0 0 16px rgba(201,161,74,0.3)" : "none",
              transition: "text-shadow 0.3s ease",
            }}
          >
            {formatPrice(property.price, property.priceUnit)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-sm sm:text-base font-display font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#C9A14A]/90 transition-colors duration-300">
          {property.title}
        </h3>

        {/* Location + Area */}
        <div className="flex items-center justify-between gap-2 text-xs text-white/50 mt-auto pt-1">
          <div className="flex items-center gap-1 min-w-0">
            <MapPin className="w-3 h-3 text-[#C9A14A]/70 flex-shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Maximize2 className="w-3 h-3 text-white/30" />
            <span>
              {property.area.toLocaleString()} {property.areaUnit}
            </span>
          </div>
        </div>

        {/* Gold bottom accent — animates on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A14A] to-transparent"
          style={{
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
          aria-hidden="true"
        />
      </div>
    </button>
  );
}

/* ─── Section Header ─────────────────────────────────────────────────────── */
function SectionHeader() {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`text-center mb-10 sm:mb-14 transition-all duration-700
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <p className="text-[11px] uppercase tracking-[0.3em] text-[#C9A14A] font-body mb-4">
        Curated Portfolio
      </p>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#0F172A] leading-tight mb-4">
        Featured <span className="italic text-[#C9A14A]">Properties</span>
      </h2>
      {/* Gold divider */}
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A14A]" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A14A]" />
        <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A14A]" />
      </div>
      <p className="text-sm sm:text-base text-[#334155] font-body max-w-xl mx-auto leading-relaxed">
        Handpicked listings across Vadodara's most sought-after zones
      </p>
    </div>
  );
}

/* ─── Filter Tabs ─────────────────────────────────────────────────────────── */
interface FilterTabsProps {
  active: FilterType;
  onChange: (f: FilterType) => void;
}

function FilterTabs({ active, onChange }: FilterTabsProps) {
  return (
    <div
      className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 sm:mb-12"
      data-ocid="listings.filter.tab"
    >
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => onChange(f)}
          data-ocid={`listings.filter.${f.toLowerCase()}`}
          className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide
            border transition-all duration-250 ease-out
            ${
              active === f
                ? "bg-[#C9A14A] text-[#0F172A] border-[#C9A14A] shadow-[0_4px_16px_rgba(201,161,74,0.35)]"
                : "bg-transparent text-[#0F172A] border-[#C9A14A] hover:bg-[#C9A14A]/10"
            }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
}

/* ─── Empty State ─────────────────────────────────────────────────────────── */
function EmptyState({ type }: { type: FilterType }) {
  return (
    <div
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
      data-ocid="listings.empty_state"
    >
      <div className="w-14 h-14 rounded-full bg-[#0F172A]/8 border border-[#C9A14A]/20 flex items-center justify-center mb-4">
        <MapPin className="w-6 h-6 text-[#C9A14A]/50" />
      </div>
      <p className="text-[#334155] font-body text-sm">
        No <span className="text-[#C9A14A] font-semibold">{type}</span> listings
        at the moment.
      </p>
      <p className="text-[#334155]/60 font-body text-xs mt-1">
        Contact us — new deals arrive weekly.
      </p>
    </div>
  );
}

/* ─── Main Section ───────────────────────────────────────────────────────── */
export function ListingsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(
    null,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFilterChange = useCallback(
    (f: FilterType) => setActiveFilter(f),
    [],
  );

  const handleOpen = useCallback((p: Property) => {
    setSelectedProperty(p);
    setIsModalOpen(true);
  }, []);

  const handleClose = useCallback(() => setIsModalOpen(false), []);

  const filtered =
    activeFilter === "All"
      ? properties
      : properties.filter((p) => p.type === activeFilter);

  return (
    <section
      id="properties"
      className="relative py-20 sm:py-28 bg-[#F5F5F3] overflow-hidden"
      data-ocid="listings.section"
    >
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #0F172A 0px, #0F172A 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #0F172A 0px, #0F172A 1px, transparent 1px, transparent 40px)",
        }}
      />

      {/* Top gold rule */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A14A]/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader />
        <FilterTabs active={activeFilter} onChange={handleFilterChange} />

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.length === 0 ? (
            <EmptyState type={activeFilter} />
          ) : (
            filtered.map((p, i) => (
              <PropertyCard
                key={p.id}
                property={p}
                index={i}
                onOpen={handleOpen}
              />
            ))
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 sm:mt-16 text-center">
          <button
            type="button"
            data-ocid="listings.consult_button"
            onClick={() =>
              document
                .getElementById("consultation")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full
              border border-[#C9A14A] text-[#0F172A] text-sm font-semibold tracking-wide
              hover:bg-[#C9A14A] hover:shadow-[0_4px_24px_rgba(201,161,74,0.3)]
              transition-all duration-300 ease-out"
          >
            Can't find what you're looking for?&nbsp;
            <span className="text-[#C9A14A]">Book a Consultation →</span>
          </button>
        </div>
      </div>

      {/* Bottom gold rule */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A14A]/30 to-transparent" />

      {/* Modal */}
      <PropertyModal
        property={selectedProperty}
        open={isModalOpen}
        onClose={handleClose}
      />
    </section>
  );
}
