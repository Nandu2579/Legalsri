"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Clock, Home, Calendar, X, ChevronRight } from "lucide-react";

const fullContent: Record<number, string[]> = {
  1: [
    "Filing your Income Tax Return (ITR) is not just a statutory requirement — it is a financial responsibility that protects you from penalties and strengthens your financial credibility. Whether you are applying for a loan, visa, government tender, or simply claiming a refund, a properly filed ITR is essential.",
    "Every year, thousands of taxpayers miss deadlines or make costly mistakes due to incorrect form selection, incomplete disclosures, or lack of knowledge.",
    "Who Must File ITR: Your total income exceeds ₹2.5 lakh (Old Regime) or ₹3 lakh (New Regime). Self-employed professionals, freelancers, and business owners. NRIs earning income in India. Anyone wanting to claim a TDS refund. Companies and LLPs must file regardless of profit or loss.",
    "Documents Required: Form 16 (salaried), Form 26AS, AIS (Annual Information Statement), bank statements, investment proofs (80C, 80D), home loan interest certificate, rent receipts, and business financial statements.",
    "Step 1 — Choose the Correct ITR Form: ITR-1 (Sahaj) for salaried individuals, ITR-2 for capital gains/multiple income, ITR-3 for business/professional income, ITR-4 (Sugam) for presumptive taxation, ITR-5 for LLPs, ITR-6 for companies.",
    "Step 2 — Log in at incometax.gov.in using PAN as user ID. Step 3 — Select File Income Tax Return, choose AY 2025–26, online mode. Step 4 — Enter income details and claim deductions under 80C, 80D, 80E, HRA, and Section 24.",
    "Step 5 — Verify the auto-calculated tax liability and pay any balance. Step 6 — Submit and verify within 30 days via Aadhaar OTP, net banking, or DSC.",
    "Key Deadlines: July 31, 2025 for individuals; October 31, 2025 for audit cases; December 31, 2025 for belated returns. Late filing attracts penalty up to ₹5,000 under Section 234F.",
    "Common Mistakes: Wrong ITR form, not reconciling Form 26AS, missing freelance/interest income, not verifying after filing. At LegalSri, our tax experts ensure 100% accurate filing with maximum deduction optimization.",
  ],
  2: [
    "The introduction of Goods and Services Tax (GST) revolutionised India's indirect tax system by replacing VAT, Service Tax, Excise Duty, and Octroi with a single unified structure.",
    "Who Needs GST Registration: Businesses with annual turnover exceeding ₹20 lakhs (₹10 lakhs in special category states). Inter-state suppliers, e-commerce sellers, importers/exporters, and casual taxable persons are required to register regardless of turnover.",
    "Types of GST: CGST (Central), SGST (State), IGST (inter-state transactions), and UTGST (Union Territories).",
    "Benefits of Registration: Legal recognition as a supplier, ability to collect GST from customers, claim Input Tax Credit (ITC), expand business across India, and improved credibility.",
    "Documents for Proprietorship: PAN, Aadhaar, photograph, cancelled cheque, and business address proof. For Companies/LLPs: entity PAN, Certificate of Incorporation, MOA & AOA, KYC of directors, board resolution, and registered office proof.",
    "Registration Process: Visit gst.gov.in → New Registration → verify OTP → receive TRN → complete Part B → submit with DSC or Aadhaar e-verification → receive GSTIN within 3–7 working days.",
    "Post-Registration Compliance: GSTR-1 (outward supplies), GSTR-3B (monthly summary), GSTR-9 (annual return). Late filing penalty is ₹50/day plus 18% interest on unpaid tax.",
  ],
  3: [
    "A Private Limited Company is one of the most preferred business structures in India due to its credibility, limited liability protection, and scalability. Registered under the Companies Act, 2013 with minimum 2 and maximum 200 shareholders.",
    "Key Benefits: Limited liability, separate legal entity, easy fundraising through equity shares/VC/angel investors, perpetual succession, and better credibility with banks and clients.",
    "Minimum Requirements: 2 directors, 2 shareholders, at least one resident Indian director, unique company name, registered office address in India, and DSC for all directors.",
    "Step 1 — Obtain Class-3 DSC for all directors. Step 2 — Apply for DIN via SPICe+ form. Step 3 — Name reservation through MCA portal. Step 4 — File SPICe+ Part B covering incorporation, PAN/TAN, GST, EPFO, ESIC, and bank account opening.",
    "Step 5 — Draft and submit MOA (company objectives) and AOA (internal rules). Step 6 — Receive Certificate of Incorporation (COI), CIN, PAN, and TAN from ROC within 3–7 working days.",
    "Post-Incorporation Compliance: Open current bank account, deposit share capital, file INC-20A within 180 days, appoint statutory auditor within 30 days, issue share certificates within 60 days, and file annual ROC returns (AOC-4, MGT-7).",
    "Cost: Typically ₹6,000–₹20,000 depending on directors, authorised capital, and professional fees.",
  ],
  4: [
    "Choosing between LLP and Private Limited Company is one of the most important decisions when starting a business. Both offer limited liability, but differ significantly in compliance, taxation, ownership, and fundraising.",
    "LLP (Limited Liability Partnership): Governed by LLP Act 2008. Partners manage business directly, no shareholders. Commonly chosen by consultants, CA firms, and small service businesses.",
    "Private Limited Company: Governed by Companies Act 2013. Managed by directors, owned by shareholders. Preferred for startups and businesses planning investment.",
    "Compliance: LLP — lower burden, annual filings Form 8 & 11, audit only if turnover exceeds ₹40 lakh. Pvt Ltd — mandatory annual audit, ROC filings (AOC-4, MGT-7), board meetings.",
    "Taxation: LLP — flat 30% tax, no dividend distribution tax. Pvt Ltd — corporate tax 22%–25%, dividends taxable in shareholders' hands.",
    "Fundraising: LLP cannot issue equity shares. Pvt Ltd can issue shares, raise VC, offer ESOPs, and is preferred by investors.",
    "Choose LLP for: Professional services, lower compliance, no external funding planned. Choose Pvt Ltd for: Rapid scaling, funding required, ESOPs, stronger credibility, long-term expansion.",
  ],
  5: [
    "A Digital Signature Certificate (DSC) is the electronic equivalent of a physical signature — essential for businesses, professionals, and directors in India.",
    "Types of DSC: Class 1 (basic), Class 2 (merged with Class 3), Class 3 — highest security, mandatory for e-tendering, MCA filings, GST registration for companies, and ICEGATE customs. DGFT DSC for importers/exporters.",
    "Where DSC is Used: Income Tax (e-filing for companies/LLPs), MCA/ROC (incorporation, annual filings), GST portal (registration, amendments), Government e-tendering (GeM Portal, CPPP, state tenders), and Customs (ICEGATE, DGFT portal).",
    "Validity: 1 or 2 years. Stored in secure USB token. Renewable upon expiry.",
    "Process: Choose DSC type → submit KYC documents → complete online video verification → receive USB token → install and configure. Processing time: 1–2 working days.",
    "At LegalSri, we provide Class 3 DSC within 24–48 hours with complete installation support, renewal reminders, and guidance for MCA, GST, and e-tendering usage.",
  ],
  6: [
    "If your business turnover or professional receipts cross specified limits, a Tax Audit under Section 44AB becomes mandatory.",
    "Who Needs a Tax Audit: Businesses with turnover exceeding ₹1 crore (₹10 crore if cash receipts/payments ≤5%). Professionals with gross receipts exceeding ₹50 lakhs. Presumptive taxation cases where declared income is below the presumptive rate.",
    "Forms Required: Form 3CA (accounts audited under another law), Form 3CB (no other statutory audit), Form 3CD (40+ clause detailed statement covering depreciation, inventory, TDS compliance, GST reconciliation).",
    "Due Date: September 30 of the Assessment Year. Penalty under Section 271B: 0.5% of turnover, maximum ₹1,50,000.",
    "How to Prepare: Maintain updated books, reconcile GST returns with financial statements, track TDS deductions, keep invoices organised, avoid excessive cash transactions.",
  ],
  7: [
    "Receiving an Income Tax Notice can be stressful — even if you filed correctly. The department may issue notices due to data mismatches, high-value transactions, or random scrutiny selection.",
    "Types of Notices: Section 139(9) — Defective Return. Section 142(1) — Inquiry. Section 143(1) — Intimation. Section 143(2) — Scrutiny (return selected for detailed examination). Section 148 — Reassessment. Section 156 — Demand. Section 271 — Penalty.",
    "Scrutiny Under 143(2): The Assessing Officer verifies income declared, deductions, capital gains, and high-value transactions. Typically 30 days to respond. Proper documentation and professional drafting are critical.",
    "How to Respond: Read notice carefully (section, deadline, documents required) → gather supporting documents (bank statements, investment proofs, sale deeds) → draft legally-structured reply → submit through Income Tax Portal under e-Proceedings.",
    "Appeals Process: CIT Appeals (30 days) → ITAT (60 days) → High Court → Supreme Court.",
    "Prevention: Reconcile Form 26AS before filing, report all income, maintain clean books, ensure TDS compliance. Expert handling significantly improves outcomes.",
  ],
};

