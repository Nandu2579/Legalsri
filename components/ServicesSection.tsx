"use client";

import { useEffect, useRef } from "react";
import { Building2, FileText, Scale, Briefcase, PenLine, Receipt } from "lucide-react";

const services = [
  {
    icon: Building2, iconBg: "#eef2ff", iconColor: "#3b4dc8",
    title: "Company Registration",
    desc: "Incorporation of Private Limited Company & LLP. Digital Signature Certificate (DSC), Class-II, Class-III for E-tendering. Complete documentation and MCA filing support.",
  },
  {
    icon: Receipt, iconBg: "#fefce8", iconColor: "#ca8a04",
    title: "GST Services",
    desc: "Tax Preparation and Filing: Preparing and submitting Income Tax, VAT, and GST returns to relevant authorities. Compliance & Advisory ensuring adherence to deadlines with tax-efficient decisions.",
  },
  {
    icon: null, tmText: "TM", iconBg: "#f5f0ff", iconColor: "#7c3aed",
    title: "Trademark & IP",
    desc: "Comprehensive trademark search and registration filing across all 45 classes. Objection handling, renewal services, and complete intellectual property protection for your brand.",
  },
  {
    icon: Scale, iconBg: "#f0fdf4", iconColor: "#16a34a",
    title: "ROC Compliance",
    desc: "Timely Annual ROC Filings, Director KYC, and statutory compliance. Representation — acting on behalf of companies during Audits, Investigations, or with Tax Authorities.",
  },
  {
    icon: Briefcase, iconBg: "#fff7ed", iconColor: "#ea580c",
    title: "Startup Advisory",
    desc: "Record Keeping: Maintaining necessary financial documents and records for tax purposes. Strategic counselling on ESOP structures, founder agreements, and investor term sheets.",
  },
  {
    icon: PenLine, iconBg: "#fdf2f8", iconColor: "#be185d",
    title: "Legal Drafting",
    desc: "Professional drafting of contracts, NDAs, service agreements, MoUs, and all business documents. Ensuring legal compliance and protecting your business interests at every step.",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale") || [];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-16 sm:py-24" style={{ backgroundColor: "#f8f9fb" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 reveal">
          <span className="section-label">OUR EXPERTISE</span>
          <h2 className="text-3xl sm:text-4xl xl:text-5xl font-bold mb-4" style={{ fontFamily: "Playfair Display, serif", color: "#0f1a35" }}>
            Comprehensive Legal Solutions
          </h2>
          <p className="text-sm sm:text-base max-w-xl mx-auto" style={{ color: "#6b7280" }}>
            We simplify complex legal processes so you can focus on building your business empire.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="reveal reveal-scale bg-white rounded-2xl p-6 sm:p-7 card-lift group"
                style={{ border: "1px solid #e5e7eb", transitionDelay: `${i * 0.08}s` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: svc.iconBg }}
                >
                  {svc.tmText
                    ? <span className="text-sm font-black" style={{ color: svc.iconColor }}>TM</span>
                    : Icon && <Icon size={22} style={{ color: svc.iconColor }} />
                  }
                </div>
                <h3 className="text-lg font-bold mb-2.5" style={{ color: "#0f1a35" }}>{svc.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{svc.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
