"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";

const testimonials = [
  { quote: "Legalsri made our company incorporation incredibly smooth. Their team guided us through every step and handled all the paperwork with zero hassle. Strongly recommend for any startup.", name: "Rajesh Kumar", role: "Founder, TechSpace Pvt Ltd", initials: "RK", color: "#c9a84c" },
  { quote: "We rely on Legalsri for all our GST filings and ROC compliance. Their timely reminders and expert advice have saved us from penalties multiple times. Best legal partner we have had.", name: "Anita Desai", role: "Director, Creative Hub", initials: "AD", color: "#3b4dc8" },
  { quote: "Professional, knowledgeable, and always responsive. Getting our trademark registered was a breeze with their assistance. The team knows exactly what they are doing.", name: "Vikram Singh", role: "CEO, GreenVentures", initials: "VS", color: "#16a34a" },
  { quote: "From DSC to Private Limited registration — Legalsri handled everything in record time. The digital process is seamless and their support team is available whenever I need help.", name: "Meera Patel", role: "Co-founder, FinTech Startup", initials: "MP", color: "#7c3aed" },
];

const faqs = [
  { q: "What documents are required for Private Limited Registration?", a: "You need PAN Card, Aadhaar Card, and passport-size photographs for all directors, plus utility bill or rent agreement for the registered office address." },
  { q: "How long does it take to register a company?", a: "Private Limited registration typically takes 7-10 working days from submission of all documents. Timeline may vary based on government processing speed." },
  { q: "Do I need to be physically present for the registration?", a: "No! Our entire process is 100% digital. You can complete the registration from anywhere in India without visiting any government office." },
  { q: "What is the validity of a Trademark?", a: "A registered trademark is valid for 10 years from the date of application. It can be renewed indefinitely for successive periods of 10 years." },
  { q: "What is a Digital Signature Certificate (DSC)?", a: "A DSC is an electronic equivalent of a physical signature. Class-II DSC is used for general MCA filings while Class-III is required for e-tendering and higher-value transactions." },
];

export default function TestimonialsAndFaq() {
  const [current, setCurrent] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll-reveal
  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale") || [];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.1 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Auto-advance
  useEffect(() => {
    const timer = setInterval(() => goNext(), 5000);
    return () => clearInterval(timer);
  }, [current]);

  function goNext() {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((c) => (c + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 400);
  }
  function goPrev() {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 400);
  }

  const t = testimonials[current];

  return (
    <div ref={sectionRef}>
      {/* ── TESTIMONIALS ─────────────────────────────────────────── */}
      <section id="testimonials" className="py-16 sm:py-24" style={{ backgroundColor: "#0f1a35" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 reveal">
            <span className="section-label">TESTIMONIALS</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white" style={{ fontFamily: "Playfair Display, serif" }}>
              What Our Clients Say
            </h2>
          </div>

          {/* Carousel */}
          <div className="max-w-3xl mx-auto reveal-scale">
            <div
              className="rounded-2xl p-7 sm:p-10 relative"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.09)",
                backdropFilter: "blur(12px)",
              }}
            >
              {/* Big quote mark */}
              <span className="block text-6xl sm:text-7xl mb-4 leading-none" style={{ color: "#c9a84c", opacity: 0.6, fontFamily: "Georgia, serif" }}>&ldquo;</span>

              {/* Quote text */}
              <p
                className="text-base sm:text-lg leading-relaxed text-white mb-8"
                style={{
                  fontStyle: "italic",
                  opacity: isAnimating ? 0 : 1,
                  transform: isAnimating ? "translateY(8px)" : "translateY(0)",
                  transition: "opacity 0.35s ease, transform 0.35s ease",
                }}
              >
                {t.quote}
              </p>

              {/* Author */}
              <div
                className="flex items-center gap-4"
                style={{
                  opacity: isAnimating ? 0 : 1,
                  transition: "opacity 0.35s ease 0.05s",
                }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ backgroundColor: t.color, boxShadow: `0 0 0 3px ${t.color}44` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs" style={{ color: "#c9a84c" }}>{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => <span key={i} style={{ color: "#c9a84c" }}>★</span>)}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-6">
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === current ? "24px" : "8px",
                      height: "8px",
                      backgroundColor: i === current ? "#c9a84c" : "rgba(255,255,255,0.2)",
                    }}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex gap-3">
                <button
                  onClick={goPrev}
                  className="w-10 h-10 rounded-full flex items-center justify-center border hover:border-yellow-400 hover:text-yellow-400 transition-colors"
                  style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)" }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={goNext}
                  className="w-10 h-10 rounded-full flex items-center justify-center border hover:border-yellow-400 hover:text-yellow-400 transition-colors"
                  style={{ borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.6)" }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section id="faq" className="py-16 sm:py-24" style={{ backgroundColor: "#f8f9fb" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">

            {/* Left */}
            <div className="lg:col-span-2 reveal-left">
              <span className="section-label">FAQ</span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif", color: "#0f1a35" }}>
                Frequently Asked<br />Questions
              </h2>
              <p className="text-sm mb-6" style={{ color: "#6b7280" }}>
                Can&apos;t find the answer? Reach out to our support team anytime.
              </p>
              <button
                onClick={() => document.getElementById("consultation")?.scrollIntoView({ behavior: "smooth" })}
                className="font-semibold text-sm border-b-2 pb-0.5"
                style={{ color: "#0f1a35", borderColor: "#0f1a35" }}
              >
                Contact Support →
              </button>
            </div>

            {/* Right */}
            <div className="lg:col-span-3 reveal-right">
              {faqs.map((faq, i) => (
                <div key={i} className="faq-row">
                  <button
                    className="w-full flex items-center justify-between text-left gap-4"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="font-medium text-sm sm:text-base" style={{ color: "#0f1a35" }}>{faq.q}</span>
                    <span className="shrink-0" style={{ color: "#c9a84c" }}>
                      {openFaq === i ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                  {openFaq === i && (
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: "#6b7280" }}>{faq.a}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