const featuredArticle = {
  id: 1,
  image: "/images/blog/article-1.png",
  category: "GST & Tax",
  catColor: "#ea580c",
  catBg: "#fff7ed",
  date: "December 15, 2024",
  readTime: "8 min read",
  author: "LegalSri Tax Team",
  authorRole: "Senior Tax Consultant",
  initials: "LT",
  authorColor: "#c9a84c",
  title: "How to File Income Tax Return (ITR) Online in India – Step-by-Step Guide for FY 2024–25",
  excerpt: "Filing your ITR is not just a statutory requirement — it protects you from penalties and strengthens your financial credibility. Whether applying for a loan, visa, or government tender, a properly filed ITR is essential. This comprehensive guide walks you through the complete online filing process for FY 2024–25.",
};

const regularArticles = [
  {
    id: 2,
    image: "/images/blog/article-2.png",
    category: "GST & Tax",
    catColor: "#ea580c",
    catBg: "#fff7ed",
    date: "Dec 12, 2024",
    readTime: "7 min",
    author: "LegalSri GST Team",
    initials: "LG",
    authorColor: "#3b4dc8",
    title: "GST Registration in India – Who Needs It, How to Apply & Compliance Requirements",
    excerpt: "GST registration may be mandatory depending on your turnover. Failure to register can result in heavy penalties. This guide covers eligibility, documents, and the full registration process.",
    tags: ["GST", "GSTIN", "Registration"],
  },
  {
    id: 3,
    image: "/images/blog/article-3.png",
    category: "Company Law",
    catColor: "#0f1a35",
    catBg: "#f1f5f9",
    date: "Dec 10, 2024",
    readTime: "9 min",
    author: "LegalSri Corp Team",
    initials: "LC",
    authorColor: "#16a34a",
    title: "How to Register a Private Limited Company in India – Complete Step-by-Step Process",
    excerpt: "Private Limited is the most preferred structure for startups. This guide covers DSC, DIN, SPICe+ filing, MOA/AOA drafting, and post-incorporation compliance.",
    tags: ["Pvt Ltd", "Incorporation", "MCA"],
  },
  {
    id: 4,
    image: "/images/blog/article-4.png",
    category: "Startup Guide",
    catColor: "#0ea5e9",
    catBg: "#f0f9ff",
    date: "Dec 8, 2024",
    readTime: "8 min",
    author: "LegalSri Advisory",
    initials: "LA",
    authorColor: "#7c3aed",
    title: "LLP vs Private Limited Company – Which Business Structure is Right for You?",
    excerpt: "Both offer limited liability but differ in compliance, taxation, and fundraising. A clear comparison to help you make the right decision for your business.",
    tags: ["LLP", "Pvt Ltd", "Structure"],
  },
  {
    id: 5,
    image: "/images/blog/article-5.png",
    category: "Company Law",
    catColor: "#0f1a35",
    catBg: "#f1f5f9",
    date: "Dec 6, 2024",
    readTime: "6 min",
    author: "LegalSri DSC Team",
    initials: "LD",
    authorColor: "#0ea5e9",
    title: "Digital Signature Certificate (DSC) – Types, Uses, Documents & How to Get One Fast",
    excerpt: "DSC is essential for MCA filings, GST, income tax, and e-tendering. Learn about Class 3 DSC, required documents, and how to get yours in 24–48 hours.",
    tags: ["DSC", "Digital Signature", "E-filing"],
  },
  {
    id: 6,
    image: "/images/blog/article-6.png",
    category: "GST & Tax",
    catColor: "#ea580c",
    catBg: "#fff7ed",
    date: "Dec 4, 2024",
    readTime: "7 min",
    author: "LegalSri Tax Team",
    initials: "LT",
    authorColor: "#dc2626",
    title: "Tax Audit Under Section 44AB – Who Needs It, Turnover Limits, Forms & Penalty",
    excerpt: "If your business turnover crosses specified limits, Tax Audit under Section 44AB is mandatory. Covers who needs it, applicable limits, Form 3CD, and compliance tips.",
    tags: ["Tax Audit", "Section 44AB", "Form 3CD"],
  },
  {
    id: 7,
    image: "/images/blog/article-7.png",
    category: "GST & Tax",
    catColor: "#ea580c",
    catBg: "#fff7ed",
    date: "Dec 2, 2024",
    readTime: "9 min",
    author: "LegalSri Legal Team",
    initials: "LL",
    authorColor: "#7c3aed",
    title: "Income Tax Notice – Types, How to Respond, Scrutiny Under 143(2) & Tax Representation",
    excerpt: "Receiving a tax notice doesn't mean you did something wrong. This guide covers all notice types, the correct response strategy, and how expert representation helps.",
    tags: ["Tax Notice", "Scrutiny", "Section 143"],
  },
];

