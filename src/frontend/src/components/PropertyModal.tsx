import type { Property } from "@/data/properties";
import * as Dialog from "@radix-ui/react-dialog";
import {
  CheckCircle2,
  IndianRupee,
  MapPin,
  Maximize2,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { useCallback, useState } from "react";

interface PropertyModalProps {
  property: Property | null;
  open: boolean;
  onClose: () => void;
}

const TYPE_COLORS: Record<string, string> = {
  Industrial: "bg-orange-900/40 text-orange-300 border-orange-700/50",
  Commercial: "bg-blue-900/40 text-blue-300 border-blue-700/50",
  Residential: "bg-emerald-900/40 text-emerald-300 border-emerald-700/50",
};

const STATUS_COLORS: Record<string, string> = {
  Available: "bg-emerald-900/30 text-emerald-400 border-emerald-700/40",
  "Under Negotiation": "bg-amber-900/30 text-amber-400 border-amber-700/40",
};

export function PropertyModal({ property, open, onClose }: PropertyModalProps) {
  const [imgLoaded, setImgLoaded] = useState(false);

  const handleWhatsApp = useCallback(() => {
    if (!property) return;
    const msg = encodeURIComponent(
      `Hi, I'm interested in the property: ${property.title} (${property.location}) listed at ₹${property.price} ${property.priceUnit}. Please share more details.`,
    );
    window.open(`https://wa.me/919876543210?text=${msg}`, "_blank");
  }, [property]);

  const handleCall = useCallback(() => {
    window.location.href = "tel:+919876543210";
  }, []);

  if (!property) return null;

  const formattedPrice =
    property.priceUnit === "Cr"
      ? `${property.price} Cr`
      : `${property.price} L`;

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-fade-in"
          data-ocid="property.modal"
        />
        <Dialog.Content
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 focus:outline-none"
          aria-describedby="property-modal-desc"
        >
          <div
            className="relative w-full sm:max-w-3xl max-h-[95dvh] sm:max-h-[90vh] overflow-hidden rounded-t-2xl sm:rounded-2xl
              bg-[#0F172A] border border-[#C9A14A]/20 shadow-[0_20px_80px_rgba(0,0,0,0.8)]
              data-[state=open]:animate-scale-up flex flex-col"
            data-state={open ? "open" : "closed"}
          >
            {/* Gold top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A14A] to-transparent" />

            {/* Hero image */}
            <div className="relative h-48 sm:h-72 flex-shrink-0 overflow-hidden">
              {!imgLoaded && (
                <div className="absolute inset-0 bg-[#1a2540] animate-pulse" />
              )}
              <img
                src={property.imageUrl}
                alt={property.title}
                className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
                onLoad={() => setImgLoaded(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/30 to-transparent" />

              {/* Badges on image */}
              <div className="absolute top-3 left-3 flex gap-2 flex-wrap">
                <span className="px-2.5 py-1 text-xs font-semibold bg-[#C9A14A] text-[#0F172A] rounded-full">
                  {property.badge}
                </span>
                <span
                  className={`px-2.5 py-1 text-xs font-medium border rounded-full ${STATUS_COLORS[property.status]}`}
                >
                  {property.status}
                </span>
              </div>

              {/* Close */}
              <Dialog.Close
                className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/80 transition-colors"
                aria-label="Close modal"
                data-ocid="property.close_button"
              >
                <X className="w-4 h-4" />
              </Dialog.Close>

              {/* Price on image */}
              <div className="absolute bottom-4 left-4">
                <div className="flex items-baseline gap-1">
                  <IndianRupee className="w-4 h-4 text-[#C9A14A]" />
                  <span className="text-2xl sm:text-3xl font-display font-semibold text-white">
                    {formattedPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="p-5 sm:p-8 space-y-6">
                {/* Header */}
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <Dialog.Title className="text-xl sm:text-2xl font-display font-semibold text-white leading-tight">
                      {property.title}
                    </Dialog.Title>
                    <span
                      className={`flex-shrink-0 px-2.5 py-1 text-xs font-medium border rounded-full mt-1 ${TYPE_COLORS[property.type]}`}
                    >
                      {property.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[#C9A14A]/80 text-sm">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{property.location}</span>
                  </div>
                </div>

                {/* Specs grid */}
                <div className="grid grid-cols-2 gap-3">
                  {[
                    {
                      label: "Price",
                      value: `₹${formattedPrice}`,
                      icon: IndianRupee,
                    },
                    {
                      label: "Area",
                      value: `${property.area.toLocaleString()} ${property.areaUnit}`,
                      icon: Maximize2,
                    },
                    {
                      label: "Location",
                      value: property.location,
                      icon: MapPin,
                    },
                    { label: "Type", value: property.type, icon: null },
                  ].map(({ label, value }) => (
                    <div
                      key={label}
                      className="p-3 sm:p-4 rounded-xl bg-[#1a2540] border border-[#C9A14A]/10"
                    >
                      <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-body">
                        {label}
                      </p>
                      <p className="text-sm font-semibold text-[#C9A14A] leading-tight">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Gold divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-[#C9A14A]/30 to-transparent" />

                {/* Description */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3 font-body">
                    About This Property
                  </h3>
                  <Dialog.Description
                    id="property-modal-desc"
                    className="text-white/70 text-sm leading-relaxed font-body"
                  >
                    {property.description}
                  </Dialog.Description>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3 font-body">
                    Key Features
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {property.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-sm text-white/70"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#C9A14A] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* CTA row */}
            <div className="flex-shrink-0 p-4 sm:p-6 border-t border-[#C9A14A]/10 bg-[#0F172A]">
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleCall}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl
                    bg-[#C9A14A] text-[#0F172A] font-semibold text-sm hover:bg-[#d4aa54] 
                    transition-all duration-200 active:scale-95"
                  data-ocid="property.call_button"
                >
                  <Phone className="w-4 h-4" />
                  Call Now: +91 98765 43210
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl
                    bg-[#1a2540] border border-[#25D366]/30 text-[#25D366] font-semibold text-sm
                    hover:bg-[#25D366]/10 hover:border-[#25D366]/60 transition-all duration-200 active:scale-95"
                  data-ocid="property.whatsapp_button"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </button>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
