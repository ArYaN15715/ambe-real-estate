import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { CheckCircle2, ChevronRight, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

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
      className={`transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const trustPoints = [
  "18+ Years in Vadodara Market",
  "Confidential & Personalized Service",
  "End-to-End Deal Support",
];

type FormState = {
  name: string;
  phone: string;
  type: string;
  message: string;
};

export function ConsultationSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", phone: "", type: "", message: "" });
  };

  const inputClass =
    "w-full px-4 py-3.5 rounded-xl bg-white/5 border border-[#C9A14A]/15 text-white placeholder-white/20 font-body text-sm focus:outline-none focus:border-[#C9A14A]/60 focus:shadow-[0_0_0_3px_rgba(201,161,74,0.1)] transition-all duration-200 backdrop-blur-sm";

  return (
    <section
      id="consultation"
      className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden"
    >
      {/* ── Full-bleed background image ── */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80&auto=format&fit=crop')",
          filter: "brightness(0.18) saturate(0.6)",
        }}
        aria-hidden="true"
      />

      {/* Multi-layer overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(15,23,42,0.92) 0%, rgba(15,23,42,0.78) 50%, rgba(15,23,42,0.92) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Gold tint wash */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(201,161,74,0.025)" }}
        aria-hidden="true"
      />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#C9A14A]/6 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#C9A14A]/4 blur-[120px]" />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(#C9A14A 1px, transparent 1px), linear-gradient(90deg, #C9A14A 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ── Left: Copy + trust points ─────────────────────────────── */}
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="font-body text-xs uppercase tracking-[0.2em] text-[#C9A14A] mb-4">
                Start the Conversation
              </p>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
                Ready to Make
                <br />
                <span className="italic text-[#C9A14A]">Your Move?</span>
              </h2>

              {/* Gold accent divider */}
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-12 bg-[#C9A14A]" />
                <div className="h-px flex-1 bg-[#C9A14A]/10" />
              </div>

              <p className="font-body text-white/55 text-sm sm:text-base leading-relaxed mb-10 max-w-md">
                Our experts at Jay Ambe Real Estate will guide you through every
                step — from site visits to deal closure. Serious buyers deserve
                serious advisory.
              </p>

              {/* Trust points */}
              <ul className="space-y-4 mb-10">
                {trustPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#C9A14A] flex-shrink-0" />
                    <span className="font-body text-sm text-white/75">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Quick contact strip */}
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919876543210"
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#C9A14A]/20 text-[#C9A14A] text-sm font-semibold hover:bg-[#C9A14A]/8 hover:border-[#C9A14A]/40 transition-all duration-200 backdrop-blur-sm"
                  data-ocid="consultation.call_link"
                >
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-[#25D366]/25 text-[#25D366] text-sm font-semibold hover:bg-[#25D366]/5 hover:border-[#25D366]/40 transition-all duration-200 backdrop-blur-sm"
                  data-ocid="consultation.whatsapp_link"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us
                </a>
              </div>
            </div>
          </Reveal>

          {/* ── Right: Glassmorphism form card ───────────────────────── */}
          <Reveal delay={150}>
            <div
              className="relative rounded-2xl overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.6)]"
              style={{
                background: "rgba(15,23,42,0.65)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(201,161,74,0.2)",
              }}
            >
              {/* Gold top bar */}
              <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C9A14A] to-transparent" />

              {/* Subtle inner glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,161,74,0.06) 0%, transparent 60%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 p-6 sm:p-8">
                <h3 className="font-display text-xl font-semibold text-[#C9A14A] mb-6">
                  Book a Consultation
                </h3>

                {submitted ? (
                  <div
                    className="flex flex-col items-center justify-center py-12 text-center"
                    data-ocid="consultation.success_state"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#C9A14A]/10 border border-[#C9A14A]/30 flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-7 h-7 text-[#C9A14A]" />
                    </div>
                    <p className="font-display text-xl font-semibold text-white mb-2">
                      Request Received!
                    </p>
                    <p className="font-body text-sm text-white/55 leading-relaxed max-w-xs">
                      Thank you! We'll call you within 24 hours to understand
                      your requirements better.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-[#C9A14A] text-sm font-body hover:underline"
                      data-ocid="consultation.reset_button"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    data-ocid="consultation.form"
                  >
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block font-body text-[11px] uppercase tracking-[0.15em] text-white/40 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        placeholder="Rajesh Patel"
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        className={inputClass}
                        data-ocid="consultation.name_input"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="consult-phone"
                        className="block font-body text-[11px] uppercase tracking-[0.15em] text-white/40 mb-2"
                      >
                        Phone Number
                      </label>
                      <input
                        id="consult-phone"
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        className={inputClass}
                        data-ocid="consultation.phone_input"
                      />
                    </div>

                    {/* Requirement type */}
                    <div>
                      <label
                        htmlFor="consult-type"
                        className="block font-body text-[11px] uppercase tracking-[0.15em] text-white/40 mb-2"
                      >
                        Property Requirement
                      </label>
                      <div className="relative">
                        <select
                          id="consult-type"
                          required
                          value={form.type}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, type: e.target.value }))
                          }
                          className={`${inputClass} appearance-none pr-10`}
                          data-ocid="consultation.type_select"
                          style={{ backgroundColor: "rgba(255,255,255,0.05)" }}
                        >
                          <option
                            value=""
                            disabled
                            style={{ background: "#0F172A" }}
                          >
                            Select requirement...
                          </option>
                          <option
                            value="Industrial"
                            style={{ background: "#0F172A" }}
                          >
                            Industrial Property
                          </option>
                          <option
                            value="Commercial"
                            style={{ background: "#0F172A" }}
                          >
                            Commercial Space
                          </option>
                          <option
                            value="Residential"
                            style={{ background: "#0F172A" }}
                          >
                            Residential Property
                          </option>
                          <option
                            value="Investment"
                            style={{ background: "#0F172A" }}
                          >
                            Investment Consulting
                          </option>
                        </select>
                        <ChevronRight className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 rotate-90 pointer-events-none" />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="consult-message"
                        className="block font-body text-[11px] uppercase tracking-[0.15em] text-white/40 mb-2"
                      >
                        Requirement Details{" "}
                        <span className="text-white/20 normal-case tracking-normal">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        id="consult-message"
                        rows={3}
                        placeholder="E.g. Looking for 5,000 sq ft warehouse near Savli GIDC for light manufacturing…"
                        value={form.message}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, message: e.target.value }))
                        }
                        className={`${inputClass} resize-none`}
                        data-ocid="consultation.message_textarea"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-[#C9A14A] text-[#0F172A] font-display font-semibold text-base
                        hover:bg-[#d4aa54] active:scale-[0.98] transition-all duration-200
                        hover:shadow-[0_0_40px_rgba(201,161,74,0.4)] tracking-wide"
                      data-ocid="consultation.submit_button"
                    >
                      Schedule Consultation →
                    </button>

                    <p className="text-center font-body text-[11px] text-white/25">
                      We'll reach out within 24 hours. No spam, ever.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