const allCategories = ["All Articles", "Company Law", "GST & Tax", "Startup Guide"];
type AnyArticle = typeof regularArticles[0] | typeof featuredArticle;

// ─────────────────────────────────────────────────────────────────────────────
// MODAL — fixed: image compact, NO gap between image and content
// ─────────────────────────────────────────────────────────────────────────────
function ArticleModal({ article, onClose }: { article: AnyArticle | null; onClose: () => void }) {
  const router = useRouter();
  if (!article) return null;
  const content = fullContent[article.id] || [];
  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto"
      style={{ backgroundColor: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", padding: "16px" }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full overflow-hidden relative"
        style={{ maxWidth: "720px", boxShadow: "0 32px 80px rgba(0,0,0,0.4)", marginTop: "8px" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button — absolute top-right */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
          style={{ backgroundColor: "rgba(255,255,255,0.9)", boxShadow: "0 2px 8px rgba(0,0,0,0.15)" }}
        >
          <X size={16} style={{ color: "#374151" }} />
        </button>

        {/* Content — tight padding, no gap after image */}
        <div style={{ padding: "16px 20px 24px" }}>
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold"
              style={{ backgroundColor: article.catBg, color: article.catColor }}>
              {article.category}
            </span>
            <span className="text-xs flex items-center gap-1" style={{ color: "#9ca3af" }}>
              <Calendar size={10} /> {article.date}
            </span>
            <span className="text-xs flex items-center gap-1" style={{ color: "#9ca3af" }}>
              <Clock size={10} /> {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h2 className="font-bold leading-snug mb-3"
            style={{ fontFamily: "Playfair Display, serif", color: "#0f1a35", fontSize: "clamp(1rem, 3vw, 1.3rem)" }}>
            {article.title}
          </h2>

          {/* Author */}
          <div className="flex items-center gap-2.5 mb-5 pb-5 border-b" style={{ borderColor: "#f3f4f6" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: article.authorColor }}>
              {article.initials}
            </div>
            <div>
              <p className="text-sm font-semibold" style={{ color: "#0f1a35" }}>{article.author}</p>
              {"authorRole" in article && (
                <p className="text-xs" style={{ color: "#9ca3af" }}>{(article as typeof featuredArticle).authorRole}</p>
              )}
            </div>
          </div>

          {/* Body paragraphs */}
          <div className="space-y-3">
            {content.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed" style={{ color: "#374151" }}>{para}</p>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-6 pt-5 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
            style={{ borderColor: "#f3f4f6" }}>
            <p className="text-sm font-semibold" style={{ color: "#0f1a35" }}>Need help with this?</p>
            <button
              onClick={() => {
                onClose();
                router.push("/#consultation");
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm hover:opacity-90 transition-all"
              style={{ backgroundColor: "#c9a84c", color: "#0f1a35" }}
            >
              Book Free Consultation <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN BLOG PAGE
// ─────────────────────────────────────────────────────────────────────────────
export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [searchQuery, setSearchQuery]       = useState("");
  const [openArticle, setOpenArticle]       = useState<AnyArticle | null>(null);

  const filteredRegular = regularArticles.filter((a) => {
    const catMatch    = activeCategory === 0 || a.category === allCategories[activeCategory];
    const searchMatch = !searchQuery || a.title.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && searchMatch;
  });

  const featuredMatch =
    (activeCategory === 0 || featuredArticle.category === allCategories[activeCategory]) &&
    (!searchQuery || featuredArticle.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="pt-16 min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>

      {/* Hero */}
      <div
        className="py-12 sm:py-16 px-4 sm:px-6 text-center"
        style={{ background: "linear-gradient(135deg, #0b1429 0%, #0f1a35 50%, #162040 100%)" }}
      >
        <div className="max-w-3xl mx-auto anim-up">
          <div className="flex items-center justify-center gap-2 text-sm mb-5" style={{ color: "#94a3b8" }}>
            <Link href="/" className="flex items-center gap-1 hover:text-white transition-colors">
              <Home size={13} /> Home
            </Link>
            <ChevronRight size={12} />
            <span className="text-white font-medium">Blog</span>
          </div>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-4"
            style={{ backgroundColor: "rgba(201,168,76,0.15)", color: "#c9a84c", border: "1px solid rgba(201,168,76,0.2)" }}>
            📚 INSIGHTS &amp; UPDATES
          </span>
          <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: "Playfair Display, serif" }}>
            Legal Knowledge <span style={{ color: "#c9a84c" }}>Hub</span>
          </h1>
          <p className="text-sm sm:text-base" style={{ color: "#94a3b8" }}>
            Expert guides on tax filing, company registration, GST, and business compliance — written by our legal team.
          </p>
        </div>
      </div>

      {/* Sticky filter bar */}
      <div className="bg-white border-b sticky z-30 py-3 sm:py-4" style={{ top: "64px", borderColor: "#e5e7eb" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            {allCategories.map((cat, i) => (
              <button key={cat} onClick={() => setActiveCategory(i)}
                className="px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap"
                style={activeCategory === i
                  ? { backgroundColor: "#0f1a35", color: "white" }
                  : { backgroundColor: "#f3f4f6", color: "#374151" }}>
                {cat}
              </button>
            ))}
            <span className="text-xs px-2.5 py-1 rounded-full" style={{ backgroundColor: "#eef2ff", color: "#3b4dc8" }}>
              {filteredRegular.length + (featuredMatch ? 1 : 0)} articles
            </span>
          </div>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#9ca3af" }} />
            <input type="text" placeholder="Search articles..." value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 pr-4 py-2 rounded-xl border text-xs sm:text-sm outline-none focus:border-yellow-400 transition-colors bg-white"
              style={{ borderColor: "#e5e7eb", width: "180px" }} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-14">

        {/* ── FEATURED ARTICLE ─────────────────────────────────── */}
        {featuredMatch && (
          <div className="mb-10 sm:mb-14">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 rounded-full" style={{ backgroundColor: "#c9a84c" }} />
              <h2 className="text-base sm:text-lg font-bold" style={{ color: "#0f1a35", fontFamily: "Playfair Display, serif" }}>
                Featured Article
              </h2>
            </div>

            <div
              className="bg-white rounded-2xl overflow-hidden cursor-pointer group card-lift"
              style={{ border: "1px solid #e5e7eb", boxShadow: "0 4px 20px rgba(15,26,53,0.06)" }}
              onClick={() => setOpenArticle(featuredArticle)}
            >
              <div className="flex flex-col lg:flex-row">
                {/* Image — left half on desktop, full width on mobile */}
                <div className="w-full lg:w-[46%] overflow-hidden" style={{ minHeight: "220px", maxHeight: "340px" }}>
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ minHeight: "220px", objectPosition: "center top" }}
                  />
                </div>
                {/* Content */}
                <div className="flex-1 p-5 sm:p-7 lg:p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold"
                      style={{ backgroundColor: "#fff3cd", color: "#c9a84c", border: "1px solid #c9a84c44" }}>
                      ★ FEATURED
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold"
                      style={{ backgroundColor: featuredArticle.catBg, color: featuredArticle.catColor }}>
                      {featuredArticle.category}
                    </span>
                    <span className="text-xs flex items-center gap-1" style={{ color: "#9ca3af" }}>
                      <Calendar size={10} /> {featuredArticle.date}
                    </span>
                    <span className="text-xs flex items-center gap-1" style={{ color: "#9ca3af" }}>
                      <Clock size={10} /> {featuredArticle.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold leading-snug mb-3 group-hover:text-yellow-600 transition-colors"
                    style={{ fontFamily: "Playfair Display, serif", color: "#0f1a35" }}>
                    {featuredArticle.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5" style={{ color: "#6b7280" }}>
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: featuredArticle.authorColor }}>
                        {featuredArticle.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: "#0f1a35" }}>{featuredArticle.author}</p>
                        <p className="text-xs" style={{ color: "#9ca3af" }}>{featuredArticle.authorRole}</p>
                      </div>
                    </div>
                    <span className="flex items-center gap-1.5 text-sm font-bold group-hover:gap-2.5 transition-all"
                      style={{ color: "#c9a84c" }}>
                      Read Article <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── LATEST ARTICLES ──────────────────────────────────── */}
        {filteredRegular.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-1 h-6 rounded-full" style={{ backgroundColor: "#c9a84c" }} />
              <h2 className="text-base sm:text-lg font-bold" style={{ color: "#0f1a35", fontFamily: "Playfair Display, serif" }}>
                Latest Articles
              </h2>
            </div>

            {/*
              GRID:
              - Mobile: 2 columns (so 6 articles = 3 rows of 2) — compact and neat
              - Tablet: 2 columns
              - Desktop: 3 columns
            */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredRegular.map((a, i) => (
                <article
                  key={a.id}
                  className="bg-white rounded-2xl overflow-hidden card-lift cursor-pointer group"
                  style={{ border: "1px solid #e5e7eb" }}
                  onClick={() => setOpenArticle(a)}
                >
                  {/* Image — 160px mobile, 200px desktop */}
                  <div className="relative overflow-hidden">
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-full transition-transform duration-500 group-hover:scale-105"
                      style={{
                        height: "auto",
                        objectFit: "contain",
                        display: "block"
                      }}
                    />
                    <span
                      className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ backgroundColor: a.catBg, color: a.catColor, fontSize: "0.65rem" }}
                    >
                      {a.category}
                    </span>
                  </div>

                  <div className="p-3 sm:p-4">
                    {/* Date + time — hide on very small to save space */}
                    <div className="hidden sm:flex items-center gap-2 mb-2">
                      <span className="flex items-center gap-1 text-xs" style={{ color: "#9ca3af" }}>
                        <Calendar size={9} /> {a.date}
                      </span>
                      <span className="flex items-center gap-1 text-xs" style={{ color: "#9ca3af" }}>
                        <Clock size={9} /> {a.readTime}
                      </span>
                    </div>

                    <h3 className="font-bold leading-snug mb-2 group-hover:text-yellow-600 transition-colors"
                      style={{ color: "#0f1a35", fontSize: "clamp(0.72rem, 1.8vw, 0.875rem)", lineHeight: 1.4,
                        display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {a.title}
                    </h3>

                    <div className="flex items-center justify-between pt-2 border-t mt-auto"
                      style={{ borderColor: "#f3f4f6" }}>
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center text-white flex-shrink-0"
                          style={{ backgroundColor: a.authorColor, fontSize: "0.5rem", fontWeight: 700 }}>
                          {a.initials}
                        </div>
                        <span className="text-xs font-medium hidden sm:block" style={{ color: "#374151" }}>{a.author}</span>
                      </div>
                      <span className="flex items-center gap-0.5 font-bold group-hover:gap-1.5 transition-all"
                        style={{ color: "#c9a84c", fontSize: "0.7rem" }}>
                        Read More <ArrowRight size={10} />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {filteredRegular.length === 0 && !featuredMatch && (
          <div className="text-center py-20">
            <p className="text-lg font-semibold mb-2" style={{ color: "#0f1a35" }}>No articles found</p>
            <p className="text-sm" style={{ color: "#9ca3af" }}>Try a different category or search term.</p>
          </div>
        )}

        <div className="text-center mt-10 sm:mt-14">
          <Link href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold px-6 py-3 rounded-xl border hover:bg-gray-50 transition-colors"
            style={{ color: "#0f1a35", borderColor: "#e5e7eb" }}>
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* Modal */}
      {openArticle && <ArticleModal article={openArticle} onClose={() => setOpenArticle(null)} />}
    </div>
  );
}
